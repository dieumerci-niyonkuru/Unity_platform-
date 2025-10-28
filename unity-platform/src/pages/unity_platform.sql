-- =============================================
-- UNITY PLATFORM - COMPLETE DATABASE SETUP
-- =============================================

-- Create Database
DROP DATABASE IF EXISTS unity_platform;
CREATE DATABASE unity_platform;
USE unity_platform;

-- =============================================
-- USERS TABLE
-- =============================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    user_type ENUM('diaspora', 'resident', 'business') NOT NULL,
    avatar VARCHAR(255) DEFAULT NULL,
    bio TEXT,
    location VARCHAR(100),
    phone VARCHAR(20),
    skills JSON,
    experience VARCHAR(50),
    website VARCHAR(255),
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    last_login DATETIME DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- =============================================
-- BUSINESSES TABLE
-- =============================================
CREATE TABLE businesses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    category ENUM('Technology', 'Agriculture', 'Tourism', 'Manufacturing', 'Energy', 'Services', 'Education', 'Healthcare') NOT NULL,
    location VARCHAR(100) NOT NULL,
    contact_email VARCHAR(100),
    contact_phone VARCHAR(20),
    website VARCHAR(255),
    owner_id INT NOT NULL,
    employees ENUM('1-10', '11-50', '51-200', '201-500', '501-1000', '1000+'),
    founded YEAR,
    seeking JSON,
    images JSON,
    rating DECIMAL(3,2) DEFAULT 0.00,
    is_verified BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_category (category),
    INDEX idx_location (location),
    INDEX idx_rating (rating),
    FULLTEXT(name, description)
);

-- =============================================
-- JOBS TABLE (FIXED - No JSON in FULLTEXT)
-- =============================================
CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    company VARCHAR(100) NOT NULL,
    location VARCHAR(100) NOT NULL,
    type ENUM('Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance') NOT NULL,
    remote ENUM('Remote', 'Hybrid', 'On-site') NOT NULL,
    salary_min DECIMAL(10,2),
    salary_max DECIMAL(10,2),
    salary_currency VARCHAR(3) DEFAULT 'USD',
    skills JSON,
    requirements JSON,
    responsibilities JSON,
    benefits JSON,
    employer_id INT NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    expiry_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employer_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_type (type),
    INDEX idx_remote (remote),
    INDEX idx_location (location),
    INDEX idx_employer (employer_id),
    FULLTEXT(title, description, company)  -- Removed skills from FULLTEXT
);

-- =============================================
-- APPLICATIONS TABLE
-- =============================================
CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    user_id INT NOT NULL,
    resume VARCHAR(255),
    cover_letter TEXT,
    status ENUM('pending', 'reviewed', 'rejected', 'accepted') DEFAULT 'pending',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_status (status),
    INDEX idx_applied_at (applied_at),
    INDEX idx_job_user (job_id, user_id)
);

-- =============================================
-- BUSINESS REVIEWS TABLE
-- =============================================
CREATE TABLE business_reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    business_id INT NOT NULL,
    user_id INT NOT NULL,
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (business_id) REFERENCES businesses(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_review (business_id, user_id),
    INDEX idx_business (business_id),
    INDEX idx_user (user_id)
);

-- =============================================
-- CONNECTIONS TABLE
-- =============================================
CREATE TABLE connections (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    connected_user_id INT NOT NULL,
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (connected_user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_connection (user_id, connected_user_id),
    INDEX idx_user (user_id),
    INDEX idx_connected_user (connected_user_id),
    INDEX idx_status (status)
);

-- =============================================
-- MESSAGES TABLE
-- =============================================
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (receiver_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_conversation (sender_id, receiver_id, created_at),
    INDEX idx_sender (sender_id),
    INDEX idx_receiver (receiver_id)
);

-- =============================================
-- JOB SKILLS TABLE (Additional table for better search)
-- =============================================
CREATE TABLE job_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    skill VARCHAR(100) NOT NULL,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    INDEX idx_skill (skill),
    INDEX idx_job (job_id)
);

-- =============================================
-- USER SKILLS TABLE (Additional table for better search)
-- =============================================
CREATE TABLE user_skills (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    skill VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_skill (skill),
    INDEX idx_user (user_id)
);

-- =============================================
-- SAMPLE DATA INSERTION
-- =============================================

