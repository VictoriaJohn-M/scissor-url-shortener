# ✂️ Scissor - URL Shortener

A modern, full-featured URL shortener built as a capstone project for AltSchool Frontend Engineering.

## 👀 Overview

Scissor allows users to create shortened URLs, generate QR codes, track click analytics, and manage links through a simple dashboard interface.

## ✨ Features Implemented

- **URL Shortening** with nanoid slugs
- **Custom Slugs** with validation & reserved words protection
- **QR Code Generation** + color customization + download
- **Real Redirects** with click tracking (`/slug` routes)
- **Dashboard** - View, search, copy, delete links
- **Analytics Dashboard** with Recharts (line + pie charts)
- **Authentication** (simulated with localStorage + protected routes)
- **Responsive UI** with Tailwind CSS
- **404 Page** & clean routing

## 🚀 Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **QR Codes**: qrcode.react
- **Charts**: Recharts
- **State**: localStorage (for demo)

## 🧷 Project Structure

src/
├── components/
├── pages/
├── routes/
├── services/
└── assets/

## Author

Victoria John


## 🖥️ Live Demo
on Vercel

## Setup

```bash
npm install
npm run dev

```build
npm run build

