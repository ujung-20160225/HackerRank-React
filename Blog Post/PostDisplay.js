import React from "react";

function PostDisplay({ postList, onDel }) {
  return (
    <div data-testid="posts-container" className="flex wrap gap-10">
      {postList.map((item) => (
        <div className="post-box" key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <button
            onClick={() => {
              onDel(item);
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default PostDisplay;
