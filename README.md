# Livres Gourmands Frontend

Welcome to the Livres Gourmands frontend project! This project is a React-based e-commerce platform for the "livresgourmands.net" website.

## Project Structure

The project is organized as follows:

```
livresgourmands-frontend
├── public
│   └── index.html          # Main HTML file serving as the entry point
├── src
│   ├── index.jsx           # Entry point for the React application
│   ├── App.jsx             # Main App component with routing
│   ├── components          # Reusable components
│   │   ├── Header.jsx      # Navigation and branding
│   │   ├── Footer.jsx      # Copyright and links
│   │   └── ProductCard.jsx  # Displays individual product information
│   ├── pages               # Page components
│   │   ├── Home.jsx        # Landing page with featured products
│   │   ├── Product.jsx     # Detailed product information
│   │   └── Cart.jsx        # Shopping cart view
│   ├── styles              # CSS styles
│   │   ├── globals.css     # Global styles
│   │   └── App.css         # Styles specific to the App component
│   ├── hooks               # Custom hooks
│   │   └── useCart.js      # Manages shopping cart state and logic
│   └── utils               # Utility functions
│       └── api.js          # API calls for fetching product data
├── package.json            # NPM configuration file
├── .gitignore              # Files and directories to ignore by Git
└── README.md               # Project documentation
```

## Getting Started

To get started with the project, follow these steps:

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd livresgourmands-frontend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Run the application:**
   ```
   npm start
   ```

The application will be available at `http://localhost:3000`.

## Features

- User-friendly interface for browsing and purchasing books.
- Responsive design for optimal viewing on various devices.
- Shopping cart functionality to manage selected items.
- Detailed product pages with images, descriptions, and pricing.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the ISC License.