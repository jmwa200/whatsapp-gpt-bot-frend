import fs from 'fs';
import path from 'path';
import config from './config.js';

const BOT_DATA_DIR = config.botDataDir;

// --- safe JSON helpers (repair corrupted files) ---
export function readFileSafe(filename, fallback) {
  const full = path.join(BOT_DATA_DIR, filename);
  try {
    if (!fs.existsSync(full)) return fallback;
    const raw = fs.readFileSync(full, 'utf8');
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    console.error(`readFileSafe: parse error for ${filename}:`, e.message);
    // move corrupt file aside and create a fresh fallback
    try {
      const corruptPath = full + '.corrupt.' + Date.now();
      fs.renameSync(full, corruptPath);
      console.warn(`Moved corrupted ${filename} -> ${corruptPath}`);
    } catch (renameErr) {
      console.warn('Failed to move corrupt file:', renameErr.message);
    }
    try { fs.writeFileSync(full, JSON.stringify(fallback, null, 2)); } catch (w) { console.error('Failed to write fallback', w.message); }
    return fallback;
  }
}

export function writeFileSafe(filename, obj) {
  const full = path.join(BOT_DATA_DIR, filename);
  try {
    fs.writeFileSync(full, JSON.stringify(obj, null, 2));
    return true;
  } catch (e) {
    console.error('writeFileSafe error', filename, e.message);
    return false;
  }
}

export function appendJson(filename, item) {
  const arr = readFileSafe(filename, []);
  arr.push(item);
  writeFileSafe(filename, arr);
}

// --- specific data accessors ---

export function readTransportFees() {
  return readFileSafe('transport.json', []);
}

export function readFaqs() {
    return readFileSafe('faqs.json', []);
}

export function writeFaqs(faqs) {
    return writeFileSafe('faqs.json', faqs);
}

export function readFees() {
    return readFileSafe('fees.json', []);
}

export function writeFees(fees) {
    return writeFileSafe('fees.json', fees);
}

export function readActivities() {
    return readFileSafe('activities.json', {});
}

export function writeActivities(activities) {
    return writeFileSafe('activities.json', activities);
}

export function readMeta() {
    return readFileSafe('meta.json', {});
}

export function writeMeta(meta) {
    return writeFileSafe('meta.json', meta);
}

export function readUsers() {
    return readFileSafe('users.json', []);
}

export function writeUsers(users) {
    return writeFileSafe('users.json', users);
}

export function readPayments() {
    return readFileSafe('payments.json', []);
}

export function writePayments(payments) {
    return writeFileSafe('payments.json', payments);
}

export function savePayment(paymentObj) {
    const payments = readPayments();
    if (paymentObj.checkout_request_id) {
        const idx = payments.findIndex(p => p.checkout_request_id === paymentObj.checkout_request_id);
        if (idx !== -1) {
            payments[idx] = { ...payments[idx], ...paymentObj };
            writePayments(payments);
            return payments[idx];
        }
    }
    payments.push(paymentObj);
    writePayments(payments);
    return paymentObj;
}