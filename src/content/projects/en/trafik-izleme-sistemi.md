---
title: "OpenCV Traffic Monitoring & Vehicle Counting"
summary: "Real-time vehicle detection and bi-directional counting with classical computer vision and an MVP architecture — no deep learning or GPU."
order: 2
date: 2026-10-04
tags: ["Python", "OpenCV", "NumPy", "MOG2", "MVP Architecture"]
cover: ../trafik-izleme-sistemi.png
coverAlt: "Traffic monitoring dashboard: detected vehicles boxed with IDs, counting line and foreground mask"
repoUrl: "https://github.com/theyusufdev/opencv-traffic-monitoring-system"
---

A classical Computer Vision project developed using the **Model-View-Presenter (MVP)** design pattern, with the aim of building a strong baseline before deep learning models. It performs real-time vehicle detection, automatic ROI calibration and line-based vehicle counting.

---

## 📌 About the Project

This project shows how to build a complex real-time video processing system using only classical computer vision techniques and mathematical filters, without external AI models or a GPU dependency.

It includes custom calibration and filtering architectures to solve real-world problems such as lighting changes, vehicle shadows, wind noise and interference from outside areas.

---

## 🏗️️ System Architecture, Algorithms and Technical Methods

This project is an end-to-end computer vision system designed to perform high-performance object detection, autonomous area isolation and real-time bi-directional vehicle counting, without requiring an external deep learning model or a GPU dependency.

```mermaid
flowchart LR
    A[Video Frame] --> B[Preprocessor: Gaussian Blur & MOG2]
    B --> C{config.AUTO_ROI_ENABLED?}
    C -- True --> D[AutoROIGenerator: Accumulate Motion & Build Heatmap]
    D --> E{Is Calibrated?}
    E -- No --> F[Update Accumulator & Return Uncalibrated Mask]
    E -- Yes --> G[Finalize Calibration: Normalize, Threshold, Hull & fillPoly]
    C -- False --> H[Create Manual ROI via ROI_HANDLE_VALUES & fillPoly]
    G --> I[RoiManager: Lock Mask & Apply via bitwise_and]
    H --> I
    I --> J[VehicleDetector: findContours & Morphology]
    J --> K[Contour Area Filter & BoundingRect Extraction]
    K --> L[TrafficCounter: Calculate Centers Cx, Cy]
    L --> M[Nearest Neighbor Matching: Euclidean Distance]
    M --> N{Line Crossing Check: Bi-directional Sign Change}
    N -- Crossed --> O[Increment vehicle_count & Mark is_counted = True]
    N -- Not Crossed --> P[Update tracked_objects Memory & missed_frames]
    O --> P
    P --> Q[UI Dashboard: Draw Bounding Boxes, IDs & Stats Panel]

```

---

## 1. Architectural Design & Layers

To ensure maintainability and scalability in software engineering, the project is layered according to the principles of **Modular Architecture** and **Separation of Concerns**. Instead of piling the codebase into a single file, it is split into functional sub-modules:

* **Presentation and Interface Layer (`main.py`):**
  * The main management loop (orchestrator) where the video stream is read and data between modules is coordinated.
  * Handles side-by-side stream merging on the OpenCV window (`np.hstack`), object boxing, ID labelling and drawing the modern bottom info panel (Dashboard/HUD).

* **Business Logic and Tracking Layer (`tracking/`):**
  * **`RoiManager.py`:** The component that manages the calibration process or instantly locks the manual ROI mask.
  * **`VehicleDetector.py`:** The component that performs contour analysis on the cleaned foreground mask, filters out noise and turns vehicles into bounding boxes.
  * **`TrafficCounter.py`:** The engine that tracks vehicle centre points, matches objects between frames by Euclidean distance (Nearest Neighbor) and performs direction-independent bi-directional line-crossing counting.

* **Core Image Processing Layer (`core/`):**
  * **`Preprocessor.py`:** The image processing pipeline that coordinates the grayscale, Gaussian Blur and MOG2 background subtraction steps.
  * **`AutoROIGenerator.py`:** The component that logarithmically accumulates moving pixels over the first N frames and extracts the road region autonomously using a heatmap and the Convex Hull method.

* **Configuration Layer (`config.py`):**
  * The configuration file from which all hyperparameters (MOG2 sensitivity, kernel sizes, calibration frame limit, threshold values) are managed centrally.

---

## 2. Algorithms Used and Technical Inventory Table

| Processing Step | Algorithm / Method Used | Technical Purpose & How It Solves the Problem |
| :--- | :--- | :--- |
| **Image Smoothing** | **Gaussian Blur** | Suppresses high-frequency pixel noise (camera sync drifts, fine details), increasing the stability of the background subtraction algorithm. |
| **Background Subtraction** | **MOG2** *(Mixture of Gaussians)* | Models each pixel with adaptive Gaussian distributions. Adapts to outdoor lighting changes and dynamically extracts moving foreground objects. |
| **Autonomous Road Isolation** | **Logarithmic Heatmap & Convex Hull** | Builds a heatmap by logarithmically accumulating moving-pixel densities. Joins the outermost boundaries with a Convex Hull to produce an autonomous road mask. |
| **ROI Locking** | **Logical AND Operation** *(cv2.bitwise_and)* | Uses the locked autonomous ROI mask to blind movements in trees, buildings and irrelevant areas outside the road. Prevents false positives. |
| **Noise Cleaning** | **Morphological Opening / Closing** *(Erosion & Dilation)* | Removes pixel artefacts in the MOG2 output with erosion, and joins gaps and breaks in vehicle bodies with dilation. |
| **Object Detection** | **Contour Filtering & Bounding Box** | Captures continuous pixel clusters in the binary image. Filters out leaves, birds or noise with min/max area thresholds; turns vehicles into x, y, w, h boxes. |
| **Frame-to-Frame Matching** | **Euclidean Distance & Nearest Neighbor** | Tracks vehicle IDs continuously across frames by computing the distance between vehicle centres in the current frame and those in the previous frame. |
| **Bi-directional Counting** | **Direction-Independent Line-Crossing Math** | Verifies the vector crossing direction of vehicle centres over the virtual Y_line boundary, counting vehicles in both the incoming and outgoing directions without duplicates. |

---
## 📂 Project Directory Structure

```text
opencv-traffic-monitoring-system/
│
├── core/                   # Core Image Processing & Masking
│   ├── Preprocessor.py     # Gaussian Blur & MOG2 Pipeline
│   └── AutoROIGenerator.py # Heatmap & Convex Hull Calibrator
│
├── tracking/               # Tracking & Business Logic Modules
│   ├── RoiManager.py       # ROI Lock and Mask Management
│   ├── VehicleDetector.py  # Contour Analysis & Bounding Box Detection
│   └── TrafficCounter.py   # Euclidean Tracking & Bi-directional Counting Engine
│
├── config.py               # Hyperparameters and System Thresholds
└── main.py                 # Presenter & UI Dashboard Management
```

---

*This page was taken from the project's [GitHub README](https://github.com/theyusufdev/opencv-traffic-monitoring-system#readme) file.*