-- Insert Sample Users (passwords are: password123)
INSERT INTO users (name, email, password, user_type, location, bio, skills) VALUES
('John Diaspora', 'john.diaspora@email.com', '$2a$12$LQv3c1yqBNWR2SCNafbB.uT9HHgfG3LSAhOyE.6ZzrGk9GLX.mL2W', 'diaspora', 'New York, USA', 'Software engineer with 5+ years experience looking to invest in Rwandan tech startups', '["JavaScript", "React", "Node.js", "AWS", "Python"]'),
('Marie Resident', 'marie.resident@email.com', '$2a$12$LQv3c1yqBNWR2SCNafbB.uT9HHgfG3LSAhOyE.6ZzrGk9GLX.mL2W', 'resident', 'Kigali, Rwanda', 'Local business owner seeking international partnerships', '["Business Management", "Marketing", "French", "Kinyarwanda"]'),
('David Business', 'david.business@email.com', '$2a$12$LQv3c1yqBNWR2SCNafbB.uT9HHgfG3LSAhOyE.6ZzrGk9GLX.mL2W', 'business', 'Kigali, Rwanda', 'CEO of Kigali Tech Hub', '["Leadership", "Technology", "Investment", "Startups"]'),
('Sarah Investor', 'sarah.investor@email.com', '$2a$12$LQv3c1yqBNWR2SCNafbB.uT9HHgfG3LSAhOyE.6ZzrGk9GLX.mL2W', 'diaspora', 'London, UK', 'Angel investor interested in African tech startups', '["Investment", "Finance", "Business Strategy"]'),
('James Developer', 'james.developer@email.com', '$2a$12$LQv3c1yqBNWR2SCNafbB.uT9HHgfG3LSAhOyE.6ZzrGk9GLX.mL2W', 'resident', 'Kigali, Rwanda', 'Full-stack developer passionate about building solutions for Rwanda', '["React", "Node.js", "MongoDB", "TypeScript"]');

-- Insert user skills into user_skills table
INSERT INTO user_skills (user_id, skill) VALUES
(1, 'JavaScript'), (1, 'React'), (1, 'Node.js'), (1, 'AWS'), (1, 'Python'),
(2, 'Business Management'), (2, 'Marketing'), (2, 'French'), (2, 'Kinyarwanda'),
(3, 'Leadership'), (3, 'Technology'), (3, 'Investment'), (3, 'Startups'),
(4, 'Investment'), (4, 'Finance'), (4, 'Business Strategy'),
(5, 'React'), (5, 'Node.js'), (5, 'MongoDB'), (5, 'TypeScript');

-- Insert Sample Businesses
INSERT INTO businesses (name, description, category, location, contact_email, contact_phone, website, owner_id, employees, founded, seeking, rating) VALUES
('Kigali Tech Hub', 'Innovation center for tech startups and digital solutions in Rwanda. We connect local talent with global opportunities and provide incubation services.', 'Technology', 'Kigali, Rwanda', 'contact@kigalitech.rw', '+250788123456', 'https://kigalitech.rw', 3, '51-200', 2018, '["Investment", "Technical Partners", "Market Expansion", "Mentors"]', 4.8),
('Rwanda Coffee Exporters', 'Premium Rwandan coffee beans sourced directly from local farmers. We specialize in exporting high-quality coffee to international markets.', 'Agriculture', 'Musanze, Rwanda', 'info@rwandacoffee.rw', '+250788654321', 'https://rwandacoffee.rw', 3, '11-50', 2015, '["Export Partners", "Distribution Networks", "Investment", "Quality Control Experts"]', 4.9),
('Nyungwe Tours', 'Eco-tourism company offering guided forest experiences and sustainable tourism packages in Nyungwe National Park.', 'Tourism', 'Nyungwe, Rwanda', 'book@nyungwetours.rw', '+250788112233', 'https://nyungwetours.rw', 2, '1-10', 2019, '["Tour Operators", "Marketing Partners", "Investors", "Sustainability Experts"]', 4.7),
('Green Energy Rwanda', 'Solar energy solutions provider for homes and businesses across Rwanda. Committed to powering Rwanda green future.', 'Energy', 'Rubavu, Rwanda', 'power@greenenergy.rw', '+250788445566', 'https://greenenergy.rw', 2, '11-50', 2017, '["Technology Partners", "Investors", "Installation Partners", "Research Collaboration"]', 4.6),
('Kigali Fashion House', 'Traditional and modern Rwandan fashion designs. Empowering local artisans and promoting Rwandan culture worldwide.', 'Manufacturing', 'Kigali, Rwanda', 'hello@kigalifashion.rw', '+250788778899', 'https://kigalifashion.rw', 4, '11-50', 2020, '["Retail Partners", "Export Opportunities", "Design Collaborations"]', 4.5);

