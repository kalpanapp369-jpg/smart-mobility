const env = require('../config/env');

const SENSITIVE = /password|passwd|secret|token|authorization|jwt|cookie|api[_-]?key/i;

function redact(value) {
  if (value == null) return value;
  if (Array.isArray(value)) return value.map(redact);
  if (typeof value === 'object') {
    const out = {};
    for (const [key, nested] of Object.entries(value)) {
      out[key] = SENSITIVE.test(key) ? '[redacted]' : redact(nested);
    }
    return out;
  }
  return value;
}

const logger = {
  info(message, extra) {
    if (env.NODE_ENV === 'test') return;
    if (extra) {
      console.info(message, redact(extra));
      return;
    }
    console.info(message);
  },
  warn(message, extra) {
    if (env.NODE_ENV === 'test') return;
    if (extra) {
      console.warn(message, redact(extra));
      return;
    }
    console.warn(message);
  },
  error(message, extra) {
    if (env.NODE_ENV === 'test') return;
    if (extra) {
      console.error(message, redact(extra));
      return;
    }
    console.error(message);
  },
};

module.exports = logger;
