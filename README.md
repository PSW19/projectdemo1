# Jugal Solanki | Chartered Accountant & Virtual CFO - Landing Page

This repository contains the frontend application for the Jugal Solanki CA & Virtual CFO landing page.

## Project Structure

The codebase is organized as follows:
- **`/frontend`**: Contains the React application (built with Create React App & CRACO, styled with Tailwind CSS).

*(Note: There is currently no active backend directory in the project root. The site runs as a frontend-only application.)*

## How to Start the Project

Because the main application lives inside the `frontend` directory, you must navigate into that folder before running `npm` commands. Running `npm run dev` in the root directory will fail.

### Step-by-Step Instructions:

1. **Open your terminal** and ensure you are in the root directory (`projectdemo1`).
2. **Navigate into the frontend folder**:
   ```bash
   cd frontend
   ```
3. **Install dependencies** (you only need to do this the first time, or if packages change):
   ```bash
   npm install
   ```
4. **Start the development server**:
   ```bash
   npm start
   ```

The application will start, and you can view it in your browser at [http://localhost:3000](http://localhost:3000) (or whichever port React defaults to).

## Available Commands (inside `/frontend`)

- `npm start`: Runs the app in development mode.
- `npm run build`: Builds the app for production to the `build` folder.
- `npm test`: Runs the test watcher in an interactive mode.
