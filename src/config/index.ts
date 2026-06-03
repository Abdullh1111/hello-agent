import dotenv from 'dotenv';

dotenv.config();

export default {
    GROK_API_KEY: process.env.GROK_API_KEY,
    GEMINI_API_KEY: process.env.GEMINI_API_KEY,
    PROVIDER: process.env.PROVIDER
}