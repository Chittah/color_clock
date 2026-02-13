# Color Clock

A beautiful, real-time clock application built with React and Vite that displays the current date and time with an attractive visual design.

## Features

- Real-time date and time display
- Modern glassmorphism design with gradient background
- Responsive layout that works on all screen sizes
- Animated glow effect
- Uses date-fns for reliable date/time formatting

## Technologies Used

- **React 19**: JavaScript library for building user interfaces
- **Vite 7**: Fast build tool and development server
- **date-fns 2.30**: Modern JavaScript date utility library
- **CSS3**: Custom styling with animations and gradients

## Installation

1. Clone this repository or download the project files

2. Install dependencies:
```bash
npm install
```

## Running the Project

### Development Mode

To start the development server with hot module replacement:

```bash
npm run dev
```

The application will open in your browser at `http://localhost:5173` (or another port if 5173 is busy).

### Build for Production

To create an optimized production build:

```bash
npm run build
```

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
color_clock/
├── src/
│   ├── App.jsx       # Main component with clock logic
│   ├── App.css       # Styling for the clock
│   ├── main.jsx      # Application entry point
│   └── index.css     # Global styles
├── public/           # Static assets
├── index.html        # HTML template
└── package.json      # Project dependencies
```

## How It Works

The clock uses React to render the current time and the `format` function from date-fns to display it in a readable format. The time is formatted as "Month Day, Year Hour:Minute:Second AM/PM" (e.g., "February 13, 2026 3:45:30 PM").

## Customization

### Changing the Time Format

Edit the format string in `src/App.jsx`:
```javascript
format(new Date(), 'MMMM d, yyyy h:mm:ss a')
```

See [date-fns format documentation](https://date-fns.org/docs/format) for all available format options.

### Changing Colors

Edit the gradient colors in `src/App.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

## License

This project is open source and available for educational purposes.

