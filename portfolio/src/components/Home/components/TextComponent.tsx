import React, { useEffect, useState } from "react";

const TextComponent = ({
  text,
  fontSize = "1.5rem",         // default desktop size or user override
  mobileFontSize,
  fontWeight = "bold",
  fontFamily = "serif",
  fillColor = "#fff",
  strokeColor = "orange",
  strokeWidth = 1.5,
  shadowColor = "rgba(0,0,0,0.5)",
  shadowOffsetX = "0.3vw",
  shadowOffsetY = "0.3vh",
  variant = "stroke",
}) => {
  const [effectiveFontSize, setEffectiveFontSize] = useState(fontSize);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (mobileFontSize == null) {
      setEffectiveFontSize(fontSize);
      return;
    }

    const mql = window.matchMedia("(max-width: 480px)");
    const update = () => setEffectiveFontSize(mql.matches ? mobileFontSize : fontSize);

    update(); // set initially
    // add listener
    const handler = () => update();
    if (mql.addEventListener) mql.addEventListener("change", handler);
    else mql.addListener(handler);

    return () => {
      if (mql.removeEventListener) mql.removeEventListener("change", handler);
      else mql.removeListener(handler);
    };
  }, [fontSize, mobileFontSize]);

  const style = {
    fontSize: effectiveFontSize,
    fontWeight,
    fontFamily,
    display: "inline-block",
    lineHeight: 1.2,
    overflowWrap: "normal",
    wordBreak: "keep-all",
    textAlign: "center",
    color: fillColor,
    textShadow: `${shadowOffsetX} ${shadowOffsetY} ${shadowColor}`,
    WebkitTextStroke: variant === "stroke" ? `${strokeWidth}px ${strokeColor}` : undefined,
  };

  return <div style={style}>{text}</div>;
};

export default TextComponent;
