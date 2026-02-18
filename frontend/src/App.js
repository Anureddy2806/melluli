import React, { useState } from "react";
import ActivityTable from "./components/ActivityTable";
import AddActivityForm from "./components/AddActivityForm";
import SearchBar from "./components/SearchBar";
import Navbar from "./components/NavBar";
import ActivityCards from "./components/ActivityCards"; // card view

function App() {
  const [refresh, setRefresh] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("table"); // track active tab

  const handleActivityChanged = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="App">
      <Navbar />

      <div className="container mt-4">
        <h1 className="mb-4 text-center">Activity Tracker Dashboard</h1>

        {/* Add Activity Form */}
        <div className="mb-4">
          <AddActivityForm onActivityAdded={handleActivityChanged} />
        </div>

        {/* Search Bar */}
        <div className="mb-4">
          <SearchBar onSearch={setSearchTerm} />
        </div>

        {/* Bootstrap Tabs */}
        <ul className="nav nav-tabs mb-3">
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "table" ? "active" : ""}`}
              onClick={() => setActiveTab("table")}
            >
              Table View
            </button>
          </li>
          <li className="nav-item">
            <button
              className={`nav-link ${activeTab === "cards" ? "active" : ""}`}
              onClick={() => setActiveTab("cards")}
            >
              Card View
            </button>
          </li>
        </ul>

        {/* Conditional Rendering */}
        {activeTab === "table" ? (
          <ActivityTable
            key={refresh}
            searchTerm={searchTerm}
            onDeleted={handleActivityChanged}
          />
        ) : (
          <ActivityCards searchTerm={searchTerm} />
        )}
      </div>
    </div>
  );
}

export default App;