-- Insert Sample Jobs
INSERT INTO jobs (title, description, company, location, type, remote, salary_min, salary_max, skills, requirements, employer_id, expiry_date) VALUES
('Senior Software Developer', 'We are looking for a senior developer to lead our platform development and mentor junior developers. You will work on cutting-edge technology solutions for the Rwandan market.', 'Kigali Tech Hub', 'Kigali, Rwanda', 'Full-time', 'Hybrid', 3000, 5000, '["React", "Node.js", "AWS", "TypeScript", "MongoDB"]', '["5+ years experience", "Degree in Computer Science", "Team leadership experience"]', 3, '2024-12-31'),
('Agriculture Project Manager', 'Manage agricultural projects and coordinate with local farmers to improve yields and market access. Focus on sustainable farming practices.', 'Rwanda Coffee Exporters', 'Musanze, Rwanda', 'Full-time', 'On-site', 2000, 3500, '["Project Management", "Agriculture", "French", "Kinyarwanda", "Sustainability"]', '["3+ years project management", "Agriculture background", "Bilingual French/English"]', 3, '2024-11-30'),
('Tourism Marketing Specialist', 'Create compelling marketing content to promote Rwandan tourism to international audiences. Develop digital marketing strategies and manage social media presence.', 'Visit Rwanda', 'Kigali, Rwanda', 'Contract', 'Remote', 1500, 2500, '["Digital Marketing", "Social Media", "Tourism", "English", "Content Creation"]', '["2+ years marketing experience", "Portfolio required", "Excellent writing skills"]', 2, '2024-10-31'),
('Financial Analyst', 'Analyze financial data and market trends to support investment decisions and strategic planning for growing businesses in Rwanda.', 'Bank of Kigali', 'Kigali, Rwanda', 'Full-time', 'Hybrid', 2500, 4000, '["Financial Analysis", "Excel", "Data Modeling", "Reporting", "French"]', '["CFA/CPA preferred", "3+ years banking experience", "Advanced Excel skills"]', 2, '2024-12-15'),
('Frontend Developer', 'Build responsive and user-friendly interfaces for our growing platform. Work with modern technologies and contribute to open-source projects.', 'Kigali Tech Hub', 'Kigali, Rwanda', 'Full-time', 'Hybrid', 2000, 3500, '["React", "JavaScript", "CSS", "UI/UX", "Responsive Design"]', '["2+ years frontend experience", "Portfolio required", "Knowledge of modern frameworks"]', 3, '2024-11-15');

-- Insert job skills into job_skills table
INSERT INTO job_skills (job_id, skill) VALUES
(1, 'React'), (1, 'Node.js'), (1, 'AWS'), (1, 'TypeScript'), (1, 'MongoDB'),
(2, 'Project Management'), (2, 'Agriculture'), (2, 'French'), (2, 'Kinyarwanda'), (2, 'Sustainability'),
(3, 'Digital Marketing'), (3, 'Social Media'), (3, 'Tourism'), (3, 'English'), (3, 'Content Creation'),
(4, 'Financial Analysis'), (4, 'Excel'), (4, 'Data Modeling'), (4, 'Reporting'), (4, 'French'),
(5, 'React'), (5, 'JavaScript'), (5, 'CSS'), (5, 'UI/UX'), (5, 'Responsive Design');

-- Insert Sample Reviews
INSERT INTO business_reviews (business_id, user_id, rating, comment) VALUES
(1, 1, 5, 'Excellent tech hub with great vision! The team is very professional and the opportunities are amazing.'),
(1, 2, 4, 'Good initiatives for local developers. Would love to see more international partnerships.'),
(2, 1, 5, 'Best Rwandan coffee I have ever tasted! The export quality is exceptional.'),
(3, 4, 4, 'Beautiful eco-tourism experience. Very professional guides and sustainable approach.'),
(4, 5, 5, 'Great solar solutions for rural areas. Making a real difference in communities.');

-- Insert Sample Connections
INSERT INTO connections (user_id, connected_user_id, status) VALUES
(1, 3, 'accepted'),
(1, 2, 'accepted'),
(2, 3, 'accepted'),
(4, 1, 'pending'),
(5, 1, 'accepted');

-- Insert Sample Messages
INSERT INTO messages (sender_id, receiver_id, message) VALUES
(1, 3, 'Hello David! I am interested in investing in your tech hub. Can we schedule a call?'),
(3, 1, 'Hi John! That sounds great. I am available tomorrow at 2 PM. Looking forward to our conversation.'),
(2, 3, 'Hi David, I would like to discuss potential partnerships for my tourism business.');

-- Insert Sample Applications
INSERT INTO applications (job_id, user_id, status) VALUES
(1, 5, 'pending'),
(2, 2, 'reviewed'),
(3, 1, 'pending');

-- Update business ratings based on reviews
UPDATE businesses b 
SET rating = (
    SELECT ROUND(AVG(rating), 2) 
    FROM business_reviews br 
    WHERE br.business_id = b.id
);

-- =============================================
-- DATABASE SETUP COMPLETE
-- =============================================
SELECT '✅ Unity Platform Database Setup Complete!' as status;
SELECT COUNT(*) as total_users FROM users;
SELECT COUNT(*) as total_businesses FROM businesses;
SELECT COUNT(*) as total_jobs FROM jobs;
SELECT COUNT(*) as total_applications FROM applications;