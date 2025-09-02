# Captionier

Captionier is a full-stack web application that generates compelling, human-like captions for your images using Google Gemini AI. Upload an image, provide context or style, and instantly receive a creative caption tailored to your needs.

## Features

- 🌟 Modern React + TypeScript frontend with Vite and Tailwind CSS
- 🤖 AI-powered caption generation using Google Gemini (Generative AI)
- 📷 Image upload with live preview
- ✍️ Custom context & style input for personalized captions
- ⚡ Fast, responsive, and visually appealing UI
- 📋 One-click copy to clipboard

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### 1. Clone the repository

```sh
git clone https://github.com/yourusername/captionGenerator.git
cd captionGenerator
```

### 2. Setup the Server

```sh
cd server
npm install
```

Create a `.env` file in the `server` directory:

```
PORT=5000
API_KEY=your_google_gemini_api_key
```

Start the server:

```sh
npm start
```

### 3. Setup the Client

```sh
cd ../client
npm install
npm run dev
```

The client will run at [http://localhost:5173](http://localhost:5173).

## Usage

1. Open the app in your browser.
2. Upload an image.
3. Enter context or style (e.g., "funny", "inspirational", "for Instagram").
4. Click "Generate Caption".
5. Copy and use your AI-generated caption!

## Project Structure

```
captionGenerator/
├── client/   # React frontend
└── server/   # Express backend
```

## Technologies Used

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, Lucide Icons, Axios
- **Backend:** Express, Google Generative AI, dotenv, cors

## License

MIT

---
