DROP DATABASE IF EXISTS CHEF_A;
CREATE DATABASE CHEF_A;
USE CHEF_A;

CREATE TABLE CUSTOMER(
	CUS_ID VARCHAR(8) NOT NULL PRIMARY KEY,
    CUS_FNAME VARCHAR(55) NOT NULL,
    CUS_MI CHAR(2) NULL,
    CUS_LNAME VARCHAR(20) NOT NULL,
    CUS_CONTACT VARCHAR(11) NULL UNIQUE,
    CUS_STREET VARCHAR(55) NULL,
    CUS_BARANGAY VARCHAR(55) NULL,
    CUS_CITY VARCHAR(55) NULL,
    CUS_ZIPCODE CHAR(4) NULL,
    CUS_EMAIL VARCHAR(55) NOT NULL UNIQUE,
    CUS_PASSWORD VARCHAR(255) NOT NULL,
    CONSTRAINT CHK_CUS_CONTACT CHECK (CUS_CONTACT IS NULL OR CUS_CONTACT LIKE '09_________'),
    CONSTRAINT CHK_CUS_EMAIL CHECK (CUS_EMAIL LIKE '%_@__%.__%')
);

CREATE INDEX IDX_CUS_NAME ON CUSTOMER (CUS_LNAME, CUS_FNAME);

DELIMITER //
CREATE TRIGGER TRG_CUS_ID
BEFORE INSERT ON CUSTOMER
FOR EACH ROW
BEGIN
	DECLARE NEXT_ID INT;
	DECLARE NEW_ID VARCHAR(8);
    
	SELECT IFNULL(MAX(CAST(SUBSTRING(CUS_ID, 4) AS UNSIGNED)), 0) + 1 
    INTO NEXT_ID
	FROM CUSTOMER;

	SET NEW_ID = CONCAT('CUS', LPAD(NEXT_ID, 5, '0'));
	SET NEW.CUS_ID = NEW_ID;
END //

CREATE TRIGGER BFR_CUS_INS
BEFORE INSERT ON CUSTOMER
FOR EACH ROW
BEGIN
	SET NEW.CUS_FNAME = UPPER(NEW.CUS_FNAME);
    SET NEW.CUS_MI = UPPER(NEW.CUS_MI);
	SET NEW.CUS_LNAME = UPPER(NEW.CUS_LNAME);
END //

CREATE TRIGGER BFR_CUS_UPD
BEFORE UPDATE ON CUSTOMER
FOR EACH ROW
BEGIN
	SET NEW.CUS_FNAME = UPPER(NEW.CUS_FNAME);
    SET NEW.CUS_MI = UPPER(NEW.CUS_MI);
	SET NEW.CUS_LNAME = UPPER(NEW.CUS_LNAME);
END //
DELIMITER ;

CREATE TABLE ORDERS(
	ORDER_ID VARCHAR(8) NOT NULL PRIMARY KEY,
    CUS_ID VARCHAR(8) NOT NULL,
    ORDER_DATE DATE NOT NULL DEFAULT (CURDATE()),
    ORDER_STATUS ENUM('COMPLETED', 'PENDING', 'CANCELLED') NOT NULL,
    ORDER_TYPE ENUM('Dine-in', 'Takeout', 'Delivery') NOT NULL,
    DELIVERY_FEE DECIMAL(10,2) NOT NULL DEFAULT 0,
    DELIVERY_ADDRESS VARCHAR(255) NULL,
    FOREIGN KEY (CUS_ID) REFERENCES CUSTOMER (CUS_ID)
		ON UPDATE CASCADE
		ON DELETE RESTRICT
);

CREATE INDEX IDX_ORDER_CUSTOMER ON ORDERS (CUS_ID);

CREATE INDEX IDX_ORDER_DATE ON ORDERS(ORDER_DATE);

CREATE INDEX IDX_ORDER_STATUS ON ORDERS(ORDER_STATUS);

DELIMITER //
CREATE TRIGGER TRG_ORDER_ID
BEFORE INSERT ON ORDERS
FOR EACH ROW
BEGIN
	DECLARE NEXT_ID INT;
	DECLARE NEW_ID VARCHAR(8);
    
	SELECT IFNULL(MAX(CAST(SUBSTRING(ORDER_ID, 4) AS UNSIGNED)), 0) + 1 
    INTO NEXT_ID
	FROM ORDERS;
    
	SET NEW_ID = CONCAT('ORD', LPAD(NEXT_ID, 5, '0'));
	SET NEW.ORDER_ID = NEW_ID;
