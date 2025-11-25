
# 🏆 Add Bounty Wizard — React + Vite + TailwindCSS

A clean and fully functional **3‑step Bounty Creation Wizard** built using **React (Vite)**, **TailwindCSS**, and a global **Wizard Context** for state management.  
The wizard helps users create a bounty with proper validation, navigation control, and a modern UI.

---

## 📌 Project Overview

This application provides a guided, step‑by‑step flow for creating a bounty:

### **Step 1 — Basic Details**
- Title, description  
- Bounty type  
- Dominant impact core  
- Digital/Physical mode  
- Location (only if physical)

### **Step 2 — Rewards & Timeline**
- Currency  
- Reward amount  
- Number of winners  
- Expiration date  
- Estimated completion (days/hours/minutes)  
- Optional Impact Certificate + description

### **Step 3 — Backer Details**
- Enable/disable backers  
- Capture backer inputs when enabled

### Wizard Features
- Sidebar shows **current step**, ✔️ **completed steps**, and 🔒 **locked steps**  
- Validations prevent navigating ahead without filling mandatory fields  
- “Create Bounty” generates a final **JSON payload**  
- Includes Confirmation screen and Result Page

---

## 🛠 Technology Stack

| Category | Tools |
|---------|--------|
| **Frontend Framework** | React (Vite) |
| **Styling** | TailwindCSS |
| **Icons** | lucide-react |
| **State Management** | React Context + Reducer |
| **Build Tool** | Vite |
| **Deployment-ready** | Works with Vercel, Netlify |

---

## 📁 Folder Structure Explained

```
src/
│
├── components/
│   ├── Navigation/
│   │     └── StepNavigation.jsx
│   │
│   ├── Sidebar/
│   │     └── Sidebar.jsx
│   │
│   └── Steps/
│         ├── Step1Basic/
│         │     └── Step1Basic.jsx
│         ├── Step2Rewards/
│         │     └── Step2Rewards.jsx
│         └── Step3Backer/
│               └── Step3Backer.jsx
│
├── ui/
│   ├── Input.jsx
│   ├── Button.jsx
│   ├── Dropdown.jsx
│   └── Toggle.jsx
│
├── context/
│     ├── initialState.js
│     └── WizardContext.jsx
│
├── pages/
│     ├── ConfirmScreen.jsx
│     └── ResultPage.jsx
│
├── utils/
│     └── validation.js
│
├── App.jsx
├── main.jsx
└── index.css

```

### 📘 Explanation of Key Folders

#### **components/**
Contains reusable UI sections of the wizard:

- **Sidebar/** → Controls navigation state and icons  
- **Navigation/** → Buttons for Back/Next/Create  
- **Steps/** → Each step's form UI

#### **context/**
- `WizardContext.jsx` → Global store for managing wizard data  
- `initialState.js` → All default form values  

#### **pages/**
- **ConfirmScreen** → Appears before final submission  
- **ResultPage** → Shows final JSON payload

#### **utils/**
- Form validation for each step, returning error objects

---

## ▶️ Setup & Run Instructions

### **1. Install Dependencies**
```bash
npm install
```

### **2. Run the Development Server**
```bash
npm run dev
```

Open the URL shown in the terminal (usually):
```
http://localhost:5173/
```

---

## 🚀 Build & Deployment

### **Build for Production**
```bash
npm run build
```

### **Preview Production Build**
```bash
npm run preview
```

### ✔ Deploy on Vercel
1. Push code to GitHub  
2. Go to Vercel → "New Project"  
3. Select the repo  
4. Framework: **Vite**  
5. Deploy 🎉  

### ✔ Deploy on Netlify
```bash
netlify deploy --prod
```

Live deployed Link - https://bountycreationproject.netlify.app/

---

## 📦 Final Output

The application generates a payload like:

```json
{
  "title": "...",
  "description": "...",
  "type": "Design",
  "dominant_core": "Social",
  "mode": "digital",
  "reward": {
    "currency": "USD",
    "amount": 100,
    "winners": 3
  },
  "timeline": {
    "expiration_date": "2025-01-20",
    "estimated_completion": {
      "days": 5,
      "hours": 3,
      "minutes": 20
    }
  },
  "hasImpactCertificate": true,
  "impactBriefMessage": "...",
  "has_backer": true,
  "backer": "..."
}
```

---

## 🎉 Conclusion

This project provides a full-featured, modern, and extensible wizard system designed with clean React architecture and intuitive UI/UX.  



