import React, { useState } from "react";

const OMITTED_WORDS = ["a", "the", "and", "or", "but"];

function WordOmitter() {
  const [inputText, setInputText] = useState("");
  const [omitWords, setOmitWords] = useState(true);

  const handleInputChange = (e) => {
    setInputText(e.target.value);
  };

  const toggleOmitWords = () => {
    setOmitWords(!omitWords);
  };

  const clearFields = () => {
    // TODO: Add your changes here
    setInputText("");
  };

  const getProcessedText = () => {
    // TODO: Add your changes here
    // Return empty string if input is empty or only whitespace
    if (!inputText.trim()) {
      return "";
    }

    // Return raw input if filtering is disabled
    if (!omitWords) {
      return inputText;
    }

    // Split input into words (handle multiple spaces), filter, and rejoin
    return inputText
      .split(/\s+/) // Split on any whitespace (avoids multiple spaces in output)
      .filter((word) => !OMITTED_WORDS.includes(word)) // Exclude omitted words
      .join(" "); // Join with single spaces for clean output
  };

  return (
    <div className="omitter-wrapper">
      <textarea
        placeholder="Type here..."
        value={inputText}
        onChange={handleInputChange}
        data-testid="input-area"
      />
      <div>
        <button onClick={toggleOmitWords} data-testid="action-btn">
          {omitWords ? "Show All Words" : "Omit Words"}
        </button>
        <button onClick={clearFields} data-testid="clear-btn">
          Clear
        </button>
      </div>
      <div>
        <h2>Output:</h2>
        <p data-testid="output-text">{getProcessedText()}</p>
      </div>
    </div>
  );
}

export { WordOmitter };
