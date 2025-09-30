import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const config = {
  port: process.env.PORT || 3000,
  sessionSecret: process.env.SESSION_SECRET || 'dev_session_secret_change_me',
  djangoBase: process.env.DJANGO_BASE || 'http://127.0.0.1:8000',
  autoCreateAdmin: process.env.AUTO_CREATE_ADMIN === '1',
  adminUser: process.env.ADMIN_USER || 'admin',
  adminPass: process.env.ADMIN_PASS || 'changeme',
  puppeteerExecutablePath: process.env.PUPPETEER_EXECUTABLE_PATH || '/usr/bin/chromium',
  botDataDir: path.join(__dirname, 'bot'),
  volumeDir: process.env.SESSION_DIR || path.join(__dirname, '.wwebjs_auth'),

  filesToInit: [
    'business.json',
    'chats.json',
    'payments.json',
    'contacts.json',
    'broadcasts.json',
    'faqs.json',
    'fees.json',
    'activities.json',
    'transport.json',
    'meta.json',
    'users.json',
    'qr.json'
  ],

  initFileType: {
    'business.json': '{}',
    'fees.json': '[]',
    'activities.json': '{}',
    'meta.json': '{}',
    'users.json': '{}',
    'qr.json': '{}',
    'faqs.json': '[]',
    'payments.json': '[]',
    'chats.json': '[]',
    'contacts.json': '[]',
    'broadcasts.json': '[]',
    'transport.json': '[]'
  }
};

export default config;