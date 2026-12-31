---
title: "DermAI — Dermatological Disease Classifier"
summary: "A PyTorch model that classifies 6 erythemato-squamous diseases from 34 clinical and histopathological features, served via a FastAPI web app."
date: 2026-10-13
tags: ["Python", "PyTorch", "FastAPI", "JavaScript", "HTML & CSS", "Jupyter"]
cover: ../dermai-siniflandirici.png
coverAlt: "DermAI web interface: a form where clinical features are rated on a 0–3 scale"
repoUrl: "https://github.com/theyusufdev/DermatologyDiseaseClassifierWebApp"
---

An end-to-end project that provides automatic diagnosis, using deep learning, of **6 different erythemato-squamous diseases** that are clinically and histopathologically very similar to one another in dermatology. The model was developed with PyTorch and made usable through a FastAPI-based web interface.

---

## 📌 Project Motivation

Erythemato-squamous diseases (psoriasis, seborrheic dermatitis, lichen planus, etc.) are clinically very similar to each other, and making a differential diagnosis can be difficult even for experienced dermatologists. In this project:

- A comprehensive data analysis was carried out on the **UCI Dermatology** dataset,
- Disease classification was modelled using 34 clinical + histopathological features,
- The model was turned into a web application that can make real-time predictions.

> **Note:** This project is for educational and research purposes and is not a substitute for medical diagnosis.

---

## 🧠 Model Architecture

A fully connected neural network was used:

```
Input (34 features)
    │
    ├── Linear(34, 64) → ReLU → Dropout(0.1)
    ├── Linear(64, 64) → ReLU → Dropout(0.1)
    └── Linear(64, 6)  → Softmax → Class Prediction
```

| Parameter | Value |
|-----------|-------|
| Optimizer | Adam |
| Learning Rate | 0.01 |
| Loss Function | CrossEntropyLoss |
| Epochs | 120 |
| Test Split | 30% |
| **Test Accuracy** | **99.07%** |

### Training Process

```
Epoch:   0 | Loss: 1.90371 | Acc: 18.40% | Test Acc: 28.70%
Epoch:  30 | Loss: 0.07082 | Acc: 98.40% | Test Acc: 98.15%
Epoch:  60 | Loss: 0.02262 | Acc: 99.60% | Test Acc: 99.07%
Epoch: 120 | Final Test Accuracy: 99.07%
```

---

## 📊 Dataset

