import React, { useEffect, useState } from "react";

function Slides({ slides }) {
  const [index, setIndex] = useState(0);
  const [disabledPrev, setDisabledPrev] = useState(false);
  const [disabledNext, setDisabledNext] = useState(false);
  const [disabledRestart, setDisabledRestart] = useState(true);
  const len = slides.length - 1;
  const handleNext = () => {
    if (index <= len) {
      setIndex((prev) => prev + 1);
    }
  };
  const handlePrev = () => {
    if (index >= 0) {
      setIndex((prev) => prev - 1);
    }
  };
  const handleRestart = () => {
    setIndex(0);
  };
  useEffect(() => {
    if (index >= len) {
      setDisabledNext(true);
      setDisabledPrev(false);
      setDisabledRestart(false);
    } else if (index <= 0) {
      setDisabledNext(false);
      setDisabledPrev(true);
      setDisabledRestart(true);
    } else {
      setDisabledNext(false);
      setDisabledPrev(false);
      setDisabledRestart(false);
    }
  }, [index]);

  return (
    <div>
      <div id="navigation" className="text-center">
        <button
          data-testid="button-restart"
          className="small outlined"
          onClick={handleRestart}
          disabled={disabledRestart}
        >
          Restart
        </button>
        <button
          data-testid="button-prev"
          className="small"
          onClick={handlePrev}
          disabled={disabledPrev}
        >
          Prev
        </button>
        <button
          data-testid="button-next"
          className="small"
          onClick={handleNext}
          disabled={disabledNext}
        >
          Next
        </button>
      </div>
      <div id="slide" className="card text-center">
        <h1 data-testid="title">{slides[index].title}</h1>
        <p data-testid="text">{slides[index].text}</p>
      </div>
    </div>
  );
}

export default Slides;
