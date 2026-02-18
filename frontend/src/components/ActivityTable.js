import React, { useEffect, useState } from "react";
import axios from "axios";
import DeleteButton from "./DeleteButton";
import EditActivityForm from "./EditActivityForm";
import ToastMessage from "./ToastMessage";

function ActivityTable({ searchTerm, onDeleted }) {
  const [activities, setActivities] = useState([]);
  const [editingActivity, setEditingActivity] = useState(null);
  const [toast, setToast] = useState(null);

  // Fetch activities from backend
  useEffect(() => {
    axios.get("http://localhost:8080/activities")
      .then(res => setActivities(res.data))
      .catch(() => setToast({ message: "Error fetching activities", type: "danger" }));
  }, [onDeleted]);

  // Filter activities based on searchTerm
  const filteredActivities = activities.filter(act =>
    (act.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (act.status || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (act.description || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-3">
      <h2 className="mb-3">Activities</h2>
      {editingActivity ? (
        <EditActivityForm
          activity={editingActivity}
          onUpdated={() => {
            onDeleted();
            setToast({ message: "Activity updated successfully!", type: "success" });
            setEditingActivity(null);
          }}
          onCancel={() => setEditingActivity(null)}
        />
      ) : (
        <table className="table table-striped table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Timestamp</th>
              <th>Name</th>
              <th>Status</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredActivities.map((act) => (
              <tr key={act.id}>
                <td>{act.timestamp ? new Date(act.timestamp).toLocaleString() : ""}</td>
                <td>{act.name}</td>
                <td>{act.status}</td>
                <td>{act.description}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => setEditingActivity(act)}
                  >
                    Edit
                  </button>
                  <DeleteButton
                    id={act.id}
                    onDeleted={() => {
                      onDeleted();
                      setToast({ message: "Activity deleted successfully!", type: "warning" });
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Toast Notification */}
      {toast && (
        <ToastMessage
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

export default ActivityTable;