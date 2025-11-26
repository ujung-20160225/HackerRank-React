import React from "react";

function Input({ title, desc, titleChange, descChange }) {
  return (
    <div className="layout-column justify-content-center align-items-center">
      <input
        className="w-100"
        type="text"
        placeholder="Enter Title"
        value={title}
        data-testid="title-input"
        onChange={titleChange}
      />
      <textarea
        className="mt-10 w-100"
        placeholder="Enter Description"
        value={desc}
        data-testid="description-input"
        onChange={descChange}
      />
    </div>
  );
}

export default Input;
