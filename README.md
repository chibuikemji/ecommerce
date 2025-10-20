# E-commerce Website

This is the front-end for a modern, responsive e-commerce website. It includes multiple pages for showcasing products, providing company information, and allowing users to get in touch.

## Features

*   **Fully Responsive Design:** The layout adapts to various screen sizes, from mobile phones to desktops.
*   **Multi-Page Structure:**
    *   **Home Page:** Features new arrivals, featured products, and promotional banners.
    *   **Shop Page:** Displays all available products.
    *   **About Page:** Shares information about the company.
    *   **Contact Page:** Includes a contact form and location map.
*   **Backend Integration:** A simple Node.js and Express server is set up to handle form submissions.
*   **Dynamic Elements:** JavaScript is used for the mobile navigation menu.

## Technologies Used

*   **Frontend:**
    *   HTML5
    *   CSS3
    *   JavaScript
*   **Backend:**
    *   Node.js
    *   Express.js
*   **Icons:**
    *   Font Awesome

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need to have [Node.js](https://nodejs.org/) and npm installed on your machine.

### Installation & Setup

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/your-repository-name.git
    ```
2.  **Navigate to the project directory:**
    ```sh
    cd my-ecomers-site
    ```
3.  **Install NPM packages for the backend:**
    ```sh
    npm install
    ```
4.  **Start the server:**
    ```sh
    node server.js
    ```
    You should see the message `Server running at http://localhost:3000` in your terminal.

5.  **View the website:**
    Open your web browser and go to `http://localhost:3000`.

## Backend Functionality

The `server.js` file creates a basic Express server to handle form submissions from the website.

*   **Contact Form:** Submissions from the contact page are sent to the `/submit-form` endpoint. The server logs the received data to the console.
*   **Newsletter Subscription:** Submissions from the newsletter form are sent to the `/subscribe-newsletter` endpoint. The server logs the email to the console.

This is a starting point for more advanced backend features like saving data to a database.
