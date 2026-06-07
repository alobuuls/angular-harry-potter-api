<h1 align="center">🧙 Angular Harry Potter API</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-12-DD0031?logo=angular&logoColor=white" alt="Angular" />
  <img src="https://img.shields.io/badge/TypeScript-4.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Architecture-Modular-blue" alt="Modular Architecture" />
  <img src="https://img.shields.io/badge/Status-Completed-brightgreen" alt="Completed" />
</p>

<p align="center">
  <a href="https://github.com/alobuuls/angular-harry-potter-api" target="_blank"><img src="https://img.shields.io/badge/GitHub-Repository-181717?logo=github&logoColor=white" alt="Repository" /></a>
  <a href="https://github.com/alobuuls/angular-harry-potter-api/stargazers" target="_blank"><img src="https://img.shields.io/github/stars/alobuuls/angular-harry-potter-api?style=social" alt="GitHub Stars" /></a>
  <a href="https://github.com/alobuuls/angular-harry-potter-api/commits/main" target="_blank"><img src="https://img.shields.io/github/last-commit/alobuuls/angular-harry-potter-api" alt="Last Commit" /></a>
</p>

---

## 📑 Table of Contents

* [🧙 Angular Harry Potter API](#-angular-harry-potter-api)

  * [🌐 Live Demo](#-live-demo)
  * [📖 Description](#-description)
  * [⚙️ System Requirements](#️-system-requirements)
  * [🚀 Project Installation](#-project-installation)
  * [▶️ Run the Project](#️-run-the-project)
  * [🧠 Project Architecture](#-project-architecture)
  * [✨ Features](#-features)
  * [🛠 Technologies Used](#-technologies-used)
  * [📁 Project Structure](#-project-structure)
  * [🔥 Best Practices Implemented](#-best-practices-implemented)
  * [🎯 Project Goal](#-project-goal)
  * [📄 License](#-license)

---

## 🌐 Live Demo

🔗 https://alobuuls.github.io/angular-harry-potter-api/

---

## 📖 Description

> [!NOTE]
> Angular 12 application that consumes the Harry Potter API to display character information through a modular architecture following Angular best practices.

The project demonstrates API consumption, route guards, HTTP interceptors, reactive forms, RxJS operators, custom pipes, centralized error handling, and scalable application structure.

---

## ⚙️ System Requirements

Before running the project, make sure you have installed:

* 📦 **Node.js:** `v12.14.x – v14.x` *(recommended: v14.21.3 LTS)*
* 📦 **npm:** `v6+`
* 🅰️ **Angular CLI:** `v12.x`

---

## 🔍 Verify Installed Versions

Run the following commands in your terminal:

```bash
node -v
npm -v
ng version
```

---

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

---

## ▶️ Run the Project

Start the development server:

```bash
ng serve
```

Then open:

```text
http://localhost:4200
```

---

## 🧠 Project Architecture

The application follows a modular Angular architecture focused on scalability, maintainability, and separation of concerns.

### 📦 Core Module

Responsible for:

* Application-wide functionality
* Navigation menu
* Shared core features

### 📦 Characters Module

Responsible for:

* Harry Potter character listing
* Search functionality
* API data presentation

### 📦 Protected Module

Responsible for:

* Protected routes
* Route guard implementation
* Navigation control

### 📦 Services

Responsible for:

* Harry Potter API communication
* Data transformation
* Centralized error handling

### 📦 Interceptors

Responsible for:

* Global HTTP request modification
* API request configuration
* Cross-cutting concerns

### 📦 Shared Module

Responsible for:

* Custom pipes
* Shared resources
* Reusable functionality

### 📦 Guards

Responsible for:

* Route protection
* Unsaved changes prevention
* Navigation validation

---

## ✨ Features

* 🧙 Harry Potter character listing
* 🔍 Character search
* 📡 REST API consumption
* ⚡ Reactive programming with RxJS
* 🛡️ Route Guards
* 🚫 Unsaved Changes Guard
* 🔄 HTTP Interceptors
* 🧩 Custom Pipes
* 📋 Reactive Forms
* ❌ Centralized Error Handling
* 🎯 Strong typing with TypeScript
* 📦 Modular Angular architecture

---

## 🛠 Technologies Used

| Technology         | Purpose              |
| ------------------ | -------------------- |
| Angular 12         | Framework            |
| TypeScript         | Application Logic    |
| RxJS               | Reactive Programming |
| Angular Router     | Navigation           |
| Angular HttpClient | API Communication    |
| Reactive Forms     | Form Management      |
| Route Guards       | Route Protection     |
| HTTP Interceptors  | Request Handling     |
| HTML5              | Structure            |
| CSS3               | Styling              |

---

## 📁 Project Structure

```text
angular-harry-potter-api/

├── src/
│
├── app/
│   │
│   ├── core/
│   │   ├── menu/
│   │   └── core.module.ts
│   │
│   ├── pages/
│   │   ├── characters/
│   │   └── protected/
│   │
│   ├── services/
│   │   ├── hp.service.ts
│   │   └── error-handler.service.ts
│   │
│   ├── interceptors/
│   │   ├── api-hp.interceptor.ts
│   │   └── global-headers.interceptor.ts
│   │
│   ├── guard/
│   │   ├── auth.guard.ts
│   │   └── form-unsaved.guard.ts
│   │
│   ├── shared/
│   │   ├── pipes/
│   │   └── shared.module.ts
│   │
│   ├── interfaces/
│   │   ├── hp.api.interface.ts
│   │   └── stucture-data-api.interface.ts
│   │
│   ├── helpers/
│   │   └── init-with-status.helper.ts
│   │
│   ├── app.module.ts
│   ├── app.routes.ts
│   └── app.routing.module.ts
│
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔥 Best Practices Implemented

* Modular Angular architecture
* Separation of concerns
* Strong typing with TypeScript interfaces
* Reactive programming with RxJS
* Route Guards implementation
* Unsaved Changes Guard pattern
* HTTP Interceptors
* Reusable custom pipes
* Centralized error handling
* Shared module architecture
* Service abstraction
* Scalable project structure

---

## 🎯 Project Goal

Practice and strengthen Angular development concepts through the implementation of a real-world API-driven application:

* REST API Consumption
* Angular Modules
* Route Guards
* HTTP Interceptors
* Reactive Forms
* RxJS Operators
* Custom Pipes
* Error Handling
* TypeScript Interfaces
* Front-End Architecture

---

## 📄 License

This project is intended for educational and portfolio purposes.

Created by **Alondra Francisco**.
