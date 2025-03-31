import React from "react";

type ButtonProps = {
  name: string;
  onClick?: () => void;
};

const Button: React.FC<ButtonProps> = ({ name, onClick }) => {
  // Fix here
  return (
    <div>
      <button
        onClick={onClick}
        className="cursor-pointer rounded-[8px] bg-green-500 px-[20px] py-[16px] text-white shadow"
      >
        {name}
      </button>
    </div>
  );
};

export default Button;
