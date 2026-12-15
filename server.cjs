
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/', (req, res) => {
  res.send('Ali AI Backend is running!');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', app: 'Ali AI' });
});

app.post('/chat', async (req, res) => {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'OPENAI_API_KEY is missing in Vercel.'
      });
    }

    const client = new OpenAI({ apiKey });
    const { messages } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: 'Please send a message.'
      });
    }

    const safeMessages = messages
      .filter(m =>
        m &&
        ['user', 'assistant'].includes(m.role) &&
        typeof m.content === 'string'
      )
      .slice(-12)
      .map(m => ({
        role: m.role,
        content: m.content.slice(0, 4000)
      }));

    if (
      safeMessages.length === 0 ||
      safeMessages[safeMessages.length - 1].role !== 'user'
    ) {
      return res.status(400).json({
        error: 'A user message is required.'
      });
    }

    const response = await client.responses.create({
      model: 'gpt-5.4-mini',
      instructions: 'Your name is Ali AI. You are a friendly and helpful assistant. Understand English, Urdu and Roman Urdu. Reply in the language used by the user.',
      input: safeMessages,
      max_output_tokens: 1000
    });

    res.json({ reply: response.output_text });

  } catch (error) {
    console.error('Ali AI Error:', error.message);
    res.status(500).json({
      error: error.message
    });
  }
});

module.exports = app;

