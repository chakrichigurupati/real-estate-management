-- Real Estate Management System Database (India - Andhra Pradesh)
CREATE DATABASE IF NOT EXISTS real_estate_db;
USE real_estate_db;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  saved_listings JSON DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS properties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(14,2) NOT NULL,
  type ENUM('sale', 'rent') NOT NULL,
  property_type ENUM('house', 'apartment', 'villa', 'plot', 'commercial') NOT NULL,
  bedrooms INT,
  bathrooms INT,
  area DECIMAL(10,2),
  address VARCHAR(255),
  city VARCHAR(100),
  state VARCHAR(100),
  pincode VARCHAR(20),
  latitude DECIMAL(10,8),
  longitude DECIMAL(11,8),
  amenities JSON,
  images JSON,
  virtual_tour_url VARCHAR(500),
  status ENUM('active', 'sold', 'rented', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS banks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  interest_rate DECIMAL(5,2) NOT NULL,
  max_loan_amount DECIMAL(14,2),
  min_credit_score INT,
  loan_term_years INT,
  down_payment_percent DECIMAL(5,2),
  features JSON,
  phone VARCHAR(30),
  website VARCHAR(255),
  rating DECIMAL(3,1)
);

CREATE TABLE IF NOT EXISTS cost_of_living (
  id INT AUTO_INCREMENT PRIMARY KEY,
  city VARCHAR(100),
  state VARCHAR(100),
  grocery_index DECIMAL(5,2),
  transport_index DECIMAL(5,2),
  utilities_index DECIMAL(5,2),
  healthcare_index DECIMAL(5,2),
  misc_index DECIMAL(5,2),
  overall_index DECIMAL(5,2),
  avg_rent_1br DECIMAL(10,2),
  avg_rent_2br DECIMAL(10,2),
  avg_home_price DECIMAL(14,2)
);

-- Demo users (password: password)
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@realestate.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin'),
('Ravi Kumar', 'ravi@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user'),
('Priya Reddy', 'priya@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user');

-- Properties in Guntur & Andhra Pradesh (prices in INR)
INSERT INTO properties (title, description, price, type, property_type, bedrooms, bathrooms, area, address, city, state, pincode, latitude, longitude, amenities, images, virtual_tour_url, status) VALUES
('Luxury 3BHK Apartment in Brodipet', 'Premium apartment in the heart of Guntur with modern interiors, car parking, and 24/7 security.', 7500000, 'sale', 'apartment', 3, 2, 1650, '45 Brodipet Main Road', 'Guntur', 'Andhra Pradesh', '522002', 16.3067, 80.4365, '["Car Parking","24/7 Security","Power Backup","Lift","Children Play Area"]', '["https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800","https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active'),
('Spacious Independent House in Nagarampalem', 'Well-maintained independent house with large garden and covered car parking near Nagarampalem.', 9200000, 'sale', 'house', 4, 3, 2400, '12 Venkateswara Nagar, Nagarampalem', 'Guntur', 'Andhra Pradesh', '522508', 16.2950, 80.4550, '["Car Parking","Garden","Borewell","Covered Parking","Vastu Compliant"]', '["https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800","https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active'),
('2BHK Flat for Rent near Collectorate', 'Ready-to-move 2BHK flat with good ventilation, close to Guntur Collectorate and bus stand.', 12000, 'rent', 'apartment', 2, 1, 1050, 'Arundelpet, Near Collectorate', 'Guntur', 'Andhra Pradesh', '522002', 16.3020, 80.4450, '["Power Backup","Water Supply","Lift","Security"]', '["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active'),
('Premium Villa in Vijayawada', 'Luxurious villa with private terrace, modular kitchen, and premium fittings near Benz Circle.', 18500000, 'sale', 'villa', 4, 4, 3200, '78 Benz Circle, MG Road', 'Vijayawada', 'Andhra Pradesh', '520010', 16.5062, 80.6480, '["Private Terrace","Modular Kitchen","Swimming Pool","Club House","Gym"]', '["https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800","https://images.unsplash.com/photo-1605146769289-440113cc3d00?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active'),
('Commercial Shop in Lakshmipuram', 'Prime commercial space on main road suitable for retail or office use.', 6800000, 'sale', 'commercial', 0, 1, 750, 'Lakshmipuram Main Road', 'Guntur', 'Andhra Pradesh', '522001', 16.3100, 80.4300, '["Main Road Frontage","Power Backup","24/7 Access","Parking"]', '["https://images.unsplash.com/photo-1497366216548-37526070297c?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active'),
('3BHK Flat for Rent in Visakhapatnam', 'Spacious sea-view apartment in MVP Colony with modern amenities and good connectivity.', 22000, 'rent', 'apartment', 3, 2, 1400, 'MVP Colony, Sector 7', 'Visakhapatnam', 'Andhra Pradesh', '530017', 17.7384, 83.2183, '["Sea View","Gym","Swimming Pool","Power Backup","Covered Parking"]', '["https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active'),
('CRDA Approved Plot in Mangalagiri', 'East-facing CRDA approved plot in a gated layout with all basic amenities and good road access.', 4200000, 'sale', 'plot', 0, 0, 1800, 'CRDA Layout, Mangalagiri', 'Mangalagiri', 'Andhra Pradesh', '522503', 16.4305, 80.5583, '["CRDA Approved","Gated Community","East Facing","Black Top Road","Electricity"]', '["https://images.unsplash.com/photo-1449844908441-8829872d2607?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active'),
('2BHK Independent House in Tirupati', 'Newly constructed house near Tirumala Bypass Road with car parking and compound wall.', 5500000, 'sale', 'house', 2, 2, 1200, 'Near Tirumala Bypass, Renigunta Road', 'Tirupati', 'Andhra Pradesh', '517501', 13.6288, 79.4192, '["Car Parking","Compound Wall","Borewell","Vastu Compliant","New Construction"]', '["https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=800"]', 'https://my.matterport.com/show/?m=demo', 'active');