END //
DELIMITER ;

CREATE TABLE MENU_ITEM(
	ITEM_ID VARCHAR(8) NOT NULL PRIMARY KEY,
    ITEM_NAME VARCHAR(55) NOT NULL UNIQUE,
    ITEM_CATEGORY ENUM('Barkada Bites', 'Rice Meals', 'Pasta Twists', 'Specials', 'Drinks and Extras') NOT NULL,
    ITEM_DESCRIPTION VARCHAR(255) NOT NULL,
    ITEM_PRICE DECIMAL(10,2) NOT NULL CHECK (ITEM_PRICE > 0),
    ITEM_STATUS ENUM('Available', 'Unavailable') NOT NULL DEFAULT 'Available'
);

CREATE INDEX IDX_ITEM_STATUS ON MENU_ITEM (ITEM_STATUS);
CREATE INDEX IDX_ITEM_CATEGORY ON MENU_ITEM (ITEM_CATEGORY);

DELIMITER //
CREATE TRIGGER TRG_ITEM_ID
BEFORE INSERT ON MENU_ITEM
FOR EACH ROW
BEGIN
	DECLARE NEXT_ID INT;
	DECLARE NEW_ID VARCHAR(8);
	SELECT IFNULL(MAX(CAST(SUBSTRING(ITEM_ID, 4) AS UNSIGNED)), 0) + 1 
    INTO NEXT_ID
	FROM MENU_ITEM;
	SET NEW_ID = CONCAT('ITM', LPAD(NEXT_ID, 5, '0'));
	SET NEW.ITEM_ID = NEW_ID;
END //
DELIMITER ;

