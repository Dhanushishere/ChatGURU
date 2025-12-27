# Project Documentation

## Architecture
The application follows a standard Client-Server architecture.

- **Frontend (Client)**: React Single Page Application (SPA). Handles UI, user interactions, and communicates with the backend via REST API.
- **Backend (Server)**: Django REST Framework API. Handles business logic, authentication, and database interactions.
- **Database**: SQLite (file-based) for data persistence.

### Component Interaction
1. **User** interacts with React UI.
2. **React** sends HTTP requests (GET/POST) to Django API using Axios.
3. **Django** validates requests, interacts with the Database, and processes logic.
4. **Bot Logic** is executed within the Django view to generate responses immediately after user input.
5. **Response** is sent back to React and displayed.

## Design Decisions

### Backend
- **Django REST Framework**: Chosen for its robust serialization and built-in auth support.
- **Token Authentication**: Simple and effective for stateless API communication.
- **SQLite**: Lightweight and zero-configuration, perfect for this assessment scope.
- **Rule-based Bot**: Implemented simple keyword matching to simulate conversation without external dependencies.

### Frontend
- **React + Vite**: Fast development experience and modern tooling.
- **Context API**: Used for global state management (Authentication) to avoid prop drilling.
- **CSS Variables**: Used for consistent theming (Dark mode style).

## Chat Logic
The "AI" is a deterministic rule-based system located in `backend/chat/bot_logic.py`.
- It analyzes the input string for keywords (e.g., "hello", "weather").
- Returns a predefined response if a match is found.
- Returns a random generic response if no match is found.

## Persistence Strategy
- **Database**: All data (Users, Conversations, Messages) is stored in SQLite.
- **Restarts**: Since SQLite is file-based (`db.sqlite3`), data persists across server restarts.
- **Frontend**: JWT/Token is stored in `localStorage` to persist user session across page reloads.

## Future Improvements
1. **Scalability**: Switch to PostgreSQL/MySQL for production. Use Redis for caching.
2. **Real-time**: Implement WebSockets (Django Channels) for instant message delivery instead of HTTP polling/request-response.
3. **AI Integration**: Replace rule-based logic with a local LLM (e.g., Llama) or external API (OpenAI) for real intelligence.
4. **Security**: Implement refresh tokens, rate limiting, and stricter CORS policies.
