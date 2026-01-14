import React from "react";
import "./InfoPanel.css";

interface InfoPanelProps {
  hotspot: string | null;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ hotspot }) => {
  if (!hotspot) return null;

  let text = "";
  switch (hotspot) {
    case "About Me":
      text = "Hi! I'm Edvin, a 28-year-old software student focused on .NET and AI.";
      break;
    case "Projects":
      text = "Here are some of my projects demonstrating modern web development.";
      break;
    case "Contact":
      text = "You can reach me via email or phone.";
      break;
  }

  return (
    <div className="info-panel">
      <h2>{hotspot}</h2>
      <p>{text}</p>
    </div>
  );
};
