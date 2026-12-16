# Developer Setup Guide

Follow these steps to set up and run the Vardhaman Tours & Travels project locally.

## 1. Prerequisites

Make sure the following software is installed:

- Node.js (LTS version recommended)
- npm
- Git
- MongoDB Atlas account or local MongoDB installation
- VS Code (recommended)

## 2. Clone the Repository

```bash
git clone <your-repository-url>
cd vardhaman-travels
```

## 3. Project Structure

The project contains two main applications:

```text
vardhaman-travels/
│
├── client/
│   └── vite-project/    # React frontend
│
├── server/              # Node.js and Express backend
│
└── README.md
```

## 4. Backend Setup

Open a terminal and navigate to the backend folder:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

Add the following environment variables:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace `MONGO_URI` with your MongoDB connection string and `JWT_SECRET` with a secure random secret.

Start the backend server:

```bash
npm run dev
```

If the `dev` script is not configured, check `server/package.json` and use the available start command.

Backend default URL:

```text
http://localhost:5000
```

To verify the backend, open the URL in your browser. It should return a successful API response.

## 5. Frontend Setup

Open a new terminal and navigate to the frontend folder:

```bash
cd client/vite-project
npm install
```

Create a `.env` file inside the frontend folder.

Add:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:

```bash
npm run dev
```

Frontend default URL:

```text
http://localhost:5173
```

Open this URL in your browser to access the website.

## 6. Running the Complete Project

Run the frontend and backend in two separate terminals.

**Terminal 1 – Backend**

```bash
cd server
npm run dev
```

**Terminal 2 – Frontend**

```bash
cd client/vite-project
npm run dev
```

Make sure MongoDB is running and the backend database connection is successful.

## 7. Environment Variables

| Variable | Application | Purpose |
|---|---|---|
| `PORT` | Backend | Backend server port |
| `CLIENT_URL` | Backend | Frontend URL for CORS |
| `MONGO_URI` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | JWT authentication secret |
| `VITE_API_URL` | Frontend | Backend API base URL |

## 8. Important Development Notes

- Never commit `.env` files to GitHub.
- Never commit `node_modules`.
- Do not share database credentials or JWT secrets.
- Install dependencies using `npm install` after cloning the repository.
- Use environment variables for application configuration.
- Keep frontend and backend running while testing the application.
- Check terminal and browser console errors if something does not work.

## 9. Git Ignore Configuration

Make sure the root `.gitignore` includes:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
```

## 10. Ready to Develop

After completing the above steps:

- Frontend runs on `http://localhost:5173`.
- Backend runs on `http://localhost:5000`.
- Backend connects to MongoDB.
- Frontend communicates with the backend through the configured API URL.

The development environment is now ready.

**Note:** Admin login credentials should be obtained from the project administrator. Do not assume default credentials.