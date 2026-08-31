function documentId(value) {
  if (!value) return null;
  if (typeof value === 'string') return value;
  if (typeof value === 'object') {
    if (value._id) return String(value._id);
    if (typeof value.toHexString === 'function') return value.toHexString();
  }
  return String(value);
}

module.exports = { documentId };
