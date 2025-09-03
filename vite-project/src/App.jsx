import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import ModelInputsForm from "./components/ModelInputsForm";
import AccountSettings from "./components/AccountSettings";
import "bootstrap/dist/css/bootstrap.min.css";
import "./styles/MedPredict.css";

function App() {
  return (
    <Router>
      <div className="d-flex bg-app">
        <Sidebar />
        <div className="content-area flex-grow-1">
          <Routes>
            <Route path="/" element={<ModelInputsForm />} />
            <Route path="/settings" element={<AccountSettings />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
