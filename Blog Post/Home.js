import React, { useState } from "react";
import Input from "./Input";
import PostDisplay from "./PostDisplay";

function Home() {
  const [postList, setPostList] = useState([]);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  const handlePost = () => {
    if (!title || !desc) return;
    setPostList((prev) => [
      ...prev,
      { id: new Date().getTime(), title: title, desc: desc },
    ]);
    setTitle("");
    setDesc("");
  };
  const handleDel = (item) => {
    setPostList((prev) => prev.filter((val) => val !== item));
  };

  return (
    <div className="text-center ma-20">
      <div className="mb-20">
        <Input
          title={title}
          desc={desc}
          titleChange={(e) => {
            setTitle(e.target.value);
          }}
          descChange={(e) => {
            setDesc(e.target.value);
          }}
        />
        <button
          data-testid="create-button"
          className="mt-10"
          onClick={handlePost}
        >
          Create Post
        </button>
      </div>
      <div className="posts-section">
        <PostDisplay
          postList={postList}
          onDel={(item) => {
            handleDel(item);
          }}
        />
      </div>
    </div>
  );
}

export default Home;
