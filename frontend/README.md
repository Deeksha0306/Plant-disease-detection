# KrishiAI: An AI-powered Plant Disease Prediction System

## 📌 Project Overview

KrishiAI is an automated plant disease detection system built using deep learning and image processing to help farmers identify crop diseases early and accurately. The application allows users to upload a simple leaf photograph and instantly receive disease predictions and severity classifications. To provide actionable guidance, the system integrates a locally hosted Large Language Model (LLM) to generate customized treatment and prevention recommendations without relying on external or paid APIs.

## ✨ Key Features

- **Deep Learning Detection:** Identifies 15 different disease and healthy categories across pepper (bell), potato, and tomato plants.
- **High Accuracy:** Utilizes a custom-trained EfficientNetB0 model that achieved ~93% validation accuracy.
- **AI Treatment Recommendations:** Generates immediate, practical treatment and prevention steps using a local Llama 3.2 (3B) model via the Ollama framework.
- **Role-Based Authentication:** Secure user registration and login system with tailored access roles for Farmers and Agricultural Experts.
- **Intuitive Web Interface:** A drag-and-drop web application that works flawlessly in standard browsers.

## 🛠️ Technology Stack

- **Frontend:** React, Vite, Tailwind CSS, Axios
- **Backend:** Flask (Python) REST API
- **Deep Learning:** TensorFlow / Keras (EfficientNetB0 architecture)
- **LLM Framework:** Ollama running Llama 3.2 (3B)
- **Database:** MySQL (for user authentication)
- **Image Processing:** PIL, NumPy

## 🧠 Model & Dataset Details

- **Dataset:** Trained on a subset of the benchmark PlantVillage dataset containing indoor-captured leaf images.
- **Architecture:** EfficientNetB0, selected for its optimal balance of high accuracy and computational efficiency.
- **Training Strategy:** Developed using a three-phase transfer learning approach (head-only training, partial fine-tuning of the last 30 layers, and full-model fine-tuning) with weights pre-trained on ImageNet.
- **Data Augmentation:** Implemented random flipping, rotation, zooming, and shifting to improve the model's ability to generalize to new images.

## 🚀 Local Setup & Execution

> **Note:** Because this relies on local LLMs and databases, specific background processes must be running.

1. **Start the Local LLM (Ollama):**
   - The Ollama server must be running as a background process on your machine.
   - Start the server:
     ```
     ollama serve
     ```
   - Pull the required model:
     ```
     ollama pull llama3.2
     ```

2. **Launch the Backend (Flask):**
   - Ensure MySQL is configured and running.
   - Start the Flask server, which will host the REST API, handle authentication, and run the EfficientNetB0 inference.

3. **Launch the Frontend (React + Vite):**
   - Start the frontend server, which will be accessible on `localhost`.

## 🔮 Future Enhancements

- **Field-Image Training:** Expanding the dataset to include real-world field images to bridge the domain gap between controlled lab photos and varying outdoor lighting.
- **Mobile Deployment:** Utilizing model quantization to deploy the lightweight EfficientNetB0 model directly on mobile devices for offline use in low-connectivity rural areas.
- **Multi-Label Classification:** Upgrading the model to identify multiple concurrent infections on a single plant.
- **Explainable AI (XAI):** Integrating tools like Grad-CAM to highlight the specific lesion regions on the leaf that the model used to make its prediction.