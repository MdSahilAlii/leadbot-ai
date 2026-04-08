/**
 * LeadBot AI — Express Backend
 * ─────────────────────────────────────────────────────────────────────────────
 * Run:
 *   cd server && npm install && node index.js
 *
 * Environment variables (.env):
 *   PORT=4000
 *   MONGODB_URI=mongodb://localhost:27017/leadbot
 *   JWT_SECRET=your_jwt_secret
 *   OPENAI_API_KEY=sk-proj-...
 *   WHATSAPP_TOKEN=your_meta_token
 *   WHATSAPP_PHONE_NUMBER_ID=103291234567890
 *   WHATSAPP_VERIFY_TOKEN=leadbot_webhook_2025
 *   STRIPE_SECRET_KEY=sk_live_...
 */

import express          from 'express'
import cors             from 'cors'
import dotenv           from 'dotenv'
import mongoose         from 'mongoose'
import jwt              from 'jsonwebtoken'
import bcrypt           from 'bcryptjs'
import { OpenAI }       from 'openai'
import Stripe           from 'stripe'
import { Server }       from 'socket.io'
import { createServer } from 'http'
import multer           from 'multer'

dotenv.config()

const app    = express()
const server = createServer(app)
const io     = new Server(server, { cors: { origin: 'http://localhost:5173' } })

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

// ── DB ─────────────────────────────────────────────────────────────────────────

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err))

// ── Schemas ────────────────────────────────────────────────────────────────────

const UserSchema = new mongoose.Schema({
  name:         { type: String, required: true },
  email:        { type: String, required: true, unique: true },
  password:     { type: String, required: true },
  role:         { type: String, enum: ['admin', 'user'], default: 'user' },
  plan:         { type: String, default: 'trial' },
  stripeCustomerId: String,
  createdAt:    { type: Date, default: Date.now },
})

const LeadSchema = new mongoose.Schema({
  workspace:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:         String,
  phone:        { type: String, required: true },
  tag:          { type: String, enum: ['hot', 'warm', 'cold', 'interested'], default: 'cold' },
  status:       { type: String, default: 'New' },
  source:       String,
  estimatedValue: Number,
  notes:        [{ text: String, createdAt: { type: Date, default: Date.now } }],
  interactions: [{ type: String, msg: String, createdAt: { type: Date, default: Date.now } }],
  aiScore:      { type: Number, default: 0 },
  createdAt:    { type: Date, default: Date.now },
})

const CampaignSchema = new mongoose.Schema({
  workspace:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:         String,
  description:  String,
  status:       { type: String, enum: ['active', 'paused', 'draft'], default: 'draft' },
  messages:     [{ delay: Number, content: String, mediaUrl: String }],
  stats:        { sent: { type: Number, default: 0 }, opened: { type: Number, default: 0 }, clicked: { type: Number, default: 0 } },
  createdAt:    { type: Date, default: Date.now },
})

const MessageSchema = new mongoose.Schema({
  lead:         { type: mongoose.Schema.Types.ObjectId, ref: 'Lead' },
  from:         { type: String, enum: ['bot', 'user', 'agent'] },
  text:         String,
  mediaUrl:     String,
  read:         { type: Boolean, default: false },
  createdAt:    { type: Date, default: Date.now },
})

const TrainingDataSchema = new mongoose.Schema({
  workspace:    { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  type:         { type: String, enum: ['faq', 'document'] },
  question:     String,
  answer:       String,
  filename:     String,
  chunks:       [String],
  createdAt:    { type: Date, default: Date.now },
})

const User         = mongoose.model('User',         UserSchema)
const Lead         = mongoose.model('Lead',         LeadSchema)
const Campaign     = mongoose.model('Campaign',     CampaignSchema)
const Message      = mongoose.model('Message',      MessageSchema)
const TrainingData = mongoose.model('TrainingData', TrainingDataSchema)

// ── Auth middleware ────────────────────────────────────────────────────────────

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch {
    res.status(401).json({ error: 'Invalid token' })
  }
}

// ── OpenAI / Stripe setup ─────────────────────────────────────────────────────

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const upload = multer({ dest: 'uploads/' })

// ── Auth routes ────────────────────────────────────────────────────────────────

app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ error: 'Email already registered' })

    const hashed = await bcrypt.hash(password, 12)
    const user   = await User.create({ name, email, password: hashed })
    const token  = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })

    res.json({ token, user: { id: user._id, name, email, plan: user.plan } })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user  = await User.findOne({ email })
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ error: 'Invalid credentials' })

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' })
    res.json({ token, user: { id: user._id, name: user.name, email, plan: user.plan, role: user.role } })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

// ── Lead routes ────────────────────────────────────────────────────────────────