**Source:** [UCI Machine Learning Repository — Dermatology Dataset](https://archive.ics.uci.edu/ml/datasets/dermatology)

- **366 patient** records
- **34 features** (12 clinical + 22 histopathological)
- **6 disease classes**

### Feature Groups

**Clinical Features (12)** — Physical examination findings

| Feature | Description | Scale |
|---------|----------|-------|
| `erythema` | Degree of redness of the skin | 0–3 |
| `scaling` | Scaling / flaking | 0–3 |
| `definite_borders` | Sharpness of the rash borders | 0–3 |
| `itching` | Severity of itching | 0–3 |
| `koebner_phenomenon` | Lesion formation after trauma | 0–3 |
| `polygonal_papules` | Polygon-shaped bumps | 0–3 |
| `follicular_papules` | Bumps around hair follicles | 0–3 |
| `oral_mucosal_involvement` | Involvement of the oral mucosa | 0–3 |
| `knee_and_elbow_involvement` | Knee and elbow involvement | 0–3 |
| `scalp_involvement` | Scalp involvement | 0–3 |
| `family_history` | Family history of the disease | 0/1 |
| `age` | Patient's age | Numeric |

**Histopathological Features (22)** — Biopsy findings

| Feature | Description |
|---------|----------|
| `melanin_incontinence` | Leakage of melanin pigment into the dermis |
| `eosinophils_infiltrate` | Presence of eosinophil cells in the infiltrate |
| `PNL_infiltrate` | Density of neutrophil inflammatory cells |
| `fibrosis_papillary_dermis` | Increase of connective tissue in the papillary dermis |
| `exocytosis` | Migration of inflammatory cells into the epidermis |
| `acanthosis` | Thickening of the epidermis layer |
| `hyperkeratosis` | Thickening of the outer layer |
| `parakeratosis` | Incompletely matured keratinisation |
| `clubbing_rete_ridges` | Clubbing of the epidermal extensions |
| `elongation_rete_ridges` | Deep elongation of the extensions |
| `thinning_suprapapillary_epidermis` | Thinning of the epidermis above the papillae |
| `spongiform_pustule` | Sponge-like pus-filled cavities |
| `munro_microabcess` | Accumulation of subcutaneous micro-abscesses |
| `focal_hypergranulosis` | Thickening of the granular layer |
| `disappearance_granular_layer` | Disappearance of the granular layer |
| `vacuolisation_damage_basal_layer` | Damage in the basal layer |
| `spongiosis` | Intercellular oedema |
| `saw_tooth_appearance_retes` | Saw-tooth appearance |
| `follicular_horn_plug` | Keratin plug in the hair follicle |
| `perifollicular_parakeratosis` | Parakeratosis around the hair follicle |
| `inflammatory_mononuclear_infiltrate` | Mononuclear inflammatory accumulation |
| `band_like_infiltrate` | Band-shaped inflammatory accumulation |

### Target Classes

| Class | Disease | Turkish |
|-------|----------|--------|
| 1 | Psoriasis | Sedef Hastalığı |
| 2 | Seborrheic Dermatitis | Seboreik Dermatit |
| 3 | Lichen Planus | Liken Planus |
| 4 | Pityriasis Rosea | Gül Hastalığı |
| 5 | Chronic Dermatitis | Kronik Dermatit |
| 6 | Pityriasis Rubra Pilaris | — |

---

## 🚀 Installation and Running

### Requirements

- Python 3.10+
- PyTorch 2.0+

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/theyusufdev/DermatologyDiseaseClassifierWebApp.git
cd DermatologyDiseaseClassifierWebApp

# 2. Install the dependencies
pip install -r requirements.txt

# 3. Train the model (first time)
python model.py

# 4. Start the web application
uvicorn main:app --reload

# 5. Open in the browser
# http://127.0.0.1:8000
```

---

## 🗂️ Project Structure

```
DermatologyDiseaseClassifierWebApp/
│
├── notebooks/
│   └── analysis.ipynb          # Data analysis and model development process
│
├── templates/
│   └── index.html              # Web interface (Jinja2 template)
│
├── static/
│   ├── css/
│   │   └── style.css           # Interface design
│   └── js/
│       └── app.js              # Frontend interaction logic
│
├── assets/
│   └── screenshot_hero.png     # README images
│
├── model.py                    # Model definition + training script
├── main.py                     # FastAPI backend
├── model_state_dict.pth        # Trained model weights
├── dermatology_databse_1.csv   # Dataset
├── requirements.txt            # Python dependencies
└── README.md
```

---

## 🛠️ Technologies

| Layer | Technology |
|--------|-----------|
| **Model** | PyTorch |
| **Backend** | FastAPI + Uvicorn |
| **Frontend** | HTML5, CSS3, Vanilla JS |
| **Template Engine** | Jinja2 |

---

## 📈 Development Process

This project was developed through the following steps:

1. **Data Exploration (EDA):** The dataset was examined, missing values (the `?` values in the `age` column) were identified and cleaned. Class distributions and feature correlations were analysed.

2. **Feature Engineering:** The effect of the 34 features on the model was evaluated. Clinical and histopathological features were grouped.

3. **Model Design:** After trying different architectures, a 3-layer (34→64→64→6) fully connected network was chosen. Overfitting was prevented with Dropout (0.1).

4. **Training and Optimisation:** Training ran for 120 epochs using the Adam optimizer with lr=0.01. 99.07% accuracy was achieved on the test set.

5. **Web Application:** The model was turned into a REST API with FastAPI and made available through an interactive web interface.

> For detailed analysis and experiments, see the Jupyter Notebook in the `notebooks/` folder.

---

## ⚠️ Disclaimer

This project is **for educational and research purposes only**. The results produced do not constitute a definitive medical diagnosis. For a real diagnosis, always consult a dermatology specialist.

---

## 📄 License

This project is licensed under the MIT License.

---

*This page was taken from the project's [GitHub README](https://github.com/theyusufdev/DermatologyDiseaseClassifierWebApp#readme) file.*
