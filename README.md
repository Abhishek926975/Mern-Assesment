# Student Management System

A small student directory made with Express, HTML, CSS, and JavaScript. The page loads student data from the Express API.

## Run the project

1. Install [Node.js](https://nodejs.org/) if it is not installed.
2. Open a terminal in the `Backend` folder:

   ```powershell
   cd Backend
   npm install
   npm start
   ```

3. Open <http://localhost:3000> in your browser.

The backend serves the frontend page, so the API and page are available from the same address.

## API endpoints

| Method | Endpoint | What it returns |
| --- | --- | --- |
| GET | `/api/students` | All students |
| GET | `/api/students/active` | Active students |
| GET | `/api/students/inactive` | Inactive students |
| GET | `/api/students/count` | Total count, for example `{ "count": 4 }` |

## CORS

The backend allows requests from `http://localhost:5500`, which is useful when opening the frontend with a separate local development server such as VS Code Live Server. CORS lets the browser know that this frontend origin may request data from the API. When you open the page at `http://localhost:3000`, the page and API share the same origin.

## Project files

- `Backend/server.js` — Express server, student data, API routes, and CORS setup
- `Backend/package.json` — backend dependencies and start command
- `frontend/index.html` — page structure
- `frontend/style.css` — page styles
- `frontend/script.js` — loads data and updates the table
