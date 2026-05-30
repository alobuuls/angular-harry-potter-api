# 🚀 Angular Harry Potter API

Application developed with Angular 12 that consumes external APIs to display information about Harry Potter characters.

It allows users to browse characters, perform reactive searches, use route guards, HTTP interceptors, and custom pipes while following Angular best practices and modular architecture principles.

## ⚙️ System Requirements

Before running the project, make sure you have installed:

- 📦 Node.js: v14.21.3
- 📦 npm: v6.14.18
- 🅰️ Angular CLI: v12.x

## 🔍 Verify Installed Versions

Run the following commands in your terminal:

```bash
node -v
npm -v
ng version
```

## 🚀 Project Installation

### 1️⃣ Clone the repository

```bash
git clone git@github.com:alobuuls/angular-harry-potter-api.git
cd angular-harry-potter-api
```

### 2️⃣ Install dependencies

```bash
npm install
```

## ▶️ Run the Project

```bash
ng serve
```

Then open your browser at:

```text
http://localhost:4200
```

## 🧠 Project Architecture

The project follows a modular Angular architecture.

### 📦 CoreModule

Contains:

- Main navigation menu
- Shared application functionality

### 📦 CharactersModule

Contains:

- Character listing
- Reactive search functionality
- API integration

### 📦 ProtectedModule

Contains:

- Protected routes
- Route guards for navigation control

### 📦 SharedModule

Contains:

- Custom pipes
- Reusable resources

### 📦 Services

Responsible for:

- Harry Potter API integration
- Unsplash API integration
- Centralized error handling

## ⚙️ Main Features

- 🧙 Harry Potter character listing
- 🔍 Reactive search using RxJS
- 📡 REST API consumption
- ⏳ Loading, Success, and Error states
- 🛡️ Route Guards
- 🚫 Unsaved Changes Guard
- 🔄 HTTP Interceptors
- 🧩 Custom Pipes
- 📋 Reactive Forms
- ⚡ RxJS operators

## 🛠️ Technologies Used

- 🅰️ Angular 12
- ⚡ TypeScript
- 🔄 RxJS
- 🌐 Angular HttpClient
- 📋 Angular Reactive Forms
- 🛡️ Angular Router
- 🎨 HTML5
- 🎨 CSS3

## 📁 Project Structure

```text
src/
├── app/
│
├── core/
│   ├── menu/
│   └── core.module.ts
│
├── guard/
│   ├── auth.guard.ts
│   └── form-unsaved.guard.ts
│
├── helpers/
│   └── init-with-status.helper.ts
│
├── interceptors/
│   ├── api-hp.interceptor.ts
│   └── global-headers.interceptor.ts
│
├── interfaces/
│   ├── hp.api.interface.ts
│   └── stucture-data-api.interface.ts
│
├── pages/
│   ├── characters/
│   └── protected/
│
├── services/
│   ├── hp.service.ts
│   └── error-handler.service.ts
│
├── shared/
│   ├── pipes/
│   └── shared.module.ts
│
├── app.module.ts
├── app.routes.ts
└── app.routing.module.ts
```

## 🔥 Best Practices Implemented

- Modular Angular architecture
- Separation of concerns
- Strong typing with TypeScript interfaces
- Reactive Forms
- Async Pipe usage
- Route Guards
- HTTP Interceptors
- Reusable custom pipes
- Loading state management
- Reactive programming with RxJS
- Reusable services

## 📄 License

This project is intended for educational purposes and is part of a personal portfolio.
