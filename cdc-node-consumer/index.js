const { Kafka } = require('kafkajs');
const config = require('./config');
const prometheus = require('prom-client');
const http = require('http');
const { parseDebeziumMessage } = require('./parser');

const kafka = new Kafka(config.kafka);
const consumer = kafka.consumer({ groupId: config.consumer.groupId });

const cdcEventsCounter = new prometheus.Counter({
  name: 'debezium_cdc_events_total',
  help: 'Total number of Debezium CDC events processed',
  labelNames: ['table', 'operation'],
});

const metricsServer = http.createServer(async (req, res) => {
  if (req.url === '/metrics') {
    res.setHeader('Content-Type', prometheus.register.contentType);
    res.end(await prometheus.register.metrics());
  } else {
    res.writeHead(404).end();
  }
});

async function main() {
    metricsServer.listen(config.metricsPort || 9100, '0.0.0.0', () => {
        console.log(`Prometheus metrics listening on 0.0.0.0:${config.metricsPort || 9100}/metrics`);
    });
    
    await consumer.connect();
    await consumer.subscribe({
        topic: config.consumer.topic,
        fromBeginning: config.consumer.fromBeginning,
    });

    await consumer.run({
        eachMessage: async ({ message }) => {
            try {
            const parsed = parseDebeziumMessage(message);
            if (!parsed) return;

            cdcEventsCounter.inc({
                table: parsed.table,
                operation: parsed.operation,
            });
            console.log(JSON.stringify(parsed));

            } catch (err) {
                console.error(JSON.stringify({ level: 'error', message: err.message }));
            }
        },
  });
}

const shutdown = async () => {
  console.log('Shutting down consumer...');
  await consumer.disconnect();
  process.exit(0);
};

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, async () => {
    await consumer.disconnect();
    metricsServer.close();
    process.exit(0);
  });
}

main().catch((err) => {
  console.error('Fatal consumer error:', err);
  process.exit(1);
});
