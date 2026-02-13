// Import React hooks for state management and side effects
import { useState, useEffect } from 'react'
// Import the format function from date-fns library for date/time formatting
import { format } from 'date-fns'
// Import CSS styles for the clock component
import './App.css'

/**
 * App Component
 * Main component that displays a real-time clock showing the current date and time
 * Updates every second to show the current time
 */
function App() {
  // State to hold the current time
  const [currentTime, setCurrentTime] = useState(new Date())

  // Effect to update the time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    // Cleanup function to clear the interval when component unmounts
    return () => clearInterval(timer)
  }, [])

  return (
    <>
      {/* Display the current date and time on separate lines */}
      <p>
        {format(currentTime, 'EEEE, MMMM d, yyyy')}
        <br />
        {format(currentTime, 'h:mm:ss a O')}
      </p>
    </>
  )
}

export default App
