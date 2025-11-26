import React from "react";

function Search({
  patientList,
  tempSelectedPatientId,
  setTempSelectedPatientId,
  setSelectedPatientId,
}) {
  // Show按钮点击逻辑：校验+同步临时状态到最终状态
  const handleShowClick = () => {
    // 校验：未选择患者（值为"0"或null）时提示
    if (!tempSelectedPatientId || tempSelectedPatientId === "0") {
      alert("Please select a patient name");
      console.log("Please select a patient name");
      return;
    }
    // 同步临时选择到最终状态，触发表格更新
    setSelectedPatientId(tempSelectedPatientId);
  };

  return (
    <div className="layout-row align-items-baseline select-form-container">
      <div className="select">
        <select
          data-testid="patient-name"
          // 绑定临时状态（未选择时默认值为"0"）
          value={tempSelectedPatientId || "0"}
          // 仅更新临时状态，不直接影响表格
          onChange={(e) => setTempSelectedPatientId(e.target.value)}
        >
          <option value="0" disabled>
            Select Patient
          </option>
          {patientList.map((item) => (
            <option key={item.userId} value={item.userId}>
              {item.userName}
            </option>
          ))}
        </select>
      </div>
      <button type="submit" data-testid="show" onClick={handleShowClick}>
        Show
      </button>
    </div>
  );
}

export default Search;
