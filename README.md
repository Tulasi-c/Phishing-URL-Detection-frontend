# Phishing URL Detector - Frontend

This is the frontend of the **Phishing URL Detector** web application.  
It is built with **React.js** and provides a simple interface for users to enter URLs, send them to the backend API, and display whether the URL is **Phishing** or **Legitimate**.

---

## Features
- Input field for users to enter a URL
- Sends requests to the backend API
- Displays classification results (Phishing / Legitimate)
- Added the small dashboard to show the % of phishing vs safe urls tested
- explains why the url was flagged
- piechart is also added to show % of tested urls 
- Error handling if backend is unreachable
- Responsive UI for easy usage

---

## Requirements
- Node.js (>= 14.x recommended)
- npm 
---

## Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_FRONTEND_REPO.git
   cd frontend

## install dependencies
npm install

## run the develpment server
npm start
The app will run at http://localhost:3000/ by default.

## folder structure
frontend/
├── public/
│   ├── index.html
├── src/
│   ├── components/
│   │   └── UrlForm.js
│   ├── App.js
│   ├── index.js
├── package.json
├── package-lock.json
└── README.md

## Notes

- Ensure the backend server is running before testing the frontend.
- Update the API endpoint in your frontend code if the backend is deployed on a different URL (e.g., Render/Heroku/Railway).
