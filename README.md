# Full-Stack Chat Application

A ChatGPT-like conversational application built with Django (Backend) and React (Frontend).

## Features
- **Chat Interface**: Real-time-like chat experience.
- **Custom Bot Logic**: Rule-based response system (no external APIs).
- **Persistence**: Conversations and messages are stored in SQLite.
- **Authentication**: User signup and login with token-based auth.
- **Session Isolation**: Users only see their own conversations.

## Tech Stack
- **Backend**: Python, Django, Django REST Framework
- **Frontend**: React, Vite, Axios
- **Database**: SQLite

## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+

### Backend Setup
1. Navigate to `backend` directory:
   ```bash
   cd backend
   ```
2. Create and activate virtual environment:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run migrations:
   ```bash
   python manage.py migrate
   ```
5. Start server:
   ```bash
   python manage.py runserver
   ```

### Frontend Setup
1. Navigate to `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start development server:
   ```bash
   npm run dev
   ```

## Usage
1. Open `http://localhost:5173` in your browser.
2. Sign up for a new account.
3. Login with your credentials.
4. Click "+" to create a new chat.
5. Start typing messages!

## Deployment
This project is configured for local deployment. For production:
- Use Gunicorn/Uvicorn for Django.
- Build React app (`npm run build`) and serve via Nginx/Apache.
- Set `DEBUG=False` in Django settings.
