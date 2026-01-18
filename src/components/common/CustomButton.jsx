import React from "react";
import "./CustomButton.css";

const CustomButton = ({ text, onClick, type = "button", className = "" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`custom-neon-btn ${className}`}
    >
      {text}
    </button>
  );
};

export default CustomButton;
