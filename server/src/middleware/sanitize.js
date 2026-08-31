function isPlainObject(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function sanitizeValue(value, key) {
  if (typeof value === 'string') {
    const stripped = value.replace(/\0/g, '');
    if (key === 'password') return stripped;
    return stripped.trim();
  }

  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item));
  }

  if (isPlainObject(value)) {
    const cleaned = {};
    for (const [nestedKey, nestedValue] of Object.entries(value)) {
      if (nestedKey.startsWith('$') || nestedKey.includes('.')) continue;
      cleaned[nestedKey] = sanitizeValue(nestedValue, nestedKey);
    }
    return cleaned;
  }

  return value;
}

function overwrite(target, cleaned) {
  if (!target || typeof target !== 'object') return;
  for (const key of Object.keys(target)) {
    delete target[key];
  }
  Object.assign(target, cleaned);
}

function sanitizeRequest(req, res, next) {
  if (isPlainObject(req.body)) {
    req.body = sanitizeValue(req.body);
  }
  if (isPlainObject(req.query)) {
    overwrite(req.query, sanitizeValue({ ...req.query }));
  }
  if (isPlainObject(req.params)) {
    overwrite(req.params, sanitizeValue({ ...req.params }));
  }
  next();
}

module.exports = sanitizeRequest;
