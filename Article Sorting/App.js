import "h8k-components";
import Articles from "./components/Articles";
import "./App.css";
import { ARTICLES_DATA } from "./constants";
import React, { useState } from "react";

function App({ articles }) {
  // 管理排序规则：默认按upvotes降序
  const [sortBy, setSortBy] = useState("upvotes");
  // 根据当前排序规则处理文章列表
  const sortedArticles = [...ARTICLES_DATA].sort((a, b) => {
    if (sortBy === "upvotes") {
      // 按点赞数降序
      return b.upvotes - a.upvotes;
    } else if (sortBy === "date") {
      // 按日期降序（YYYY-MM-DD格式可直接字符串比较）
      return b.date.localeCompare(a.date);
    }
    return 0;
  });

  const handleMostUpvoted = () => {
    // Logic for most upvoted articles
    setSortBy("upvotes");
  };

  const handleMostRecent = () => {
    // Logic for most recent articles
    setSortBy("date");
  };
  return (
    <>
      <h8k-navbar header="Sorting Articles"></h8k-navbar>
      <div className="App">
        <div className="layout-row align-items-center justify-content-center my-20 navigation">
          <label className="form-hint mb-0 text-uppercase font-weight-light">
            Sort By
          </label>
          <button
            data-testid="most-upvoted-link"
            className="small"
            onClick={handleMostUpvoted}
          >
            Most Upvoted
          </button>
          <button
            data-testid="most-recent-link"
            className="small"
            onClick={handleMostRecent}
          >
            Most Recent
          </button>
        </div>
        <Articles articles={sortedArticles} />
      </div>
    </>
  );
}

export default App;
