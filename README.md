# Quiz App

This repository contains both the backend and frontend parts of the Quiz App.

---

## Backend

The backend of the Quiz App is built using Node.js, Express, Sequelize ORM, and PostgreSQL.

### Features

- Create, update, delete quizzes
- Add questions to quizzes
- Fetch quiz details and their questions
- Automatically delete associated questions when a quiz is deleted

### Technologies Used

- Node.js
- Express
- PostgreSQL
- Sequelize ORM

### Getting Started - Backend

1. Clone the repository:
    ```bash
    git clone https://github.com/hmdlyeva/quiz-builder.git
    cd quiz-builder/backend
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Create a `.env` file in the `backend` directory with the following variables:
    ```
    DB_NAME=your_database
    DB_USER=your_username
    DB_PASSWORD=your_password
    DB_HOST=localhost
    DB_PORT=5432
    PORT=8080
    ```

4. Start the backend server:
    ```bash
    npm start
    ```

---

## Frontend

The frontend of the Quiz App is built with **Next.js** and **Tailwind CSS**.

### Features

- Responsive UI for listing quizzes
- Quiz creation and management interface
- Dynamic quiz taking experience with validation
- Styled with Tailwind CSS for rapid UI development

### Technologies Used

- Next.js
- React
- Tailwind CSS

### Getting Started - Frontend

1. Navigate to the frontend directory:
    ```bash
    cd ../frontend
    ```

2. Install dependencies:
    ```bash
    npm install
    ```

3. Run the development server:
    ```bash
    npm run dev
    ```

4. Open your browser and go to:
    ```
    http://localhost:3000
    ```

---

## Project Structure

- `backend/` - Node.js backend server with REST API
- `frontend/` - Next.js frontend app styled with Tailwind CSS

---

## Notes

- Make sure your backend server is running before using the frontend app.
- Environment variables for both backend and frontend should be properly configured.
