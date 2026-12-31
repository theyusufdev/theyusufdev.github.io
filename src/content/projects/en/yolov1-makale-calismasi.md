---
title: "YOLOv1 — From Paper to Code"
summary: "A paper study where I read the YOLOv1 object detection paper and implemented the architecture from scratch in PyTorch."
order: 1
date: 2026-11-01
tags: ["Python", "PyTorch", "Torchvision", "NumPy", "Matplotlib", "Pascal VOC"]
cover: ../yolov1-makale-calismasi.png
coverAlt: "Loss and accuracy charts for the first 10 epochs of YOLOv1 training"
repoUrl: "https://github.com/theyusufdev/YoloV1-Makale-Calismasi"
---

This project was developed to study the YOLOv1 architecture introduced in the paper **You Only Look Once: Unified, Real-Time Object Detection**, published by Joseph Redmon et al. in 2016, and to implement it from scratch using PyTorch.

The main goal of the project is to learn how object detection works hands-on — the model architecture, data processing, target encoding, loss function and prediction processes — instead of only using it through ready-made libraries.

## Model Features

Within the scope of the project, the YOLOv1 architecture was implemented using PyTorch.

![PyTorch model summary: YOLOv1 layers, input/output shapes and parameter counts](../yolov1-makale-calismasi-readme-1.png)

## Model Features and Performance Statistics

The YOLOv1 architecture was implemented from scratch using PyTorch. The statistics obtained from the architectural analysis of the model are given below.

### Architectural Configuration

| Property | Value |
|---|---:|
| Model | YOLOv1 |
| Architecture | CNN – One-Stage Object Detector |
| Input size | 448 × 448 × 3 |
| Grid size (S) | 7 × 7 |
| Number of bounding boxes (B) | 2 |
| Number of classes (C) | 20 |
| Output size | 7 × 7 × 30 |
| Convolution layers | 24 |
| Fully Connected layers | 2 |
| Activation function | Leaky ReLU |
| Dropout | 0.5 |
| Total parameters | 271,703,550 |
| Dataset | Pascal VOC 2007 |
| Optimisation algorithm | SGD |
| Initial learning rate | 0.01 |
| Momentum | 0.9 |
| Weight Decay | 0.0005 |
| Training performed | 10 Epochs |
| Estimated total model size | 1137.03 MB |

### Training Hardware and Constraints

Since the model has more than 271 million trainable parameters, the training process has high computational and memory requirements.

Due to the hardware resources of my personal computer, the full training process could not be completed. Instead, the training results of the model over its first 10 epochs were obtained and shared.

This work aims at the theoretical study of the YOLOv1 architecture and its implementation from scratch with PyTorch, rather than providing a fully trained object detection model.

### Model Output

The model produces an output of size 7 × 7 × 30 for each image.

This output consists of three main components:

- 20 class probabilities
- 2 bounding box predictions
- 5 values for each bounding box: x, y, width, height and confidence score

Thus each grid cell produces a total of 30 values.

## Project Scope

This work covers the core components of the YOLOv1 architecture:

- **Model Architecture:** Implementing the YOLOv1 network structure with PyTorch.
- **Dataset:** Using the Pascal VOC 2007 dataset.
- **Data Preprocessing:** Preparing the images and labels for the model.
- **Target Encoding:** Representing object coordinates over grid cells.
- **Loss Function:** Implementing the Sum-Squared Error (SSE) based loss function defined in the YOLOv1 paper.
- **Training Process:** Training the model and tracking the loss values.
- **Prediction and Visualisation:** Processing the model outputs and displaying the detection results.

## Technologies Used

- Python
- PyTorch
- Torchvision
- NumPy
- Matplotlib
- Pascal VOC 2007

## YOLOv1 Architecture

![How YOLOv1 works: 7×7 grid, bounding boxes and confidence scores, class probability map and final detections](../yolov1-makale-calismasi-readme-2.png)

YOLOv1 treats object detection as a single-stage problem. By processing the image through a single neural network, it predicts the classes of objects and their bounding box coordinates at the same time.

The base configuration used in this project:

| Parameter | Value |
|---|---:|
| Grid size (S) | 7 |
| Bounding boxes per cell (B) | 2 |
| Number of classes (C) | 20 |
| Output size | 7 × 7 × 30 |

## Purpose of the Project

This project is a personal paper review and implementation study aimed at understanding the fundamental object detection approaches in deep learning and computer vision, both theoretically and practically.

During development, the priority was to understand the mathematical and algorithmic logic behind the architecture and to implement the components without resorting to ready-made solutions.

## Training Process and Hardware Constraints

![Training and test loss and accuracy charts and results table for the first 10 epochs](../yolov1-makale-calismasi-readme-3.png)

Training the YOLOv1 architecture requires high computational power and a long training time because of the model's parameter count and the size of the Pascal VOC dataset.

Since performing the full training of the model on my personal computer would take a very long time with the available hardware resources, the full training process was not completed.

Nevertheless, to verify how the implementation works and the training process, the **training results of the model over its first 10 epochs** were obtained and shared.

For this reason, the project should be considered not as a fully trained YOLOv1 model, but as a study of implementing the architecture from scratch and experimentally examining the training process.

## Reference

Redmon, J., Divvala, S., Girshick, R., & Farhadi, A. (2016).

**You Only Look Once: Unified, Real-Time Object Detection.**

IEEE Conference on Computer Vision and Pattern Recognition (CVPR).

https://github.com/tanjeffreyz/yolo-v1

[Link to the paper](https://arxiv.org/abs/1506.02640)

---

*Note: This work is for educational and research purposes. It is being developed based on the original paper of the YOLOv1 architecture.*

---

*This page was taken from the project's [GitHub README](https://github.com/theyusufdev/YoloV1-Makale-Calismasi#readme) file.*
