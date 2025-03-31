import React from "react";
type CardTitleProps = {
  title: string;
};

const Task: React.FC<CardTitleProps> = ({ title }) => {
  return (
    <div className="bg-[#f5f5f5] rounded p-4 h-[calc(100vh-100px)] overflow-y-auto custom-scrollbar w-full">
      <h6 className="font-bold mb-4 body-1">{title}</h6>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
        <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>
      <div className="bg-[#FBE9B8] p-4 rounded-lg shadow-md mb-4 mt-4">
      <p className="font-semibold subtitle-1">Task 1</p>
        <p className="body-3">Details about task 1...</p>
      </div>      
    </div>
  );
};
export default Task;