app.get('/api/leads', auth, async (req, res) => {
  const { tag, search, page = 1, limit = 50 } = req.query
  const query = { workspace: req.user.id }
  if (tag && tag !== 'all') query.tag = tag
  if (search) query.$or = [{ name: new RegExp(search, 'i') }, { phone: new RegExp(search, 'i') }]

  const [leads, total] = await Promise.all([
    Lead.find(query).sort({ createdAt: -1 }).limit(+limit).skip((+page - 1) * +limit),
    Lead.countDocuments(query),
  ])
  res.json({ leads, total, page: +page, pages: Math.ceil(total / +limit) })
})

app.post('/api/leads', auth, async (req, res) => {
  try {
    const lead = await Lead.create({ ...req.body, workspace: req.user.id })
    io.to(req.user.id).emit('lead:new', lead)
    res.status(201).json(lead)
  } catch (e) {
    res.status(400).json({ error: e.message })
  }
})

app.patch('/api/leads/:id', auth, async (req, res) => {
  const lead = await Lead.findOneAndUpdate(
    { _id: req.params.id, workspace: req.user.id },
    req.body,
    { new: true }
  )
  if (!lead) return res.status(404).json({ error: 'Lead not found' })
  io.to(req.user.id).emit('lead:updated', lead)
  res.json(lead)
})

app.delete('/api/leads/:id', auth, async (req, res) => {
  await Lead.findOneAndDelete({ _id: req.params.id, workspace: req.user.id })
  res.json({ ok: true })
})

app.get('/api/leads/export', auth, async (req, res) => {
  const leads = await Lead.find({ workspace: req.user.id })
  const csv = [
    'Name,Phone,Tag,Status,Source,AI Score,Created',
    ...leads.map(l => `${l.name},${l.phone},${l.tag},${l.status},${l.source},${l.aiScore},${l.createdAt.toISOString()}`)
  ].join('\n')
  res.setHeader('Content-Type', 'text/csv')
  res.setHeader('Content-Disposition', 'attachment; filename=leads.csv')
  res.send(csv)
})

// ── Messages / Chat ────────────────────────────────────────────────────────────

app.get('/api/messages/:leadId', auth, async (req, res) => {
  const messages = await Message.find({ lead: req.params.leadId }).sort({ createdAt: 1 })
  res.json(messages)
})

app.post('/api/messages/:leadId', auth, async (req, res) => {
  const { text } = req.body
  const message  = await Message.create({ lead: req.params.leadId, from: 'agent', text })

  // Send via WhatsApp API
  await sendWhatsApp(req.params.leadId, text)
  io.to(req.user.id).emit('message:new', message)
  res.status(201).json(message)
})

// ── AI Chat route ──────────────────────────────────────────────────────────────

app.post('/api/ai/reply', auth, async (req, res) => {
  try {
    const { leadId, userMessage } = req.body

    // Fetch recent conversation context
    const recentMsgs = await Message.find({ lead: leadId }).sort({ createdAt: -1 }).limit(10)
    const history    = recentMsgs.reverse().map(m => ({
      role:    m.from === 'user' ? 'user' : 'assistant',
      content: m.text,
    }))

    // Fetch training data for system context
    const faqs = await TrainingData.find({ workspace: req.user.id, type: 'faq' }).limit(20)
    const faqContext = faqs.map(f => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: `You are LeadBot AI, an elite sales assistant for WhatsApp. Be concise, warm, and professional. Always aim to qualify the lead and move them towards a demo or purchase. Here is some context about the product:\n\n${faqContext}`
        },
        ...history,
        { role: 'user', content: userMessage },
      ],
      max_tokens: 300,
      temperature: 0.7,
    })

    const reply = completion.choices[0].message.content
    const message = await Message.create({ lead: leadId, from: 'bot', text: reply })

    // Auto-tag lead based on intent
    await autoTagLead(leadId, userMessage, reply)

    res.json({ reply, message })
  } catch (e) {
    res.status(500).json({ error: e.message })
  }
})

// ── WhatsApp webhook ───────────────────────────────────────────────────────────

app.get('/api/webhook', (req, res) => {
  const { 'hub.mode': mode, 'hub.verify_token': token, 'hub.challenge': challenge } = req.query
  if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
    return res.send(challenge)
  }
  res.sendStatus(403)
})

app.post('/api/webhook', async (req, res) => {
  try {
    const body = req.body
    if (body.object !== 'whatsapp_business_account') return res.sendStatus(404)

    for (const entry of body.entry || []) {
      for (const change of entry.changes || []) {
        const { messages, contacts } = change.value || {}
        if (!messages) continue

        for (const msg of messages) {
          const phone = msg.from
          const text  = msg.text?.body || ''

          // Find or create lead
          let lead = await Lead.findOne({ phone })
          if (!lead) {
            const contact = contacts?.find(c => c.wa_id === phone)
            lead = await Lead.create({
              phone,
              name:   contact?.profile?.name || phone,
              source: 'WhatsApp',
            })
          }

          // Save inbound message
          const message = await Message.create({ lead: lead._id, from: 'user', text })

          // Generate AI reply
          const aiRes = await fetch(`http://localhost:${process.env.PORT || 4000}/api/ai/reply`, {
            method:  'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.INTERNAL_TOKEN}` },
            body:    JSON.stringify({ leadId: lead._id, userMessage: text }),
          })
          const { reply } = await aiRes.json()

          // Send reply via WhatsApp Cloud API
          if (reply) await sendWhatsApp(phone, reply)

          // Emit to connected dashboard
          io.emit('message:inbound', { lead, message })
        }
      }
    }
    res.sendStatus(200)
  } catch (e) {
    console.error(e)
    res.sendStatus(500)
  }
})

