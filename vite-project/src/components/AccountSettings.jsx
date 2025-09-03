import React, { useState } from "react";
import "../styles/MedPredict.css";

function AccountSettings() {
  const [profile] = useState({
    fullname: "Dr. Jane Smith",
    email: "jane.smith@stmarys.org",
    role: "Biomedical Engineer",
    department: "Clinical Engineering",
    bio: "",
  });

  const [org] = useState({
    organization: "St. Mary's Health",
    location: "San Diego, CA",
    timezone: "PST (UTC-8)",
    language: "English",
  });

  return (
    <div className="page">
      {/* Top tabs/buttons */}
      <div className="settings-tabs mb-4">
        <button className="settings-tab-btn active">General</button>
        <button className="settings-tab-btn">Notifications</button>
        <button className="btn-save">Save Changes</button>
        <button className="btn-cancel">Cancel</button>
      </div>

      {/* Profile & Organization Card */}
      <div className="card mb-4">
        <div className="card-inner">
          <div className="card-section">
            <div className="section-label mb-3">Profile Information</div>
            <label>Full Name</label>
            <input
              type="text"
              className="form-control"
              value={profile.fullname}
              readOnly
            />
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={profile.email}
              readOnly
            />
            <label>Role</label>
            <input
              type="text"
              className="form-control"
              value={profile.role}
              readOnly
            />
            <label>Department</label>
            <input
              type="text"
              className="form-control"
              value={profile.department}
              readOnly
            />
            <label>
              Bio <span className="input-desc">Optional</span>
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Short intro"
              value={profile.bio}
              readOnly
            />
          </div>
          <div className="card-section">
            <div className="section-label mb-3">Organization</div>
            <label>Organization</label>
            <input
              type="text"
              className="form-control"
              value={org.organization}
              readOnly
            />
            <label>Location</label>
            <input
              type="text"
              className="form-control"
              value={org.location}
              readOnly
            />
            <label>Time Zone</label>
            <input
              type="text"
              className="form-control"
              value={org.timezone}
              readOnly
            />
            <label>Language</label>
            <input
              type="text"
              className="form-control"
              value={org.language}
              readOnly
            />
          </div>
        </div>
      </div>

      {/* Danger Zone Card */}
      <div className="card danger-zone-card">
        <div className="section-label text-danger mb-2">Danger Zone</div>
        <span className="small text-muted mb-3 d-block">
          These actions are irreversible. Proceed with caution.
        </span>
        <button className="btn btn-outline-danger me-3">
          Deactivate Account
        </button>
        <button className="btn btn-danger">Delete Account</button>
      </div>
    </div>
  );
}

export default AccountSettings;
