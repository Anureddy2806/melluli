
import React, { useEffect, useState } from "react";
import axios from "axios";

function ActivityCards({ searchTerm }) {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/activities")
      .then(res => setActivities(res.data))
      .catch(err => console.error("Error fetching activities", err));
  }, []);

  const filteredActivities = activities.filter(act =>
    (act.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (act.status || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
    (act.description || "").toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="row">
      {filteredActivities.map(act => (
        <div key={act.id} className="col-md-4 mb-3">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">{act.name}</h5>
              <p className="card-text"><strong>Status:</strong> {act.status}</p>
              <p className="card-text"><strong>Description:</strong> {act.description}</p>
              <p className="card-text"><strong>Timestamp:</strong> {act.timestamp ? new Date(act.timestamp).toLocaleString() : ""}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ActivityCards;