INSERT INTO MENU_ITEM (ITEM_ID, ITEM_NAME, ITEM_CATEGORY, ITEM_DESCRIPTION, ITEM_PRICE, ITEM_STATUS) VALUES 
    ('', 'Potato Wedges', 'Barkada Bites', 'Thin cut breaded and fried potato slices.', 155.00, 'Available'),
	('', 'Chicken Quesadilla', 'Barkada Bites', 'Chicken with tomato sauce and cheese wrapped in pita bread.', 165.00, 'Available'),
	('', 'Sausage Quesadilla', 'Barkada Bites', 'Hungarian sausage with tomato sauce and cheese wrapped in pita bread.', 165.00, 'Available'),
	('', 'Buttered Chicken', 'Barkada Bites', 'Deep fried chicken based in butter.', 175.00, 'Available'),
	('', 'Chicken & Chips', 'Barkada Bites', 'Fried chicken bites with potato wedges.', 175.00, 'Available'),
	('', 'Dinakdakan', 'Barkada Bites', 'Classic Pinoy-style dinakdakan.', 175.00, 'Available'),
	('', 'Fish & Chips', 'Barkada Bites', 'Boneless fish with potato wedges.', 175.00, 'Available'),
	('', 'Sisig', 'Barkada Bites', 'Classic Pinoy sisig.', 175.00, 'Available'),
	('', "Tokwa't Baboy", 'Barkada Bites', 'Fried pork and tofu mix.', 175.00, 'Available'),
	('', 'Beef Quesadilla', 'Barkada Bites', 'Beef with tomato sauce and cheese wrapped in pita bread.', 185.00, 'Available'),
	('', 'Calamares', 'Barkada Bites', 'Fried breaded squid.', 185.00, 'Available'),
	('', 'Cheesy Beef Nachos', 'Barkada Bites', 'Nachos with cheese and ground beef.', 185.00, 'Available'),
	('', 'Pork Tofu Con Tausi', 'Barkada Bites', 'Filipino-Chinese style braised pork and tofu.', 185.00, 'Available'),
	('', 'Beef Salpicao', 'Barkada Bites', 'Seared beef sirloin.', 195.00, 'Available'),
	('', 'Salted Egg Chicken Poppers', 'Barkada Bites', 'Fried chicken bites covered in salted egg powder.', 195.00, 'Available'),
	('', 'Potato Wedges Overload', 'Barkada Bites', 'Thin cut breaded and fried potato slices with jalepeños and cheese sauce.', 195.00, 'Available'),
	('', 'Lemon Butter Shrimp', 'Barkada Bites', 'Shrimp ', 205.00, 'Available'),
	('', 'Gambas', 'Barkada Bites', 'Soft fried shrimp.', 205.00, 'Available'),
    ('', 'Chicken Karaage', 'Rice Meals', 'Japanese-style boneless fried chicken with rice', 155.00, 'Available'),
	('', 'Fish Tempura', 'Rice Meals', 'Boneless fried cream dori with rice', 165.00, 'Available'),
	('', 'Garlic Sausage', 'Rice Meals', 'Italian garlic sausage with rice', 165.00, 'Available'),
	('', 'Sweet & Sour Fish', 'Rice Meals', 'Fish Fillet seared in sweet pepper sauce with rice.', 165.00, 'Available'),
	('', 'Sweet Chili Pork', 'Rice Meals', 'Pork braised in salt, pepper, and chili sauce.', 165.00, 'Available'),
	('', 'Chicken Teriyaki', 'Rice Meals', 'Japanese-style fried chicken.', 175.00, 'Available'),
	('', 'Fried Chicken', 'Rice Meals', 'Pinoy-style fried chicken with fried egg and rice.', 175.00, 'Available'),
	('', 'Lechon Macau Pares', 'Rice Meals', 'Pares style pork chop.', 175.00, 'Available'),
	('', 'Pork Steak', 'Rice Meals', 'Pork braised in fish sauce and vinegar with rice.', 175.00, 'Available'),
	('', 'Pork Tonkatsu', 'Rice Meals', 'Japanese style breaded pork with rice.', 175.00, 'Available'),
	('', 'Loco Moco', 'Rice Meals', 'Beef burger steak with rice.', 185.00, 'Available'),
	('', 'Salted Egg Chicken', 'Rice Meals', 'Fried chicken with salted egg powder with rice.', 185.00, 'Available'),
	('', 'Roastbeef', 'Rice Meals', 'Classic Pinoy-style roasted beef.', 205.00, 'Available'),
    ('', 'Bacon Mac & Cheese', 'Pasta Twists', 'Classic macaroni and bacon bits with cheese sauce.', 185.00, 'Available'),
	('', 'Chicken & Mushroom', 'Pasta Twists', 'Pasta with sliced chicken and musshroom.', 185.00, 'Available'),
	('', 'Spicy Sausage', 'Pasta Twists', 'Pasta with Hungarian-style sausage.', 185.00, 'Available'),
	('', 'Aglio Olio', 'Pasta Twists', 'Pasta with virgin olive oil.', 195.00, 'Available'),
	('', 'Beef & Mushroom', 'Pasta Twists', 'Pasta with beef and mushroom served with creamy sauce.', 195.00, 'Available'),
	('', 'Beef & Sausage', 'Pasta Twists', 'Pasta with braised beef and Hungarian-style sausage.', 195.00, 'Available'),
	('', 'Aligue & Shrimp', 'Pasta Twists', 'Pasta with shrimp and seafood creamy sauce.', 205.00, 'Available'),
	('', 'Truffle Pasta', 'Pasta Twists', 'Pasta with mushroom and truffle paste and white sauce.', 225.00, 'Available'),
    ('', 'Chopsuey', 'Specials', 'Vegetable mix with chosuey sauce.', 155.00, 'Available'),
	('', 'Pancit Canton', 'Specials', 'Classic Pinoy-style pancit with vegetables.', 155.00, 'Available'),
	('', 'Sweet & Sour Fish Fillet', 'Specials', 'Fish Fillet seared in sweet pepper sauce.', 215.00, 'Available'),
	('', 'Lechon Paksiw', 'Specials', 'Classic Pinoy-style lechon paksiw.', 225.00, 'Available'),
	('', 'Bangus Ala Pobre', 'Specials', 'Opened Pinoy-style fried bangus', 235.00, 'Available'),
	('', 'Callos', 'Specials', 'Tender beef stew.', 235.00, 'Available'),
	('', 'Kare Kare', 'Specials', 'Classic Pinoy kare kare', 235.00, 'Available'),
	('', 'Pinoy Fried Chicken', 'Specials', 'Two pieces of fried chicken with potato wedges.', 325.00, 'Available'),
   	('', 'Home Made Gulaman', 'Drinks and Extras', '', 60.00, 'Available'),
	('', 'House Blend Iced Tea', 'Drinks and Extras', '', 60.00, 'Available'),
	('', 'Rice', 'Drinks and Extras', 'Steamed White Rice', 25.00, 'Available'),
	('', 'Garlic Rice', 'Drinks and Extras', 'Gralic fried rice.', 30.00, 'Available'),
	('', 'Garlic Bread', 'Drinks and Extras', '', 15.00, 'Available'),
	('', 'Pita Bread', 'Drinks and Extras', '', 25.00, 'Available'),
	('', 'Egg', 'Drinks and Extras', 'Fried egg', 20.00, 'Available'),
	('', 'Sriracha Mayo Dip', 'Drinks and Extras', 'Sauce', 10.00, 'Available'),
    ('', 'Tartar Sauce Dip', 'Drinks and Extras', 'Sauce', 10.00, 'Available'),
    ('', 'Garlic Yogurt Dip', 'Drinks and Extras', 'Sauce', 10.00, 'Available');

