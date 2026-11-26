import React from "react";

const MyButton = () => {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return (
    <div>
      <p>Click on the button</p>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
};

export default MyButton;
