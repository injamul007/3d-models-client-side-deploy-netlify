# 🏗️ 3D Model Hub — 3D Asset Management Platform

## 📘 Project Name

**3D Model Hub — 3D Model Upload, Manage & Explore Platform**

---

## 🎯 Project Purpose

**3D Model Hub** is a modern, responsive, and feature-rich web application designed to upload, manage, explore, and preview 3D models. Inspired by platforms like **Sketchfab**, **TurboSquid**, and **Blender Market**, it allows users to manage 3D assets with metadata, categories, thumbnails, and secure access.

This project helps students learn full-stack development using the **MERN Stack**, Firebase Authentication, and professional CRUD operations. It's a real-world simulation of how 3D assets are stored, organized, protected, and shared online.

**The main goal** is to create a powerful, beginner-friendly platform where users can upload and browse 3D models with proper authentication and dashboard features.

---

## 🌐 Live URL

🔗 **Live Website:** [https://3d-models-of-arch.netlify.app/](https://3d-models-of-arch.netlify.app/)

---

## 🚀 Key Features

### 🏠 Home Page

* Hero banner showcasing 3D model theme
* "Featured 3D Models" — shows latest 6 uploaded models
* Category-wise browsing
* Search by name/description using regex
* Smooth animations (AOS + Framer Motion)
* Fully responsive (mobile → tablet → desktop)

### 🔐 Authentication (Firebase)

* Email/Password login
* Google Sign-In
* Registration with Name, Email, Photo URL
* Protected routes for model details, add/edit pages
* User state managed with Context API
* Invalid credentials → toast notifications

### 🧩 Model Management (CRUD)

* Add new 3D model (name, category, description, thumbnail)
* Edit existing models
* Delete models (with SweetAlert confirmation)
* View single model details
* Only logged-in users can perform CRUD operations

### 📥 Download System

* Logged-in users can download models
* Download counter increments using `$inc` operator
* Download history stored in "downloads" collection


### 🎨 UI & Design

* Built with **Tailwind CSS**, **DaisyUI**, **Framer Motion**, **AOS**
* Modern, clean, and AI-inspired UI
* Toast & modal feedback using SweetAlert2 and React-Toastify
* Unique 404 page: "This 3D model was abducted by aliens!"
* Light/Dark theme toggle (DaisyUI)

---

## 🧩 Tech Stack Used

| Category           | Technologies                                                      |
| ------------------ | ----------------------------------------------------------------- |
| **Frontend**       | React.js, Tailwind CSS, DaisyUI, AOS, Framer Motion, React Router |
| **Backend**        | Node.js, Express.js, MongoDB                                      |
| **Authentication** | Firebase Auth                                                     |
| **Hosting**        | Netlify (Client), Vercel (Server)                                 |
| **Other Tools**    | Axios, SweetAlert2, React-Toastify                                |

---

## 📦 NPM Packages Used

| Package Name       | Purpose                      |
| ------------------ | ---------------------------- |
| **react**          | UI library                   |
| **react-router**   | Routing & protected routes   |
| **firebase**       | User authentication          |
| **axios**          | API requests                 |
| **tailwindcss**    | UI styling                   |
| **daisyui**        | Component library            |
| **framer-motion**  | Animations                   |
| **aos**            | Scroll animations            |
| **sweetalert2**    | Alerts & confirmation modals |
| **react-toastify** | Toast notifications          |
| **react-icons**    | Icon set                     |
| **swiper**         | Sliders/carousels            |
| **react-spinners** | Loading animation            |

---

## 📦 Dependencies

```json
{
  "@tailwindcss/vite": "^4.1.17",
  "axios": "^1.13.2",
  "firebase": "^12.5.0",
  "framer-motion": "^12.23.24",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-icons": "^5.5.0",
  "react-router": "^7.9.5",
  "react-spinners": "^0.17.0",
  "react-toastify": "^11.0.5",
  "sweetalert2": "^11.26.3",
  "swiper": "^12.0.3",
  "tailwindcss": "^4.1.17"
}
```

---

## 📥 Installation & Setup

To run this project locally:

```bash
# Clone the repository
git clone https://github.com/injamul007/3d-models-client-side-deploy-netlify.git

# Navigate into the project directory
cd your-repo

# Install all required dependencies
npm install

# Start the development server
npm run dev
```

---