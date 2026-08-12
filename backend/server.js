import express from 'express';
import cors from 'cors';
import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import { nanoid } from 'nanoid';

const app = express();
const port = process.env.PORT || 4000;
const adapter = new JSONFile('db.json');
const db = new Low(adapter);
// Helper to read DB and ensure collections exist (prevents missing keys from
// causing runtime errors when db.json lacks a collection).
const ensureDB = async () => {
  await db.read();
  db.data ||= {};
  db.data.users ||= [];
  db.data.products ||= [];
  db.data.orders ||= [];
  db.data.contacts ||= [];
};

const sendReceiptEmail = async (email, order) => {
  const receiptText = `Receipt for Yogavahi Order ${order.id}\n` +
    `Customer: ${order.fullName || order.userEmail}\n` +
    `Email: ${email}\n` +
    `Amount: ₹${order.amount}\n` +
    `Payment: ${order.paymentMethod}\n` +
    `Status: ${order.paymentStatus}\n` +
    `Items:\n` + order.items.map(item => ` - ${item.name} ₹${item.price}`).join('\n');
  console.log('--- Sending Receipt Email ---');
  console.log(receiptText);
  console.log('--- Receipt logged. Email sending is not configured in this environment. ---');
  return { sent: false, info: 'Email sending not configured. Receipt stored in DB.' };
};

app.use(cors());
app.use(express.json());

app.get('/api/products', async (req, res) => {
  await ensureDB();
  res.json(db.data.products);
});

app.post('/api/products', async (req, res) => {
  await ensureDB();
  const product = { id: nanoid(), ...req.body };
  db.data.products.push(product);
  await db.write();
  res.status(201).json(product);
});

app.put('/api/products/:id', async (req, res) => {
  await ensureDB();
  const product = db.data.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  Object.assign(product, req.body);
  await db.write();
  res.json(product);
});

app.delete('/api/products/:id', async (req, res) => {
  await ensureDB();
  db.data.products = db.data.products.filter(p => p.id !== req.params.id);
  await db.write();
  res.status(204).end();
});

app.post('/api/register', async (req, res) => {
  const { fullName, email, password } = req.body;
  if (!fullName || !email || !password) return res.status(400).json({ error: 'Full name, email, and password are required' });
  await ensureDB();
  const normalizedEmail = email.toLowerCase();
  if (db.data.users.some(u => u.email === normalizedEmail)) {
    return res.status(409).json({ error: 'User already exists' });
  }
  const user = { id: nanoid(), fullName, email: normalizedEmail, password, history: [] };
  db.data.users.push(user);
  await db.write();
  res.status(201).json({ id: user.id, fullName: user.fullName, email: user.email });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
  await ensureDB();
  const normalizedEmail = email.toLowerCase();
  const user = db.data.users.find(u => u.email === normalizedEmail && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  res.json({ id: user.id, fullName: user.fullName, email: user.email, history: user.history });
});

app.post('/api/orders', async (req, res) => {
  const { userId, items, amount, paymentMethod, paymentStatus } = req.body;
  if (!userId || !items || !amount) return res.status(400).json({ error: 'Missing order details' });
  await ensureDB();
  const user = db.data.users.find(u => u.id === userId);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const order = {
    id: nanoid(),
    userId,
    userEmail: user.email,
    fullName: user.fullName,
    items,
    amount,
    paymentMethod,
    paymentStatus,
    createdAt: new Date().toISOString(),
    receipt: { createdAt: new Date().toISOString(), sent: false, info: 'Pending delivery' }
  };
  db.data.orders.push(order);
  user.history.push(order);
  await db.write();
  const emailResult = await sendReceiptEmail(user.email, order);
  order.receipt.sent = emailResult.sent;
  order.receipt.info = emailResult.info;
  order.receipt.sentAt = new Date().toISOString();
  await db.write();
  res.status(201).json(order);
});

app.get('/api/users/:id', async (req, res) => {
  await ensureDB();
  const user = db.data.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json({ id: user.id, fullName: user.fullName, email: user.email, history: user.history });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'Name, email, and message are required' });
  await ensureDB();
  db.data.contacts.push({ id: nanoid(), name, email, message, createdAt: new Date().toISOString() });
  await db.write();
  res.status(201).json({ success: true });
});

app.listen(port, () => {
  console.log(`Yogavahi backend running on http://localhost:${port}`);
});
