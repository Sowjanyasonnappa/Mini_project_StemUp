import React, { useContext } from 'react'
import { ThemeContext } from './ThemeProvider';

const ToggleButton = () => {
    const { theme,toggleTheme } = useContext(ThemeContext);

     const buttonStyle = {
        padding: "10px",
        background: theme==="light"?"white":"black",
        color : theme=== "light"?"blue":"green",
    };
  return (
    <div>
      <button onClick={toggleTheme} style={buttonStyle}>Toggle</button>
    </div>
  )
}

export default ToggleButton
