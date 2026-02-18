import React, { useState } from "react";
import axios from "axios";

function EditActivityForm({ activity, onUpdated, onCancel }) {
  const [formData, setFormData] = useState(activity);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`http://localhost:8080/activities/${activity.id}`, formData)
      .then(() => {
        alert("Activity updated successfully!");
        onUpdated(); // refresh table
      })
      .catch(err => console.error("Error updating activity:", err));
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <h2>Edit Activity</h2>
      <input
        type="text"
        name="timestamp"
        value={formData.timestamp}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="ip"
        value={formData.ip}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="country"
        value={formData.country}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="city"
        value={formData.city}
        onChange={handleChange}
        required
      />
      <button type="submit">Save</button>
      <button type="button" onClick={onCancel} style={{ marginLeft: "10px" }}>
        Cancel
      </button>
    </form>
  );
}

export default EditActivityForm;