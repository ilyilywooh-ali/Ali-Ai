
c
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const OpenAI = require('openai');

dotenv.config();

if (!process.env.OPENAI_API_KEY) {
  console.error('OPENAI_API_KEY is missing. Check your .env file.');
  process.exit(1);
}

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get('/', (req, res) => {
  res.send('Ali AI Backend is running!');
});

app.post('/chat', async (req, res) => {
  try {
    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: 'Please send a message.'
      });
    }

    const safeMessages = messages
      .filter(message =>
        ['user', 'assistant'].includes(message.role) &&
        typeof message.content === 'string'
      )
      .slice(-12)
      .map(message => ({
        role: message.role,
        content: message.content.slice(0, 4000)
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
      instructions:
        'Your name is Ali AI. You are a friendly, intelligent and helpful AI assistant. ' +
        'Understand English, Urdu and Roman Urdu. Reply in the language used by the user. ' +
        'Give accurate, clear and useful answers. Help with learning, coding, writing and everyday questions.',
      input: safeMessages,
      max_output_tokens: 1000
    });

    res.json({
      reply: response.output_text
    });

  } catch (error) {
    console.error('Ali AI Error:', error.message);

    res.status(500).json({
      error: 'Ali AI could not respond. Please check your API account and server.'
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Ali AI Backend running on port ${PORT}`);
});
