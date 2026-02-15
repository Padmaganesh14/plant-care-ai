Plant Care AI

Plant Care AI is a web application built with React and TypeScript that helps users monitor and improve plant health using intelligent AI-driven tools.

This project includes a modern frontend interface and connects to an AI backend (or external APIs) to provide plant care insights such as species identification, health analysis, and care recommendations.

Project Overview

Plant Care AI aims to simplify how users take care of their plants by:

Identifying plant species

Analyzing plant images for health issues

Providing intelligent care suggestions

Helping users keep track of plant needs

AI-based plant care apps can include features like plant identification, health diagnosis, watering reminders, and growth tracking using image recognition and machine learning models.

Tech Stack

Framework: React

Language: TypeScript

Build Tool: Vite

Styling: Tailwind CSS

UI Components: shadcn-ui (as defined in the project files)

Deployment: Vercel (optional)

Installation

Clone the repository:

git clone https://github.com/Padmaganesh14/plant-care-ai.git
cd plant-care-ai


Install dependencies:

npm install

Running the Project

Start the development server:

npm run dev


The app will launch locally (usually at http://localhost:5173
) and reload automatically on changes.

Available Scripts
Script	Description
npm run dev	Start development server
npm run build	Create production build
npm run preview	Preview production build
Folder Structure
plant-care-ai/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── vite.config.ts

Usage

Open the app in your browser after starting the development server.

Use the plant upload / camera interface (if implemented) to analyze plant photos.

View plant species, health status, and care recommendations.

Save or bookmark plants you want to monitor.

(If you integrate an AI backend for plant identification and care, be sure to include the backend setup here.)

Deployment

Deploy your app to Vercel, Netlify, or any static hosting provider:

Push your repo to GitHub.

Connect your GitHub repo to your hosting service.

Set build command: npm run build and publish directory: dist/.

Contributing

Contributions are welcome:

Fork the repository.

Create a new branch.

Make your improvements.

Open a pull request.

License

This project is open source and available under the MIT License.

Author

Padma Ganesh
GitHub: https://github.com/Padmaganesh14
