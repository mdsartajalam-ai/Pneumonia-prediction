
# AI-Powered Deep Learning Pneumonia Detection and Analyzer WebApp

AI-Powered Pneumonia Detection WebApp is a web-based application that detects pneumonia from Chest X-ray images using a trained deep learning model. The system provides a simple interface for uploading X-ray images and returns prediction results through a backend inference API.

---

## Project Overview

Pneumonia is a serious respiratory infection that can be identified using Chest X-ray imaging. This project aims to support early screening by leveraging a deep learning model to classify Chest X-ray images into Normal or Pneumonia categories.

---

## Key Features

* Chest X-ray image upload for prediction
* Deep learning based classification (Normal vs Pneumonia)
* Backend API for model inference
* Clean and responsive user interface
* Modular frontend and backend structure

---

## Tech Stack

**Frontend**

* HTML, CSS, JavaScript (or React, based on implementation)

**Backend**

* Python
* Flask or FastAPI
* TensorFlow / Keras
* NumPy, OpenCV

---

## Project Structure

```
AI-Powered-Pneumonia-Detection-WebApp/
├── backend/
│   ├── models/
│   │   └── xray_model.h5
│   ├── app.py
│   ├── requirements.txt
│   └── utils/
├── src/
├── public/
├── index.html 
├── package.json
└── README.md
```

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mandeep6207/AI-Powered-Pneumonia-Detection-WebApp.git
cd AI-Powered-Pneumonia-Detection-WebApp
```

---

## Backend Setup (Python)

### 2. Create Virtual Environment 

```bash
python -m venv venv
```

### 3. Activate Virtual Environment

**Windows (PowerShell):**

```powershell
venv\Scripts\Activate
```

**Linux / Mac:**

```bash
source venv/bin/activate
```

### 4. Install Backend Dependencies

```bash
pip install -r backend/requirements.txt
```

### 5. Run Backend Server

```bash
python backend/app.py
```

The backend will start on a local development server (example: `http://127.0.0.1:5000`).

---

### 6. Install Dependencies

```bash
npm install
```

### 7. Start Frontend Development Server

```bash
npm run dev
```

---

## How to Use

1. Open the web application in your browser.
2. Upload a Chest X-ray image.
3. Click on the predict button.
4. The application returns the predicted result (Normal or Pneumonia).

---

## Model Information

The model used in this project is a deep learning CNN model trained to classify Chest X-ray images into:

* Normal
* Pneumonia


## Future Improvements

* Improve model accuracy using transfer learning
* Add confidence score for predictions
* Add support for multi-class disease classification
* Deploy on cloud platforms (Render, AWS, Azure, etc.)

---

## Author

Name:- Mandeep Kumar
GitHub: [https://github.com/mandeep6207](https://github.com/mandeep6207)
