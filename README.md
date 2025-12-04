# Transfer AngularJS 🚀

> **Simple Bank Transfer Application**  build with  **AngularJS 1.x**, focusing on usuability, accessbility, and user experience.
> Allows simulating a transfer between accounts with validation, confirmation, and result, including dynamic success/error notifications.

---

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Project Architeture](#setup-installation)
- [Controllers & Services Structure](#controllers--services-structure)
- [Accessibility](#accessibility)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

---

## Features

 **Complete Transfer Flow:**

 - Account and amount input
 - Field validation
 - Transfer Result
 - Result with sucess/error messages

 **Temporary Data Storage:**

  - `StorageService` keeps data across steps without realying on a backend

 **Steps Navigation:**

  - Smart step management with `StepsService`
  - Prevents users from going back incorrectly

 **Dynamic Notifications:**

 - Success/error messages (`result-message`)
 - Bounce-in animation effect
 - Updated in real-time via AngularJS

 **Accessibility (ARIA + Keyboard):**

 - Inputs and buttons with proper labels and roles
 - Toast notifications 
 - Fully navigable via keybioard

 **Modular AngularJS Architecture**
 - Separate Controllers, Services and Config
 - Easy to maintain and scale

## Technologies 
 - AngularJS 1.8.x
 - HTML5, CSS3 (animations and responsive design)
 - JavaScript ES6
 - JSON Server (mock data)
 - Node.js and NPM (for local development)

 ## Project Architecture
 ```text
 transfer-angular-js/
 |
 |-app/
 |  |-components/
 |  |-|-steps/
 |  |   |-steps.component.js
 |  |   |-steps.template.html
 |  |-|-toast/
 |  |   |-toast.compomnent.js
 |  |   |-toast.css
 |  |-controllers/
 |  |   |-ResultController.js
 |  |   |-TransferController.js
 |  |
 |  |-directives/
 |  |   |-currencyMask.directive.js
 |  |-services/
 |  |   |-steps.service.js
 |  |   |-storage.service.js
 |  |   |-toast.service.js
 |  |   |-TransferService.js
 |  |-views/
 |  |   |-transfer-input.html
 |  |   |-transfer-result.html
 |  |   |-transfer-verify.html
 |  |-app.js
 |  |-app.routes.js
 |  |-styles.css
 |  |-db.json
 |  |-package.json 
 |  |-package-lock.json
 |  |-README.md
 ```