// ── Campaign routes ────────────────────────────────────────────────────────────

app.get('/api/campaigns', auth, async (req, res) => {
  const campaigns = await Campaign.find({ workspace: req.user.id }).sort({ createdAt: -1 })
  res.json(campaigns)
})

app.post('/api/campaigns', auth, async (req, res) => {
  const campaign = await Campaign.create({ ...req.body, workspace: req.user.id })
  res.status(201).json(campaign)
})

app.patch('/api/campaigns/:id', auth, async (req, res) => {
  const campaign = await Campaign.findOneAndUpdate(
    { _id: req.params.id, workspace: req.user.id },
    req.body,
    { new: true }
  )
  res.json(campaign)
})

// ── Training data routes ───────────────────────────────────────────────────────

app.get('/api/training', auth, async (req, res) => {
  const data = await TrainingData.find({ workspace: req.user.id }).sort({ createdAt: -1 })
  res.json(data)
})

app.post('/api/training/faq', auth, async (req, res) => {
  const { question, answer } = req.body
  const entry = await TrainingData.create({ workspace: req.user.id, type: 'faq', question, answer })
  res.status(201).json(entry)
})

app.post('/api/training/upload', auth, upload.single('file'), async (req, res) => {
  // In production: parse PDF/DOCX, chunk text, store embeddings in vector DB
  const entry = await TrainingData.create({
    workspace: req.user.id,
    type:      'document',
    filename:  req.file.originalname,
    chunks:    [`${req.file.originalname} content would be chunked here`],
  })
  res.status(201).json(entry)
})

// ── Analytics routes ───────────────────────────────────────────────────────────

app.get('/api/analytics', auth, async (req, res) => {
  const workspace = req.user.id
  const [totalLeads, conversions, activeCampaigns, leadsByTag] = await Promise.all([
    Lead.countDocuments({ workspace }),
    Lead.countDocuments({ workspace, status: 'Converted' }),
    Campaign.countDocuments({ workspace, status: 'active' }),
    Lead.aggregate([{ $match: { workspace: mongoose.Types.ObjectId(workspace) } }, { $group: { _id: '$tag', count: { $sum: 1 } } }]),
  ])
  res.json({ totalLeads, conversions, activeCampaigns, leadsByTag })
})

// ── Stripe billing ─────────────────────────────────────────────────────────────

app.post('/api/billing/checkout', auth, async (req, res) => {
  const { priceId } = req.body
  const user = await User.findById(req.user.id)

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode:    'subscription',
    customer_email: user.email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.FRONTEND_URL}/app/settings?success=true`,
    cancel_url:  `${process.env.FRONTEND_URL}/app/settings`,
  })
  res.json({ url: session.url })
})

app.post('/api/billing/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig   = req.headers['stripe-signature']
  const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET)

  if (event.type === 'customer.subscription.created' || event.type === 'customer.subscription.updated') {
    const sub  = event.data.object
    const plan = sub.items.data[0].price.nickname?.toLowerCase() || 'growth'
    await User.findOneAndUpdate({ stripeCustomerId: sub.customer }, { plan })
  }
  res.json({ received: true })
})

// ── Socket.IO ──────────────────────────────────────────────────────────────────

io.on('connection', socket => {
  socket.on('join', workspaceId => socket.join(workspaceId))
  socket.on('disconnect', () => {})
})

// ── Helpers ────────────────────────────────────────────────────────────────────

async function sendWhatsApp(phone, text) {
  await fetch(`https://graph.facebook.com/v19.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`, {
    method:  'POST',
    headers: {
      'Content-Type':  'application/json',
      'Authorization': `Bearer ${process.env.WHATSAPP_TOKEN}`,
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to:   phone,
      type: 'text',
      text: { body: text },
    }),
  })
}

async function autoTagLead(leadId, userMsg, botReply) {
  const hotKeywords  = ['buy', 'purchase', 'price', 'demo', 'interested', 'yes', 'how much', 'ready']
  const coldKeywords = ['not interested', 'stop', 'remove', 'unsubscribe']
  const msg = (userMsg + ' ' + botReply).toLowerCase()

  if (hotKeywords.some(k => msg.includes(k))) {
    await Lead.findByIdAndUpdate(leadId, { tag: 'hot', aiScore: 90 })
  } else if (coldKeywords.some(k => msg.includes(k))) {
    await Lead.findByIdAndUpdate(leadId, { tag: 'cold', aiScore: 10 })
  }
}

// ── Start ──────────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 4000
server.listen(PORT, () => console.log(`LeadBot AI server running on :${PORT}`))
