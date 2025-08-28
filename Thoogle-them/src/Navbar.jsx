import React, { useContext } from 'react'
import { ThemeContext } from './ThemeProvider'

const Navbar = () => {
      const { theme} = useContext(ThemeContext);

    const navbarStyle = {
        padding: "10px",
        background: theme==="light"?"white":"black",
        color : theme=== "light"?"blue":"green",
    };

  return (
    <div>
      <nav style={navbarStyle}>Current Theme: {theme}</nav><br />
      
    </div>
  )
}

export default Navbar
