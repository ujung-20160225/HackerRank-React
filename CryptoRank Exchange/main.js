import React, { useState } from "react";
import Table from "./Table";

function Main() {
  const balance = 17042.67;
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const handleChange = (e) => {
    const val = e.target.value;
    setInput(val);
    if (!val || val.trim() === "") {
      setError("Amount cannot be empty");
    } else if (Number(val) < 0.01) {
      setError("Amount cannot be less than $0.01");
    } else if (Number(val) > balance) {
      setError("Amount cannot exceed the available balance");
    } else {
      setError("");
    }
  };
  return (
    <div className="layout-column align-items-center mx-auto">
      <h1>CryptoRank Exchange</h1>
      <section>
        <div className="card-text layout-column align-items-center mt-12 px-8 flex text-center">
          <label>
            I want to exchange ${" "}
            <input
              className="w-10"
              data-testid="amount-input"
              required
              type="number"
              placeholder="USD"
              value={input}
              onChange={(e) => handleChange(e)}
            />{" "}
            of my $<span>{balance}</span>:
          </label>
          {error && (
            <p
              data-testid="error"
              className="form-hint error-text mt-3 pl-0 ml-0"
            >
              {error}
            </p>
          )}
          {/* The errors can be Amount cannot be empty /be less than $0.01/exceed the available balance */}
        </div>
      </section>
      <Table num={input} error={error} />
    </div>
  );
}

export default Main;
