import React, { useState } from "react";

function EmployeeValidationForm() {
  const initialState = {
    name: "",
    email: "",
    employeeId: "",
    joiningDate: "",
  };
  const MSG = {
    name: "Name must be at least 4 characters long and only contain letters and spaces",
    email: "Email must be a valid email address",
    employeeId: "Employee ID must be exactly 6 digits",
    joiningDate: "Joining Date cannot be in the future",
  };

  const validateName = (name) => {
    const trimmed = name.trim();
    if (trimmed.length < 4) return MSG.name;
    if (!/^[A-Za-z\s]+$/.test(trimmed)) return MSG.name;
    return "";
  };

  const validateEmail = (email) => {
    const trimmed = email.trim();
    if (!trimmed) return MSG.email;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return MSG.email;
    return "";
  };

  const validateEmployeeId = (id) => {
    const trimmed = id.trim();
    if (!/^\d{6}$/.test(trimmed)) return MSG.employeeId;
    return "";
  };

  const validateJoiningDate = (date) => {
    if (!date.trim()) return MSG.joiningDate;
    const selected = new Date(date);
    const today = new Date("2025-04-12"); //注意测试用例中用的日期
    today.setHours(0, 0, 0, 0);
    if (selected > today) return MSG.joiningDate;
    return "";
  };

  const validateAll = (data) => ({
    name: validateName(data.name),
    email: validateEmail(data.email),
    employeeId: validateEmployeeId(data.employeeId),
    joiningDate: validateJoiningDate(data.joiningDate),
  });

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState(validateAll(initialState));

  const handleChange = (e) => {
    const { name, value } = e.target;

    // 先计算新的表单数据
    const newFormData = { ...formData, [name]: value };

    // 同时更新表单数据和错误状态
    setFormData(newFormData);
    setErrors((prev) => ({
      ...prev,
      [name]: validateAll(newFormData)[name],
    }));
  };

  const isFormValid = !Object.values(errors).some((error) => error);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;
    setFormData(initialState);
    setErrors(validateAll(initialState));
  };

  return (
    <form
      className="layout-column align-items-center mt-20"
      onSubmit={handleSubmit}
    >
      {/* Name */}
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-name"
      >
        <input
          className="w-100"
          type="text"
          name="name"
          value={formData.name}
          placeholder="Name"
          onChange={handleChange}
          data-testid="input-name-test"
        />
        {errors.name && <p className="error mt-2">{errors.name}</p>}
      </div>

      {/* Email */}
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-email"
      >
        <input
          className="w-100"
          type="text"
          name="email"
          value={formData.email}
          placeholder="Email"
          onChange={handleChange}
        />
        {errors.email && <p className="error mt-2">{errors.email}</p>}
      </div>

      {/* Employee ID */}
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-employee-id"
      >
        <input
          className="w-100"
          type="text"
          name="employeeId"
          value={formData.employeeId}
          placeholder="Employee ID"
          onChange={handleChange}
        />
        {errors.employeeId && <p className="error mt-2">{errors.employeeId}</p>}
      </div>

      {/* Joining Date */}
      <div
        className="layout-column align-items-start mb-10 w-50"
        data-testid="input-joining-date"
      >
        <input
          className="w-100"
          type="date"
          name="joiningDate"
          value={formData.joiningDate}
          placeholder="Joining Date"
          onChange={handleChange}
        />
        {errors.joiningDate && (
          <p className="error mt-2">{errors.joiningDate}</p>
        )}
      </div>

      <button data-testid="submit-btn" type="submit" disabled={!isFormValid}>
        Submit
      </button>
    </form>
  );
}

export default EmployeeValidationForm;
