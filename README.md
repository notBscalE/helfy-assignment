# CDC Flow Assignment

This project demonstrates the change data capture flow, using MySQL, Debezium, Kafka, Elasticsearch, Prometheus, Grafana, and a NodeJS consumer.

## How to Install

### Requirements

* For installation:
  * Docker Engine
  * docker-compose
* For Local Development:
  * npm
  * use npm install inside the cdc-node-consumer directory for the packages

### Run

To run for the first time, use the following command:

`~ docker compose up -d --build`

In the second run and onwards, you can use without the build flag.

### Test
To test the validity of the cycle, run the following command:

