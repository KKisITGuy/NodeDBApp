
-- schema.sql

-- Re-runnable reset (DROPs and RECREATEs database for recovery)
DROP DATABASE IF EXISTS MyBiz;
CREATE DATABASE IF NOT EXISTS MyBiz CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci;
USE MyBiz;

-- Customers table
DROP TABLE IF EXISTS customers;
CREATE TABLE customers (
  customerid INT NOT NULL AUTO_INCREMENT,
  fullname VARCHAR(100) NOT NULL,
  addressline VARCHAR(255) ,
  emailaddress VARCHAR(120) ,
  mobilephoneno VARCHAR(30) ,
  birthdate DATE,
  gender VARCHAR(20) ,
  photobin LONGBLOB NULL,
  PRIMARY KEY (customerid)
) ENGINE=InnoDB;

-- Seed data: 7 Avengers (civilian names & hometowns)
-- Note: Dates and contact info are fictional placeholders.
INSERT INTO customers (fullname, addressline, emailaddress, mobilephoneno, birthdate) VALUES
('Tony Stark', '10880 Malibu Point, Malibu, CA 90265, USA', 'tony.stark@example.com', '+1-310-555-0199', '1970-05-29'),
('Steve Rogers', 'Brooklyn, NY, USA', 'steve.rogers@example.com', '+1-718-555-0176', '1918-07-04'),
('Bruce Banner', 'Dayton, OH, USA', 'bruce.banner@example.com', '+1-937-555-0144', '1969-12-18'),
('Natasha Romanoff', 'St. Petersburg, Russia', 'natasha.romanoff@example.com', '+7-812-555-0166', '1984-11-22'),
('Clint Barton', 'Waverly, IA, USA', 'clint.barton@example.com', '+1-319-555-0123', '1971-01-07'),
('Thor Odinson', 'New Asgard, Tønsberg, Norway', 'thor.odinson@example.com', '+47-555-0198', NULL),
('Peter Parker', 'Forest Hills, Queens, NY 11375, USA', 'peter.parker@example.com', '+1-347-555-0108', '2001-08-10');
