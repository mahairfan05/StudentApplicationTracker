# 🎓 Student Application Tracker

An intelligent, web-based Student Application Tracking System designed to streamline academic application management, review, and approval processes. The platform connects students, teachers, and administrators through dedicated dashboards, automated notifications, and AI-powered application analysis.

## 🚀 Features

### 👨‍🎓 Student Portal
- Student registration and authentication.
- Submit and manage academic applications.
- View application status and approval decisions.
- Track application history.
- Receive notifications about application updates.
- View teacher and administrator feedback.

### 👩‍🏫 Teacher Portal
- Dedicated teacher dashboard.
- View assigned student applications.
- Review application details and supporting documents.
- Analyze attached PDF documents.
- Provide feedback and comments.
- Respond to assigned applications.

### 👨‍💼 Admin Portal
- Administrative dashboard.
- Manage student and teacher records.
- View and manage applications.
- Assign applications to teachers.
- Monitor application progress.
- Manage application approval workflows.

### 🤖 AI-Powered Application Analysis
- AI-assisted application analysis using Ollama.
- PDF-aware document processing.
- Extract relevant information from application attachments.
- Analyze application content and supporting evidence.
- Generate urgency recommendations with reasoning.
- Provide evidence-based insights to support application reviews.

### 🔔 Notification System
- Notifications for application updates.
- Student notifications for decisions and feedback.
- Application workflow updates.
- Supabase-powered notification management.

### 📄 Document Management
- PDF application attachments.
- Private Supabase Storage integration.
- Secure document access based on application permissions.
- PDF text extraction for AI analysis.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Development and build tool |
| JavaScript | Application development |
| CSS | Styling and responsive UI |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Supabase | Database, authentication and storage |
| PostgreSQL | Relational database |
| Ollama | Local AI model integration |
| PDF Processing | Application document extraction |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
StudentApplicationTracker/
│
├── api/
│   └── generate-application.js
│
├── backend/
│   ├── aiProviders/
│   │   └── oll
