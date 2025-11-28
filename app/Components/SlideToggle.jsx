import React, { useState } from 'react';

// The defaultOn prop sets the initial state
export default function SlideToggle({ label, defaultOn = false }) {
  // Local state to manage the toggle status
  const [isOn, setIsOn] = useState(defaultOn);

  const toggle = () => {
    setIsOn(prev => {
      console.log(`[Toggle] ${label} changed to: ${!prev}`);
      
      return !prev;
    });
  };

  // Base classes for the switch track
  const trackClasses = `relative inline-flex flex-shrink-0 h-6 w-11 border-2 border-transparent rounded-full cursor-pointer transition-colors ease-in-out duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`;
  
  // Base classes for the switch handle (the movable circle)
  const handleClasses = `pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow transform ring-0 transition ease-in-out duration-200`;

  return (
    <div className="flex items-center justify-between p-2 rounded hover:bg-gray-700 transition">
      
      <button
      // 2. Add the toggle function to the onClick event of the entire button/row.
      onClick={toggle}
      // 3. Add necessary ARIA attributes for accessibility
      role="switch"
      aria-checked={isOn}
      // Add a focus state to the overall element for keyboard navigation
      className="flex items-center justify-between p-2 rounded w-full text-left cursor-pointer hover:bg-gray-700 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
    >
      
      {/* Label Text */}
      <span className="text-gray-300 mr-4">{label}</span>
      
      {/* Toggle Switch Container (Track) */}
      <span
        aria-hidden="true" // Hide the internal elements from screen readers since the outer button has role="switch"
        className={`${isOn ? 'bg-blue-600' : 'bg-gray-200'} ${trackClasses}`}
      >
        {/* Toggle Handle (The Circle) */}
        <span
          aria-hidden="true"
          className={`${isOn ? 'translate-x-5' : 'translate-x-0'} ${handleClasses}`}
        />
      </span>
    </button>
    </div>
  );
}