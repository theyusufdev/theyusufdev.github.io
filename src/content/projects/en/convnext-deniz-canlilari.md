---
title: "Marine Creature Classification with ConvNeXt"
summary: "Transfer learning with ConvNeXt-Large: 90.32% test accuracy on 23 marine creature classes in just 10 epochs."
date: 2026-10-19
tags: ["Python", "PyTorch", "Torchvision", "ConvNeXt", "Transfer Learning", "Jupyter"]
cover: ../convnext-deniz-canlilari.svg
coverAlt: "Illustration of a school of fish underwater; ConvNeXt, 23 classes, 90.32 percent test accuracy"
repoUrl: "https://github.com/theyusufdev/ConvNeXt"
---

*Deep Learning Marine Creature Image Classification with ConvNeXt-Large*

---

This project is an end-to-end **Transfer Learning** deep learning study that classifies 23 different marine creature classes with high accuracy using **ConvNeXt-Large**, a modern convolutional neural network architecture.

---

## 📌 Table of Contents
- [Project Overview](#-project-overview)
- [Key Features](#-key-features)
- [Dataset](#-dataset)
- [Model Architecture](#-model-architecture)
- [Training and Performance Results](#-training-and-performance-results)
- [Installation and Requirements](#-installation-and-requirements)
- [Usage Guide](#-usage-guide)
- [Project Directory Structure](#-project-directory-structure)
- [License](#-license)

---

## 🔍 Project Overview

Developed with inspiration from the design philosophies of traditional CNNs and modern Vision Transformer (ViT) architectures, **ConvNeXt** delivers transformer-level accuracy and scalability with pure convolutional blocks.

In this project, the `ConvNeXt_Large` model pre-trained on ImageNet was used as the base; the backbone (feature extractor) was frozen and the classification head was adapted to **23 marine creature classes**. With only 10 epochs of training, **90.32% test accuracy** was reached.

---

## ✨ Key Features

- 🚀 **State-of-the-Art Backbone**: Torchvision `ConvNeXt_Large_Weights.DEFAULT` pre-trained weights.
- ⚡ **Fast and Efficient Training**: Thanks to the frozen layers, only the last layer (~38.4K parameters) of the 197M parameters is trained, optimising GPU/CPU resources.
- 🎯 **High Performance**: **90.32% test accuracy** on the test set after 10 epochs.
- 🛠 **Automatic Preprocessing**: Correct normalisation and resizing (224x224) through integration of the architecture-specific `auto_transforms`.
- 🖼 **Inference Support**: Infrastructure for instant predictions on single test photos.

---

## 🗂 Dataset

The dataset consists of two main parts, `train` and `test`, and contains **23 classes** in total:

| # | Class Name | Description | # | Class Name | Description |
|---|-----------|----------|---|-----------|----------|
| 1 | **Clams** | Oysters / Mussels | 13 | **Puffers** | Pufferfish |
| 2 | **Corals** | Corals | 14 | **Sea Rays** | Stingrays |
| 3 | **Crabs** | Crabs | 15 | **Sea Urchins** | Sea Urchins |
| 4 | **Dolphin** | Dolphins | 16 | **Seahorse** | Seahorses |
| 5 | **Eel** | Morays / Eels | 17 | **Seal** | Seals |
| 6 | **Fish** | Various Fish | 18 | **Sharks** | Sharks |
| 7 | **Jelly Fish**| Jellyfish | 19 | **Shrimp** | Shrimp |
| 8 | **Lobster** | Lobsters | 20 | **Squid** | Squid |
| 9 | **Nudibranchs** | Sea Slugs | 21 | **Starfish** | Starfish |
| 10 | **Octopus** | Octopuses | 22 | **Turtle_Tortoise** | Sea Turtles |
| 11 | **Otter** | Otters | 23 | **Whale** | Whales |
| 12 | **Penguin** | Penguins | | | |

---

## 🏗 Model Architecture

In the Transfer Learning approach, the `ConvNeXt-Large` backbone was kept and the classification layer was redefined for `23` outputs:

```text
Input Image (3x224x224)
         │
         ▼
┌───────────────────────────────────────────┐
│     ConvNeXt-Large Feature Extractor      │  ◄── Frozen (requires_grad = False)
│  (CNBlocks, LayerNorm2d, Downsampling...) │      ~196.2 M Parameters
└───────────────────────────────────────────┘
         │
         ▼
┌───────────────────────────────────────────┐
│           AdaptiveAvgPool2d (1x1)         │
└───────────────────────────────────────────┘
         │
         ▼
┌───────────────────────────────────────────┐
│             Custom Classifier             │  ◄── Trainable
│  Linear(in_features=1536, out_features=23)│      38,423 Parameters
└───────────────────────────────────────────┘
         │
         ▼
Probability Distribution for 23 Classes (Softmax / CrossEntropy)
```

![Transfer learning setup: frozen ConvNeXt-Large backbone and trainable classifier](../convnext-deniz-canlilari-mimari.svg)

### Parameter Statistics

| Parameter Type | Count |
|----------------|------|
| **Total Parameters** | `196,265,687` (~196.2M) |
| **Trainable Parameters** | `38,423` (0.02%) |
| **Non-trainable (Frozen) Parameters** | `196,227,264` |

---

## 📊 Training and Performance Results

- **Loss Function:** Cross-Entropy Loss (`nn.CrossEntropyLoss`)
- **Optimisation:** Adam Optimizer (`lr = 0.001`)
- **Batch Size:** 32
- **Epochs:** 10

![Training and test accuracy and loss curves over 10 epochs](../convnext-deniz-canlilari-egitim.svg)

### Per-Epoch Progress Table

| Epoch | Train Loss | Train Acc (%) | Test Loss | Test Acc (%) |
|:-----:|:----------:|:-------------:|:---------:|:------------:|
| **1** | 0.7737 | 81.52% | 0.4309 | 87.29% |
| **2** | 0.4150 | 88.01% | 0.3891 | 88.89% |
| **3** | 0.3514 | 89.84% | 0.3705 | 89.27% |
| **4** | 0.3175 | 90.74% | 0.3571 | 89.95% |
| **5** | 0.2952 | 91.45% | 0.3600 | 89.52% |
| **6** | 0.2698 | 92.37% | 0.3637 | 89.82% |
| **7** | 0.2562 | 92.43% | 0.3580 | 89.98% |
| **8** | 0.2418 | 93.03% | 0.3575 | 89.84% |
| **9** | 0.2298 | 93.05% | 0.3552 | 90.31% |
| **10** | **0.2163** | **93.42%** | **0.3559** | **90.32%** |

> 🎯 **Result:** The model reached a balanced **90.32%** accuracy on the test set without overfitting.

---

## 💻 Installation and Requirements

### 1. Clone the Repository
```bash
git clone https://github.com/theyusufdev/ConvNeXt.git
cd ConvNeXt
```

### 2. Create and Activate a Virtual Environment
```bash
# Windows
python -m venv .venv
.venv\Scripts\activate

# Linux / macOS
python3 -m venv .venv
source .venv/bin/activate
```

### 3. Install the Required Packages
```bash
pip install torch torchvision torchinfo pillow matplotlib
```

*(For CUDA-enabled PyTorch, you can pick the command that suits your system from the [official PyTorch page](https://pytorch.org/get-started/locally/).)*

---

## 🚀 Usage Guide

### Running with Jupyter Notebook
All data loading, model setup, training loop and prediction steps are in the `model.ipynb` file:
```bash
jupyter notebook model.ipynb
```

### Prediction (Inference) with a Sample Image
To classify an image file in the project root directory or an external one:

```python
import torch
import torchvision
from PIL import Image

device = "cuda" if torch.cuda.is_available() else "cpu"

# 1. Load the weights and transforms
weights = torchvision.models.ConvNeXt_Large_Weights.DEFAULT
auto_transforms = weights.transforms()

# 2. Transform the test image
image_path = "dolphin.jpg"
image = Image.open(image_path).convert("RGB")
input_tensor = auto_transforms(image).unsqueeze(0).to(device)

# 3. Produce a prediction
model.eval()
with torch.inference_mode():
    outputs = model(input_tensor)
    predicted_idx = outputs.argmax(dim=1).item()

print(f"Predicted Class: {class_names[predicted_idx]}")
```

---

## 📁 Project Directory Structure

```plaintext
ConvNeXt/
│
├── deniz_canlilari/             # Dataset directory
│   ├── train/                   # 23-class training data
│   └── test/                    # 23-class test/validation data
│
├── model.ipynb                  # Notebook for model training, metrics and visualisation
├── main.py                      # Entry / helper script
├── clams.jpg                    # Sample test image
├── crabs.jpg                    # Sample test image
├── dolphin.jpg                  # Sample test image
└── README.md                    # Project documentation
```

---

## 📄 License

This project is offered as open source under the [MIT License](LICENSE).
You are free to use, improve and share it as you wish.

---

*This page was taken from the project's [GitHub README](https://github.com/theyusufdev/ConvNeXt#readme) file.*
