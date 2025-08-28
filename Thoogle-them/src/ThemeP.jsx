import React, { useContext } from 'react';
import { ThemeContext } from './ThemeProvider';

const ThemeP = () => {
  const { theme } = useContext(ThemeContext);

  const paragraphStyle = {
    padding: "10px",
    background: theme==="light"?"white":"black",
    color : theme=== "light"?"blue":"green",
    border: "1px solid",
    borderColor: theme === "light" ? "#ccc" : "#555",
    borderRadius: "5px",
    fontSize: "16px",
  };

  return (
    <p style={paragraphStyle}>
      This paragraph is styled based on the current theme: {theme}.
    </p>
  );
};

export default ThemeP;
