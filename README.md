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

To test the validity of the cycle, run the following command for INSERT:

`~ docker compose exec mysql mysql -udebezium -pdbz inventory -e "INSERT INTO customers (first_name, last_name, email) VALUES ('Omri', 'Altman', 'mayor@tel-aviv.gov.il');"`

for UPDATE:

`~ docker compose exec mysql mysql -udebezium -pdbz inventory -e "UPDATE SET last_name='Toriel' WHERE name='Stav'"`

and for DELETE:

`~ docker compose exec mysql mysql -udebezium -pdbz inventory -e "DELETE FROM customers WHERE last_name='Varela';"`

## Current Setback
Unfortunately, passwords for local deployments (e.g. MySQL) are exposed in this repository. Albeit not a real security risk (since the whole setup is local), it should've been exported to .env files to be read by the docker-compose.yml file.