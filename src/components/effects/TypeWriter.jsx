import React, { useState, useEffect } from "react";
import { FONTS } from "../../constants/fonts";

const Typewriter = ({ text, speed = 80 }) => {
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayedText("");

    const intervalId = setInterval(() => {
      if (index <= text.length) {
        setDisplayedText(text.slice(0, index));
        index++;
      } else {
        clearInterval(intervalId);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [text, speed]);

  return (
    <span
      style={{
        fontFamily: FONTS.mono,
        borderRight: "2px solid #0d6efd",
        paddingRight: "5px",
      }}
    >
      {displayedText}
    </span>
  );
};

export default Typewriter;
