import React, { useState } from "react";
import axios from "axios";

function AddActivityForm({ onActivityAdded }) {
  const [formData, setFormData] = useState({
    timestamp: "",
    ip: "",
    country: "",
    city: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/activities", formData)
      .then(res => {
        alert("Activity added successfully!");
        onActivityAdded(); // refresh table
        setFormData({ timestamp: "", ip: "", country: "", city: "" });
      })
      .catch(err => console.error("Error adding activity:", err));
  };

  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm mb-4">
      <h2 className="mb-3">Add Activity</h2>

      <div className="mb-3">
        <input
          type="text"
          name="timestamp"
          className="form-control"
          placeholder="Timestamp"
          value={formData.timestamp}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="text"
          name="ip"
          className="form-control"
          placeholder="IP Address"
          value={formData.ip}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="text"
          name="country"
          className="form-control"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-3">
        <input
          type="text"
          name="city"
          className="form-control"
          placeholder="City"
          value={formData.city}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="btn btn-success">Add Activity</button>
    </form>
  );
}

export default AddActivityForm;