// DOM Elements
const uploadArea = document.getElementById("uploadArea");
const fileInput = document.getElementById("fileInput");
const browseBtn = document.getElementById("browseBtn");
const uploadContent = document.getElementById("uploadContent");
const imagePreview = document.getElementById("imagePreview");
const previewImg = document.getElementById("previewImg");
const removeBtn = document.getElementById("removeBtn");
const analyzeBtn = document.getElementById("analyzeBtn");
const loading = document.getElementById("loading");
const results = document.getElementById("results");
const analyzeAnother = document.getElementById("analyzeAnother");

let selectedFile = null;

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  setupEventListeners();
});

function setupEventListeners() {
  // Browse button click
  browseBtn.addEventListener("click", () => fileInput.click());

  // File input change
  fileInput.addEventListener("change", handleFileSelect);

  // Drag and drop
  uploadArea.addEventListener("dragover", handleDragOver);
  uploadArea.addEventListener("dragleave", handleDragLeave);
  uploadArea.addEventListener("drop", handleDrop);

  // Remove button
  removeBtn.addEventListener("click", resetUpload);

  // Analyze button
  analyzeBtn.addEventListener("click", analyzeImage);

  // Analyze another button
  analyzeAnother.addEventListener("click", resetUpload);
}

function handleDragOver(e) {
  e.preventDefault();
  uploadArea.classList.add("dragover");
}

function handleDragLeave(e) {
  e.preventDefault();
  uploadArea.classList.remove("dragover");
}

function handleDrop(e) {
  e.preventDefault();
  uploadArea.classList.remove("dragover");

  const files = e.dataTransfer.files;
  if (files.length > 0) {
    handleFile(files[0]);
  }
}

function handleFileSelect(e) {
  const files = e.target.files;
  if (files.length > 0) {
    handleFile(files[0]);
  }
}

function handleFile(file) {
  // Validate file type
  if (!file.type.match("image.*")) {
    alert("Please upload an image file (JPG, PNG, JPEG)");
    return;
  }

  // Validate file size (16MB max)
  if (file.size > 16 * 1024 * 1024) {
    alert("File size must be less than 16MB");
    return;
  }

  selectedFile = file;
  displayImage(file);
}

function displayImage(file) {
  const reader = new FileReader();

  reader.onload = (e) => {
    previewImg.src = e.target.result;
    uploadContent.style.display = "none";
    imagePreview.style.display = "block";
    analyzeBtn.style.display = "block";
  };

  reader.readAsDataURL(file);
}

function resetUpload() {
  selectedFile = null;
  fileInput.value = "";
  previewImg.src = "";
  uploadContent.style.display = "block";
  imagePreview.style.display = "none";
  analyzeBtn.style.display = "none";
  loading.style.display = "none";
  results.style.display = "none";
  uploadArea.style.display = "flex";
}

async function analyzeImage() {
  if (!selectedFile) {
    alert("Please select an image first");
    return;
  }

  // Show loading
  analyzeBtn.style.display = "none";
  loading.style.display = "block";

  // Create form data
  const formData = new FormData();
  formData.append("file", selectedFile);

  try {
    // Send request to backend
    const response = await fetch("/predict", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error("Prediction failed");
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    // Check for low confidence
    if (!data.success && data.error === "low_confidence") {
      alert(
        "⚠️ " +
          data.message +
          "\n\nConfidence: " +
          data.confidence.toFixed(1) +
          "%\n\n" +
          data.suggestion
      );
      analyzeBtn.style.display = "block";
      return;
    }

    // Display results
    displayResults(data);
  } catch (error) {
    console.error("Error:", error);
    alert("Error analyzing image: " + error.message);
    analyzeBtn.style.display = "block";
  } finally {
    loading.style.display = "none";
  }
}

function displayResults(data) {
  // Hide upload area and show results
  uploadArea.style.display = "none";
  results.style.display = "block";

  // Main result
  document.getElementById("mainDisease").textContent = data.prediction;
  document.getElementById(
    "confidenceText"
  ).textContent = `${data.confidence.toFixed(2)}% Confidence`;

  // Animate confidence bar
  const confidenceFill = document.getElementById("confidenceFill");
  setTimeout(() => {
    confidenceFill.style.width = `${data.confidence}%`;
  }, 100);

  // Top predictions
  const predictionsList = document.getElementById("predictionsList");
  predictionsList.innerHTML = "";

  data.top_predictions.forEach((pred, index) => {
    const item = document.createElement("div");
    item.className = "prediction-item";
    item.style.animationDelay = `${index * 0.1}s`;

    item.innerHTML = `
            <span class="prediction-name">${index + 1}. ${
      pred.class_formatted
    }</span>
            <span class="prediction-confidence">${pred.confidence.toFixed(
              2
            )}%</span>
        `;

    predictionsList.appendChild(item);
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
