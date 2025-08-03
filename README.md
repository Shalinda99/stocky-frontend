# Stock Investment Analysis App

A React application for analyzing stock investment opportunities using multimodal data integration.

## Project Structure

The project has been refactored to follow a proper folder structure:

```
src/
├── assets/           # Static assets like images
├── components/       # Reusable UI components
│   ├── background/   # Background components
│   ├── cards/        # Card components
│   └── charts/       # Chart components
├── data/             # Mock data and constants
├── pages/            # Page-level components
│   ├── dashboard/    # Dashboard page
│   └── landing/      # Landing page
├── utils/            # Utility functions
├── App.jsx           # Main application component
├── App.css           # App-specific styles
├── index.css         # Global styles with Tailwind directives
└── main.jsx          # Application entry point
```

## Dependencies

The application uses the following dependencies:

- React and React DOM
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons

## Running the Application

### Prerequisites

- Node.js (version 20.19.0 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

### Development

To run the application in development mode:

```bash
npm run dev
```

This will start the development server at http://localhost:5173.

### Build

To build the application for production:

```bash
npm run build
```

## Known Issues

- The application requires Node.js version 20.19.0 or higher due to Vite 7.x requirements
- If you encounter a "crypto.hash is not a function" error, you need to upgrade your Node.js version

## Features

- Interactive landing page with team information
- Company selection from S&P SL 20 companies
- Dashboard with price charts and financial metrics
- Animated background with particle effects
- Responsive design for all screen sizes

## Implementation Details

The application has been refactored to follow best practices:

1. **Component Separation**: Each component is in its own file for better maintainability
2. **Proper Data Management**: Mock data is separated into dedicated files
3. **Styling with Tailwind CSS**: Consistent styling using Tailwind utility classes
4. **Responsive Design**: Works on mobile, tablet, and desktop screens
5. **Performance Optimizations**: Canvas-based animations with cleanup on unmount