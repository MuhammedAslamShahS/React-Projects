import React, { useState } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Header = () => {
    const [theme, toggleTheme] = useState(ThemeContext);

    return (
        <header
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 50px",
                backgroundColor: theme === "dark" ? "#1e1e1e" : "#F2BED1",
                color: "#fff",
                fontSize: "32px",
                fontWeight: "bold",
                fontFamily: "sans-serif",
                textShadow: "2px 2px 5px gray",
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
            }}
        >
            <div style={{ 
              fontSize: "24px",
              fontWeight: "bold",
              cursor: "pointer",
              }}>TaskFlow</div>

            <div onClick={toggleTheme} style={{
              cursor: "pointer",
              userSelect: "none"
            }}>{theme === "light" ? "🌜" : "☀️"}</div>
        </header>
    );
};

export default Header;
