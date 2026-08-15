# Mehfil by Kanwar 🍽️

> A premium restaurant website concept for **Mehfil by Kanwar**, an upscale North Indian dining experience in Hazratganj, Lucknow.

A modern, immersive restaurant website designed with a strong focus on **visual storytelling, 3D interactions, mobile responsiveness, accessibility, and table reservations**.

The project uses a **React + Vite frontend** with a lightweight **FastAPI backend** for restaurant content and reservation-related API functionality.

---

## ✨ Highlights

* Premium restaurant-focused UI/UX
* Immersive 3D visual experience
* Interactive tasting-menu presentation
* Responsive design for desktop, tablet, and mobile
* Table reservation flow
* Floating WhatsApp contact button
* Click-to-call functionality
* Google Maps integration
* Restaurant reviews section
* Restaurant structured data / Schema.org markup
* Lazy-loaded images
* Keyboard-accessible navigation
* Skip-to-content accessibility support
* `prefers-reduced-motion` support
* Mobile sticky action bar
* Graceful image fallbacks
* Frontend fallback data when the backend is unavailable

---

## 🖥️ Pages

The website is organized around four primary experiences:

| Page               | Purpose                                                                                 |
| ------------------ | --------------------------------------------------------------------------------------- |
| **Home**           | Restaurant introduction, hero experience, chef story, signature dishes and tasting menu |
| **Menu**           | Complete restaurant menu and signature dishes                                           |
| **Private Dining** | Private dining rooms and experience                                                     |
| **Reserve**        | Table reservation and contact flow                                                      |

---

## 🛠️ Tech Stack

### Frontend

* React
* Vite
* JavaScript
* CSS
* Responsive Web Design
* CSS 3D Transforms
* Intersection Observer / scroll-based interactions

### Backend

* Python
* FastAPI
* Uvicorn

### Development & Deployment

* Git
* GitHub
* Vite production build
* Cloudflare-compatible deployment

---

## 🏗️ Project Structure

```text
mehfil-by-kanwar/
│
├── backend/
│   ├── app/
│   │   ├── content.py
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   │   ├── hero-poster.webp
│   │   ├── chef-kanwar.webp
│   │   ├── baithak-room.webp
│   │   ├── durbar-room.webp
│   │   └── dish-images/
│   │
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   │   └── site.js
│   │   └── styles/
│   │       └── global.css
│   │
│   ├── package.json
│   └── vite.config.js
│
├── tools/
│   └── make_placeholders.py
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

* Node.js
* npm
* Python 3.9+
* Git

---

### 1. Clone the repository

```bash
git clone https://github.com/Anshika113/mehfil-by-kanwar.git

cd mehfil-by-kanwar
```

---

### 2. Run the frontend

```bash
cd frontend

npm install

npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

The frontend can run independently using its local fallback data.

---

### 3. Run the FastAPI backend

Open another terminal:

```bash
cd backend

python -m venv .venv
```

#### Windows

```bash
.venv\Scripts\activate
```

#### macOS / Linux

