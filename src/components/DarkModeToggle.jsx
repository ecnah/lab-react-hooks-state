
import React from "react";

function DarkModeToggle({ isDarkMode, onToggle }) {
  return (
    <button onClick={onToggle}>
      {isDarkMode ? "Light Mode" : "Dark Mode"}
    </button>
  );
}

export default DarkModeToggle;
