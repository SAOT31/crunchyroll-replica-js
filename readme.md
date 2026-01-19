# Crunchyroll Replica - Logic & DOM Activity

This project is the submission for the individual activity simulating a streaming platform. The main objective was to develop the logic, data structure management, and DOM manipulation using JavaScript.

Below, I detail the technical aspects of the development according to the workshop requirements.

## 1. Project Description

It is a SPA (Single Page Application) type web application that simulates the functionality of Crunchyroll. The application allows user registration, authentication, management of multiple profiles per account, and visualization of a content catalog.

Data persistence is achieved through the use of LocalStorage and SessionStorage, allowing user information to remain saved in the browser even after reloading the page.

## 2. Functional Flow

I implemented the navigation strictly following the requested logical order to protect private routes:

1. Landing Page: It is the start page (index.html). It is the only public access point along with registration.
2. Registration: The user enters email and password. The system validates that the password confirmation matches and that the email is not duplicated. Upon registration, the code automatically generates a structure with 3 default profiles.
3. Login: Validates credentials against the local database. If data is incorrect, an error message is shown in the interface without using native alerts.
4. Profile Selection: Once authenticated, the user must choose a profile.
5. Home (Catalog): Shows the list of animes.

## 3. File Structure

I organized the project by separating each view into its own HTML file and centralizing the logic in a single main JavaScript file to keep the code clean.

/
├── index.html      # Start page (Landing Page)
├── auth.html       # Authentication page (Login/Register)
├── profiles.html   # Profile selection page
├── home.html       # Main page (Catalog and My List)
├── style.css       # Stylesheet (Bootstrap + Custom)
├── main.js         # Main logic (Validations, DOM, LocalStorage)
├── data.js         # Simulated database (Anime Array)
└── README.md       # Project documentation

## 4. Data Models

Users (Users Array):
It is the main array saved in LocalStorage. Each user object contains their credentials and an array of profiles.
- Properties: email, password, profiles [Array ].

Profiles (Profiles Array):
Located inside each user object.
- Properties: name, avatar, favorites [Array of IDs].

Catalog (Catalog Array):
It is a constant array defined in the code (data.js) that feeds the main view.
- Properties: id, title, category, image, desc.

## 5. Local Storage Keys

I used the following keys to handle persistence and session state:

- crunchyUsers (LocalStorage): Stores the complete array of registered users. It is the application's source of truth.
- currentUserEmail (SessionStorage): Saves the email of the user who has the active session.
- currentProfile (SessionStorage): Saves the name of the selected profile.

## 6. How to run the project locally

For the development and execution of the project, I used the Visual Studio Code editor along with the "Live Server" extension to simulate a local environment.

Steps to run it:

1. Clone the repository or download the project folder.
2. Open the project folder in Visual Studio Code.
3. Make sure to have the "Live Server" extension installed.
4. Right-click on the index.html file and select the option "Open with Live Server".
5. A new user must be registered from the Sign Up option and log in with the created user.

## 7. Branching Strategy (Git Flow)

For version control, I followed a strategy based on Git Flow and used Conventional Commits to keep an ordered history.

Used branches:
- main: Main branch with stable and functional code.
- develop: Development branch where features were integrated before passing to production.
- feat/branches: Temporary branches used during development (e.g., feat/auth, feat/home).

Commit History (Log):
Below are the main commits that structure the project development:

- feat: add project structure and styles layout
  (Initial configuration of HTML and base styles)
  
- feat: implement auth logic, profiles and catalog rendering
  (Complete JavaScript logic for authentication, profile management, and catalog rendering)
  
- docs: add comprehensive readme with functional flow
  (Technical documentation of the project complying with workshop requirements)