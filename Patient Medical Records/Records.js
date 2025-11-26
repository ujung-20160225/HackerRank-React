import React from "react";
import medical_records from "../medicalRecords";

// 时间戳格式化（转为 MM/DD/YYYY 格式）
const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });
};

function Records({ patientList, selectedPatientId, setSelectedPatientId }) {
  const patientIndex = medical_records.findIndex(
    (record) => record.data[0].userId.toString() === selectedPatientId
  );
  const currentRecords =
    patientIndex !== -1 ? medical_records[patientIndex].data : [];

  // Next按钮逻辑：切换到下一个患者（循环）
  const handleNext = () => {
    const currentIndex = patientList.findIndex(
      (p) => p.userId === selectedPatientId
    );
    const nextIndex = (currentIndex + 1) % patientList.length;
    setSelectedPatientId(patientList[nextIndex].userId);
  };

  // 初始状态/未选择患者时，不显示任何内容
  if (currentRecords.length === 0) return null;

  // 患者基础信息（从第一条记录提取）
  const patient = currentRecords[0];

  return (
    <div className="patient-profile-container" id="profile-view">
      <div className="layout-row justify-content-center">
        <div
          id="patient-profile"
          data-testid="patient-profile"
          className="mx-auto"
        >
          <h4 id="patient-name">{patient.userName}</h4>
          <h5 id="patient-dob">DOB: {patient.userDob}</h5>
          <h5 id="patient-height">Height: {patient.meta.height} cm</h5>
        </div>
        <button
          className="mt-10 mr-10"
          data-testid="next-btn"
          onClick={handleNext}
        >
          Next
        </button>
      </div>

      <table id="patient-records-table">
        <thead id="table-header">
          <tr>
            <th>SL</th>
            <th>Date</th>
            <th>Diagnosis</th>
            <th>Weight</th>
            <th>Doctor</th>
          </tr>
        </thead>
        <tbody id="table-body" data-testid="patient-table">
          {currentRecords.map((record, index) => (
            <tr key={record.id}>
              <td>{index + 1}</td>
              <td>{formatTimestamp(record.timestamp)}</td>
              <td>{record.diagnosis.name}</td>
              <td>{record.meta.weight} lbs</td>
              <td>{record.doctor.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Records;
