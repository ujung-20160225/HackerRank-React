import React, { useState } from "react";
import "./App.css";
import "h8k-components";
import Search from "./components/Search";
import Records from "./components/Records";
import medical_records from "./medicalRecords";

const title = "Patient Medical Records";

// 生成去重的患者列表（不变）
const patientList = medical_records.map((record) => {
  const firstEntry = record.data[0]; // 每个 medical_records 元素对应一个患者的所有记录
  return {
    userId: firstEntry.userId.toString(), // 统一字符串类型，匹配测试用例的 value="1"
    userName: firstEntry.userName,
  };
});

const App = () => {
  const [selectedPatientId, setSelectedPatientId] = useState(null); // 控制表格的最终状态
  const [tempSelectedPatientId, setTempSelectedPatientId] = useState(null); // 临时存储select选择值

  return (
    <div className="App">
      <h8k-navbar header={title}></h8k-navbar>
      <div className="content">
        <Search
          patientList={patientList}
          tempSelectedPatientId={tempSelectedPatientId} // 传递临时状态
          setTempSelectedPatientId={setTempSelectedPatientId} // 传递临时状态更新函数
          setSelectedPatientId={setSelectedPatientId} // 传递最终状态更新函数（用于Show按钮）
        />
        <Records
          patientList={patientList}
          selectedPatientId={selectedPatientId} // 表格仍依赖最终状态
          setSelectedPatientId={setSelectedPatientId}
        />
      </div>
    </div>
  );
};

export default App;
