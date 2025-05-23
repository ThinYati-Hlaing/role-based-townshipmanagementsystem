import React from "react";

type ButtonProps = {
  name: string;
  onClick?: () => void;
};

const Button: React.FC<ButtonProps> = ({ name, onClick }) => {
  return (
    <div>
      <button
        onClick={onClick}
        className="w-auto cursor-pointer rounded-[8px] bg-green-500 px-4 py-3 text-white shadow"
      >
        {name}
      </button>
    </div>
  );
};

export default Button;