-- Indian Banks
INSERT INTO banks (name, interest_rate, max_loan_amount, min_credit_score, loan_term_years, down_payment_percent, features, phone, website, rating) VALUES
('State Bank of India (SBI)', 8.50, 50000000, 650, 30, 10.0, '["Lowest interest rates","No prepayment charges","PMAY eligible","Flexible EMI","Online application"]', '1800-11-2211', 'https://www.sbi.co.in/homeloan', 4.5),
('HDFC Bank', 8.75, 100000000, 700, 30, 10.0, '["Quick approval in 5 days","Balance transfer","Top-up loan","Online tracking","Doorstep service"]', '1800-202-6161', 'https://www.hdfc.com/housing-loans', 4.4),
('ICICI Bank', 8.85, 75000000, 700, 30, 15.0, '["Instant approval","Balance transfer","Flexi EMI","Online tracking","Dedicated RM"]', '1800-102-4242', 'https://www.icicibank.com/personal-banking/loans/home-loan', 4.3),
('Axis Bank', 8.90, 50000000, 680, 30, 10.0, '["Zero prepayment charges","Digital processing","Fast disbursal","NRI home loans","Insurance bundled"]', '1800-419-0068', 'https://www.axisbank.com/retail/loans/home-loan', 4.2),
('LIC Housing Finance', 8.65, 30000000, 650, 30, 10.0, '["Competitive rates","Long tenure","Balance transfer","PMAY subsidy","Pan-India network"]', '1800-258-5678', 'https://www.lichousing.com', 4.3),
('Bank of Baroda', 8.60, 40000000, 650, 30, 10.0, '["Low processing fee","PMAY eligible","Overdraft facility","Women borrower discount","Flexible repayment"]', '1800-5700', 'https://www.bankofbaroda.in/personal-banking/loans/home-loans', 4.1);

-- Cost of Living in Andhra Pradesh cities (INR)
INSERT INTO cost_of_living (city, state, grocery_index, transport_index, utilities_index, healthcare_index, misc_index, overall_index, avg_rent_1br, avg_rent_2br, avg_home_price) VALUES
('Guntur', 'Andhra Pradesh', 88.5, 75.2, 80.3, 82.1, 79.4, 82.1, 8500, 13000, 4500000),
('Vijayawada', 'Andhra Pradesh', 92.3, 80.5, 84.7, 85.6, 83.2, 85.6, 11000, 17000, 6500000),
('Visakhapatnam', 'Andhra Pradesh', 95.4, 83.7, 87.1, 88.3, 90.1, 89.2, 14000, 22000, 8000000),
('Tirupati', 'Andhra Pradesh', 90.1, 77.4, 81.5, 83.2, 82.5, 83.5, 9000, 14000, 5000000),
('Nellore', 'Andhra Pradesh', 86.2, 72.8, 78.4, 80.5, 77.9, 79.8, 7500, 11500, 3800000),
('Kurnool', 'Andhra Pradesh', 84.5, 70.3, 76.8, 78.9, 76.2, 77.7, 7000, 10500, 3500000);