CREATE TABLE ORDER_DETAIL(
	ORDER_DETAIL_ID VARCHAR(8) NOT NULL PRIMARY KEY,
    ORDER_ID VARCHAR(8) NOT NULL,
    ITEM_ID VARCHAR(8) NOT NULL,
    ORDER_QUANTITY INT NOT NULL CHECK (ORDER_QUANTITY > 0),
    ORDER_PRICE DECIMAL(10,2) NOT NULL CHECK (ORDER_PRICE > 0),
    FOREIGN KEY (ORDER_ID) REFERENCES ORDERS(ORDER_ID)
		ON UPDATE CASCADE
		ON DELETE CASCADE,

    FOREIGN KEY (ITEM_ID) REFERENCES MENU_ITEM(ITEM_ID)
		ON UPDATE CASCADE
		ON DELETE RESTRICT
);

CREATE INDEX IDX_DETAIL_ORDER ON ORDER_DETAIL (ORDER_ID);

CREATE INDEX IDX_DETAIL_ITEM ON ORDER_DETAIL (ITEM_ID);

DELIMITER //
CREATE TRIGGER TRG_ORDER_DETAIL_ID
BEFORE INSERT ON ORDER_DETAIL
FOR EACH ROW
BEGIN
	DECLARE NEXT_ID INT;
	DECLARE NEW_ID VARCHAR(8);
    
	SELECT IFNULL(MAX(CAST(SUBSTRING(ORDER_DETAIL_ID, 3) AS UNSIGNED)), 0) + 1 
    INTO NEXT_ID
	FROM ORDER_DETAIL;
    
	SET NEW_ID = CONCAT('OD', LPAD(NEXT_ID, 6, '0'));
	SET NEW.ORDER_DETAIL_ID = NEW_ID;
END //
DELIMITER ;

CREATE TABLE PAYMENT(
	PAYMENT_ID VARCHAR(8) NOT NULL PRIMARY KEY,
    ORDER_ID VARCHAR(8) NOT NULL UNIQUE,
    PAYMENT_DATE DATE NOT NULL DEFAULT (CURDATE()),
    PAYMENT_METHOD ENUM('Cash', 'Online Payment') NOT NULL,
    PAYMENT_AMOUNT DECIMAL(10,2) NOT NULL CHECK (PAYMENT_AMOUNT > 0),
     FOREIGN KEY (ORDER_ID) REFERENCES ORDERS(ORDER_ID)
		ON UPDATE CASCADE
		ON DELETE CASCADE
);

CREATE INDEX IDX_PAYMENT_ORDER ON PAYMENT (ORDER_ID);

CREATE INDEX IDX_PAYMENT_METHOD ON PAYMENT (PAYMENT_METHOD);

DELIMITER //
CREATE TRIGGER TRG_PAYMENT_ID
BEFORE INSERT ON PAYMENT
FOR EACH ROW
BEGIN
	DECLARE NEXT_ID INT;
	DECLARE NEW_ID VARCHAR(8);
    
	SELECT IFNULL(MAX(CAST(SUBSTRING(PAYMENT_ID, 4) AS UNSIGNED)), 0) + 1 
    INTO NEXT_ID
	FROM PAYMENT;
    
	SET NEW_ID = CONCAT('PAY', LPAD(NEXT_ID, 5, '0'));
	SET NEW.PAYMENT_ID = NEW_ID;
END //

CREATE TRIGGER TRG_PAYMENT_AMOUNT
BEFORE INSERT ON PAYMENT
FOR EACH ROW
BEGIN
	DECLARE TOTAL_BILL DECIMAL(10, 2);
    
    SELECT IFNULL(SUM(ORDER_QUANTITY * ORDER_PRICE), 0)
    INTO TOTAL_BILL
    FROM ORDER_DETAIL
    WHERE ORDER_ID = NEW.ORDER_ID;
    
    SET NEW.PAYMENT_AMOUNT = TOTAL_BILL
        + (SELECT DELIVERY_FEE FROM ORDERS WHERE ORDER_ID = NEW.ORDER_ID);
END //
DELIMITER ;