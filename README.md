# Simple Image Analyzer

A simple image analysis project built with Python, FastAPI, and React.

The application allows users to upload an image and view basic information about it.

## Features

- Upload an image.
- Preview the uploaded image.
- Display image information.
- Analyze basic image properties.
- View the analysis results.

## Technologies Used

**Backend**

- Python
- FastAPI
- Pillow

**Frontend**

- React
- CSS

## Project Structure

```text
simple-image-analyzer/
│
├── backend/
│   ├── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/siraw21/Simple-Image-Analyzer.git
cd simple-image-analyzer
```

### 2. Run the Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

Backend runs at:

http://127.0.0.1:8000

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL shown in your terminal.

## How It Works

1. Open the application.
2. Select an image from your computer.
3. Preview the selected image.
4. Click the analyze button.
5. View the image information and analysis results.

## Purpose

This project is a beginner-friendly exercise for learning Python, FastAPI, React, and basic image processing.
