module.exports = {
  kafka: {
    clientId: process.env.KAFKA_CLIENT_ID || 'inventory-customers-consumer',
    brokers: (process.env.KAFKA_BROKERS || 'kafka:29092').split(','),
  },
  consumer: {
    groupId: process.env.KAFKA_GROUP_ID || 'customers-nodejs-consumers',
    topic: process.env.CDC_TOPIC || 'mysql_server.inventory.customers',
    fromBeginning: process.env.FROM_BEGINNING !== 'false',
  },
  metricsPort: Number(process.env.METRICS_PORT) || 9100,
  opMap: {
    c: 'CREATE',
    u: 'UPDATE',
    d: 'DELETE',
    r: 'READ',
  },
};