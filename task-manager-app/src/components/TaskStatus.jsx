import React, { useState } from "react";

const TaskStatus = () => {
  const [activeIndex, setActiveIndex] = useState(null); // Track which div is clicked

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  const boxes = ["All", "Active", "Completed"]; // Your three boxes

  return (
    <div
      style={{
        width: "480px",
        height: "40px",
        display: "flex",
        justifyContent: "space-evenly",
      }}
    >
      {boxes.map((box, index) => (
        <div
          key={index}
          onClick={() => handleClick(index)}
          style={{
            width: "160px",
            backgroundColor: activeIndex === index ? "#FDCEDF" : "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            cursor: "pointer", // optional: makes it clear it’s clickable
          }}
        >
          {box}
        </div>
      ))}
    </div>
  );
};

export default TaskStatus;