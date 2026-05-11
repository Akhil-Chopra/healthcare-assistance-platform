🏥 Healthcare Assistance Platform

A full-stack Healthcare Assistance Platform that helps users access basic healthcare support online. The platform includes secure authentication, role-based dashboards, doctor management, appointment booking, profile management, and an AI-powered healthcare chatbot using Gemini and LangGraph.

📌 Features
👤 Authentication & User Management
Patient signup and login
Secure JWT-based authentication
Password hashing using bcryptjs
Profile update and password change
Role-based access control
🩺 Role-Based System

The platform supports three user roles:

Patient
Doctor
Admin

Each role has different permissions and dashboard functionality.

🚀 Core Features
👨‍⚕️ Doctor Management
View doctor listings
Search and filter doctors
Admin can add, update, and delete doctors
📅 Appointment System
Book appointments with doctors
Cancel appointments
Manage appointment status
Doctor/Admin appointment management
🤖 AI Healthcare Chatbot
AI-powered healthcare assistant using Gemini
LangGraph-based chatbot workflow
Emergency message detection
Chat history saving and clearing
General healthcare guidance with safety disclaimers
🎯 Project Purpose

This project was built to solve a common healthcare accessibility problem by providing a simple platform where users can:

Find doctors
Book appointments
Ask basic healthcare questions
Manage healthcare information online

The project was also developed to improve full-stack development skills by combining:

Frontend development
Backend APIs
Database management
Authentication systems
AI integration

The goal of the platform is not to replace professional healthcare services, but to provide helpful healthcare assistance and guidance.

⚙️ How The System Works

The platform follows a full-stack client-server architecture.

Frontend

The frontend allows users to:

Register and log in
Browse doctors
Book appointments
Chat with the AI assistant
Manage profiles and appointments
Backend

The backend handles:

API requests
Authentication
Database operations
Route protection
Appointment management
AI chatbot processing
🔄 Application Workflow
User interacts with the frontend
Frontend sends API requests to the backend
Backend processes requests
MongoDB stores or retrieves data
Backend sends responses
Frontend updates the UI
🔐 Authentication Flow
Users create an account and log in
Backend generates a JWT token
Token is stored in the browser
Protected routes require authentication token

Protected actions include:

Booking appointments
Managing profiles
Accessing dashboards
Chat history management
📅 Appointment Workflow
Patient selects a doctor
Chooses date and time
Submits appointment reason
Appointment is stored in MongoDB
Patients can view/cancel appointments
Doctors/Admins manage appointment statuses
🤖 AI Chatbot Workflow
User sends a message from chatbot page
Backend processes request using LangGraph
Emergency-related queries are handled safely
General healthcare queries are sent to Gemini API
AI-generated response is returned
Chat history is stored for logged-in users
🛠️ Tech Stack
Frontend
HTML
CSS
JavaScript
Fetch API
LocalStorage
Responsive Web Design
Backend
Node.js
Express.js
MongoDB
Mongoose
JWT Authentication
bcryptjs
dotenv
CORS
AI & Chatbot
Google Gemini API
LangGraph
Rule-based emergency detection
🗄️ Database Collections
Users
Doctors
Appointments
ChatMessages
🔌 API Features
Authentication APIs
Doctor APIs
Appointment APIs
Chatbot APIs
Profile APIs
🔒 Security Features
Password hashing with bcryptjs
JWT token authentication
Protected backend routes
Role-based authorization
Environment variables for secret keys
Secure MongoDB Atlas connection
🎨 UI/UX Features
Responsive design
Mobile-friendly layout
Professional healthcare-style UI
Role-based navigation
Card-based interface
Form validation and feedback messages
✅ Results Achieved

The final system successfully allows users to:

Register and log in securely
Access dashboards based on roles
Browse and search doctors
Book and cancel appointments
Manage appointments
Manage doctor records as admin
Update profile information
Chat with an AI healthcare assistant
Save and clear chatbot history

The chatbot provides general healthcare guidance while encouraging users to contact medical professionals for proper diagnosis and treatment.

📚 Learning Outcomes

This project helped improve understanding of:

Full-stack web development
REST API development
Authentication and authorization
MongoDB database operations
AI integration in web applications
Role-based access systems
Responsive frontend design
🚧 Future Improvements

Possible future enhancements:

Video consultation support
Email/SMS notifications
Online prescription system
Payment integration
Real-time chat with doctors
Advanced AI healthcare recommendations
Mobile application support
📌 Conclusion

The Healthcare Assistance Platform demonstrates how modern web technologies and AI can be combined to create a practical healthcare support system. The project integrates frontend development, backend APIs, authentication, database management, and AI-powered assistance into a complete full-stack application.