-- ensure the database exists and is selected --
CREATE DATABASE IF NOT EXISTS inventory;
USE inventory;

-- minimal demo table (keep it simple for CDC)
CREATE TABLE IF NOT EXISTS customers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  first_name VARCHAR(50),
  last_name  VARCHAR(50),
  email      VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- create the Debezium user (if it doesn't already exist) and grant privileges --
CREATE USER IF NOT EXISTS 'debezium'@'%' IDENTIFIED BY 'dbz';
GRANT SELECT, RELOAD, SHOW DATABASES, REPLICATION SLAVE, REPLICATION CLIENT ON *.* TO 'debezium'@'%';
FLUSH PRIVILEGES;

-- create the Sink user (if it doesn't already exist) and grant privileges --
CREATE USER IF NOT EXISTS 'sink'@'%' IDENTIFIED BY 'sinkpw';
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER ON inventory.* TO 'sink'@'%';
FLUSH PRIVILEGES;