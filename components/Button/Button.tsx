import React from "react";

interface ButtonProps {
  text: string;
  icon?: React.ReactNode;
  className?: string;
  navigateTo?: string;    // se você quiser navegar para uma rota
  onClick?: () => void;   // se quiser função normal
}

export default function Button({
  text,
  icon,
  className = "",
  navigateTo,
  onClick,
}: ButtonProps) {

  const handleClick = () => {
    if (navigateTo) {
      window.location.href = navigateTo; // funciona SEM React Router
    } else if (onClick) {
      onClick();
    }
  };

  return (
    <button className={`my-button ${className}`} onClick={handleClick}>
      <span>{text}</span>
      {icon && <span className="btn-icon">{icon}</span>}
    </button>
  );
}
