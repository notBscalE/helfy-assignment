const OP_MAP = { c: 'CREATE', u: 'UPDATE', d: 'DELETE', r: 'READ' };

function parseDebeziumMessage(message) {
  if (!message.value) return null;

  const raw = JSON.parse(message.value.toString());
  const event = raw.payload || raw;
  const rawKey = message.key ? JSON.parse(message.key.toString()) : null;
  const key = rawKey?.payload || rawKey;

  const ts = typeof event.ts_ms === 'number' ? event.ts_ms : Date.now();

  return {
    key,
    operation: OP_MAP[event.op] || event.op || 'unknown',
    table: event.source?.table || 'unknown',
    database: event.source?.db || 'unknown',
    timestamp: new Date(ts).toISOString(),
    before: event.before || null,
    after: event.after || null,
  };
}

module.exports = { parseDebeziumMessage };
