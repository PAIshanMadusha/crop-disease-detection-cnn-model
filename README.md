<p align="center">
  <img src="https://github.com/user-attachments/assets/974f6ab4-7b29-42f9-ad66-bdac3ae92ef9" width="75" alt="Crop Recommendation System Icon"/>
</p>

<h1 align="center">🌿 CROP DISEASE DETECTION SYSTEM</h1>
<h4 align="center">MODEL BUILT USING PYTHON, TENSORFLOW, JUPYTER NOTEBOOK, FLASK, AND JAVASCRIPT</h4>

<p align="center">
  <img src="https://github.com/user-attachments/assets/daa8e441-f20d-40ad-a3d3-e8248ca5bd3e" height="38"/>&nbsp;&nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/d5c07e1b-c814-4be3-9e16-d389c6516796" height="43"/>&nbsp;&nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/0ccb0c4d-bdfc-4fe2-be8a-139695b79f08" height="43"/>&nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/116de819-50a4-41f7-8a2d-65d8aecc0042" height="33"/>&nbsp;&nbsp;&nbsp;
  <img src="https://github.com/user-attachments/assets/6bfaa1c7-d0cb-4d14-bbcf-ddef317693c9" height="43"/>
</p>

<h4 align="center">DEPLOYED ON RENDER VIA GITHUB</h4>

<p align="center">
  <img src="https://github.com/user-attachments/assets/fe117f9a-8bd3-4161-8af3-9b4104c1f74d" height="23"/>
</p>

---

A deep learning-powered web application for identifying crop diseases from leaf images using Convolutional Neural Networks (CNN). This system can detect 38 different crop diseases across multiple crop species with high accuracy.

#### ☁️ Live Application: [https://crop-disease-detection-cnn-model.onrender.com](https://crop-disease-detection-cnn-model.onrender.com)

> ⚠️ **Important:** Prediction failures may occur in the live deployment due to Render free-tier limitations.
  
> ✅ To ensure reliable performance, please run the application locally by following the setup instructions.

---

## 🎯 Overview

This application leverages a custom-trained Convolutional Neural Network to identify crop diseases from uploaded leaf images. The system provides real-time predictions with confidence scores, helping farmers and agricultural professionals make informed decisions about crop health management.

### Key Highlights

- **38 Disease Categories**: Covers multiple crops including Apple, Corn, Grape, Tomato, Potato, and more
- **99.45% Validation Accuracy**: State-of-the-art performance on test dataset
- **Real-time Predictions**: Instant disease identification through web interface
- **User-friendly Interface**: Drag-and-drop image upload with intuitive results display
- **Confidence Threshold**: Smart filtering to ensure reliable predictions

---

## 🏗️ Model Architecture

The system uses a custom Convolutional Neural Network (CNN) architecture with the following structure:

```
Input Layer: 128 × 128 × 3 RGB Images

Block 1: Feature Extraction (32 Filters)
├── Conv2D (3×3, ReLU) + Batch Normalization
├── Conv2D (3×3, ReLU) + Batch Normalization
├── MaxPooling (2×2)
└── Dropout (0.2)

Block 2: Texture Learning (64 Filters)
├── Conv2D (3×3, ReLU) + Batch Normalization
├── Conv2D (3×3, ReLU) + Batch Normalization
├── MaxPooling (2×2)
└── Dropout (0.3)

Block 3: Shape Recognition (128 Filters)
├── Conv2D (3×3, ReLU) + Batch Normalization
├── Conv2D (3×3, ReLU) + Batch Normalization
├── MaxPooling (2×2)
└── Dropout (0.4)

Block 4: Complex Pattern Learning (256 Filters)
├── Conv2D (3×3, ReLU) + Batch Normalization
├── Conv2D (3×3, ReLU) + Batch Normalization
├── MaxPooling (2×2)
└── Dropout (0.4)

Classification Head
├── GlobalAveragePooling2D
├── Dense (512, ReLU) + Batch Normalization + Dropout (0.5)
├── Dense (256, ReLU) + Dropout (0.5)
└── Dense (38, Softmax)
```

---

## 🔥 Training Performance
A summary of the CNN model’s overall training and validation performance

### 📈 Model Learning Progress

| This visualization compares training and validation accuracy and loss across epochs, clearly illustrating stable learning behavior, strong convergence, and excellent generalization with minimal overfitting. |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <p align="center"><img src="https://github.com/user-attachments/assets/f568efdb-0012-4212-a234-01c07a80e8f2" width="900" alt="training_history"></p>                                                           |

### 📊 Performance Metrics

| Metric       | Training   | Validation | Description                                                            |
| ------------ | ---------- | ---------- | ---------------------------------------------------------------------- |
| **Accuracy** | **99.82%** | **99.45%** | Measures how accurately the model predicts disease classes             |
| **Loss**     | **0.0048** | **0.0172** | Indicates prediction error, lower values represent better performance  |

---

## ✨ Features

- **Drag-and-Drop Upload**: Easy image upload interface with preview
- **Multi-class Prediction**: Top 5 disease predictions with confidence scores
- **Visual Confidence Display**: Interactive progress bars showing prediction confidence
- **Fast Processing**: Optimized model inference for quick results
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smart Validation**: Confidence threshold filtering (50%) to avoid false positives
- **Secure**: File size limits and type validation for security







