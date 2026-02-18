import React from "react";
import axios from "axios";

function DeleteButton({ id, onDeleted }) {
  const handleDelete = () => {
    axios.delete(`http://localhost:8080/activities/${id}`)
      .then(() => {
        alert("Activity deleted successfully!");
        onDeleted(); // refresh table
      })
      .catch(err => console.error("Error deleting activity:", err));
  };

  return (
    <button onClick={handleDelete} style={{ marginLeft: "10px" }}>
      Delete
    </button>
  );
}

export default DeleteButton;