```bash
source .venv/bin/activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the API:

```bash
uvicorn app.main:app --reload --port 8000
```

FastAPI documentation:

```text
http://localhost:8000/docs
```

---

## 🔌 Frontend + Backend Communication

The Vite development server proxies API requests from:

```text
/api/*
```

to:

```text
http://127.0.0.1:8000
```

This keeps the frontend independent from a hardcoded backend URL during development.

If the backend is unavailable, the frontend automatically falls back to:

```text
frontend/src/data/site.js
```

This makes the website easier to demonstrate without requiring the API to be running.

---

## 🎨 3D Experience

The website uses CSS-based 3D effects to create a premium restaurant atmosphere without relying on a heavy 3D engine.

### Hero

The hero section uses multiple visual layers arranged on separate Z planes:

```text
Room
  ↓
Candle / Atmospheric Layer
  ↓
Vignette
```

The layers sit inside a perspective container to create depth.

### Interactive Tasting Menu

The tasting menu is presented as a scroll-driven 3D experience.

The interaction:

```text
Scroll
  ↓
Calculate progress
  ↓
Determine active course
  ↓
Move card through Z-space
  ↓
Hold at viewing position
  ↓
Move card away
```

Progress indicators help users understand their position within the tasting experience.

### Tilt3D

Interactive tilt effects are applied to:

* Chef portrait
* Signature dishes
* Private dining rooms

Inner elements use Z-axis lifting to create a stronger depth effect.

The interaction is disabled for:

* Touch devices
* Users who prefer reduced motion

---

## 📱 Responsive Design

The website is designed for:

* Desktop
* Laptop
* Tablet
* Mobile

Special attention has been given to mobile viewport behavior.

Instead of relying only on traditional `100vh`, the project uses modern viewport units such as:

```css
100svh
100dvh
```

This helps avoid the common mobile browser URL-bar viewport problem.

---

## ♿ Accessibility

Accessibility considerations include:

* Keyboard-visible focus states
* Skip navigation link
* Semantic content
* Reduced-motion support
* Accessible navigation
* Mobile-friendly controls

Users with:

```text
prefers-reduced-motion: reduce
```

will receive a simplified experience with motion effects disabled.

---

## 🖼️ Images

The project currently includes generated placeholder restaurant imagery so that the demo remains visually complete.

The placeholders can be replaced with the client's actual photography without changing the component structure.

### Main image assets

| Asset               | Ratio | Usage                   |
| ------------------- | ----: | ----------------------- |
| `hero-poster.webp`  |  16:9 | Hero background         |
| `chef-kanwar.webp`  |   4:5 | Chef section            |
| `baithak-room.webp` | 16:10 | Private dining          |
| `durbar-room.webp`  | 16:10 | Private dining          |
| Dish images         |   3:4 | Menu & signature dishes |

### Replacing images

Keep the existing filenames and replace the files inside:

```text
frontend/public/
```

No component changes should be required.

---

## 🔄 Regenerating Placeholder Images

If the dish list changes, placeholder images can be regenerated with:

```bash
python tools/make_placeholders.py
```

---

## ⚙️ Customizing for a Real Restaurant

The project is structured so the website can be adapted for another restaurant with minimal code changes.

The primary content sources are:

```text
backend/app/content.py
frontend/src/data/site.js
```

Keep both files synchronized.

### Restaurant information

Update:

* Restaurant name
* Address
* Phone number
* WhatsApp number
* Opening hours
* Google Maps location
* Website information
* Menu
* Signature dishes
* Tasting menu

### Images

Replace the existing files inside:

```text
frontend/public/
```

while keeping the same filenames.

### Tasting Menu

The tasting experience is configured through:

```text
TASTING_MENU
```

A 5–9 course menu works well for the interaction.

---

## 📞 Customer Conversion Features

The website is designed not only as a visual showcase but also as a restaurant conversion experience.

It includes:

* **WhatsApp CTA**
* **Click-to-call**
* **Table reservation**
* **Google Maps**
* **Get Directions**
* **Restaurant reviews**
* **Opening hours**
* **NAP information**
* **Restaurant structured data**

The primary goal is simple:

> **Turn a website visitor into a restaurant guest.**

---

## 🧩 Current Architecture

```text
                ┌─────────────────────┐
                │     React + Vite    │
                │      Frontend       │
                └──────────┬──────────┘
                           │
                    /api/* requests
                           │
                           ▼
                ┌─────────────────────┐
                │       FastAPI       │
                │       Backend       │
                └──────────┬──────────┘
                           │
                           ▼
                ┌─────────────────────┐
                │  Restaurant Content │
                │    content.py       │
                └─────────────────────┘
```

There is currently **no database**.

Reservation/form submissions are held in memory and are lost when the backend restarts. This is intentional for the demonstration/pitch version.

For production usage, a persistent database and proper reservation management system should be added.

---

## 🔐 Production Considerations

Before using this project for a real restaurant, consider adding:

* PostgreSQL / Supabase database
* Persistent reservation storage
* Email/SMS/WhatsApp reservation notifications
* Authentication for restaurant staff
* Admin dashboard
* Server-side validation
* Rate limiting
* Production logging
* Error monitoring
* Real Google reviews integration
* Real restaurant photography
* Optimized WebP/AVIF assets
* Production SEO metadata
* Analytics
* Privacy and consent management

---

## 🚧 Roadmap

* [ ] Replace placeholder images with real restaurant photography
* [ ] Add real hero video
* [ ] Connect live Google reviews
* [ ] Add persistent reservation database
* [ ] Add restaurant admin dashboard
* [ ] Add reservation confirmation notifications
* [ ] Run Lighthouse / PageSpeed optimization
* [ ] Complete real-device WhatsApp testing
* [ ] Add production analytics

---

## 🎯 Project Purpose

**Mehfil by Kanwar** was created as a premium restaurant website concept demonstrating how modern frontend development can combine:

```text
Premium UI/UX
      +
3D Web Interactions
      +
Responsive Design
      +
Accessibility
      +
Conversion-focused CTAs
      +
FastAPI Backend
```

The project is particularly focused on creating a restaurant experience that feels **premium, atmospheric, and interactive**, rather than functioning as a basic static restaurant website.

---

## 👩‍💻 Author

**Anshika Mishra**

GitHub: [@Anshika113](https://github.com/Anshika113)

---

## 📄 License

This project is intended as a portfolio/demo project.

Restaurant branding, photography, menu content, logos, and other client-specific assets should be replaced or licensed appropriately before commercial use.
