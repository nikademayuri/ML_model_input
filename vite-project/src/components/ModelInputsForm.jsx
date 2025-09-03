import React, { useState } from "react";
import "./../styles/MedPredict.css";

const DEFAULT_INPUTS = {
  age_months: 36,
  usage_hours_per_day: 8,
  operational_hours: 12400,
  temperature_avg: 22,
  humidity: 48,
  vibration_level_avg: 0.35,
  voltage_fluctuation_pct: 3.1,
  error_count_24h: 5,
  last_repair_cost: 1250,
  device_type: "MRI",
};

function ModelInputsForm() {
  const [inputs, setInputs] = useState(DEFAULT_INPUTS);

  function handleChange(e) {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  }

  function handleReset() {
    setInputs(DEFAULT_INPUTS);
  }

  function handleClear() {
    setInputs({
      age_months: "",
      usage_hours_per_day: "",
      operational_hours: "",
      temperature_avg: "",
      humidity: "",
      vibration_level_avg: "",
      voltage_fluctuation_pct: "",
      error_count_24h: "",
      last_repair_cost: "",
      device_type: "",
    });
  }

  function handleSave() {
    alert("Inputs saved!");
  }

  function handleRunPrediction() {
    alert("Prediction requested!\n" + JSON.stringify(inputs, null, 2));
  }

  return (
    <div className="page">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="fw-bold">Home</h5>
        <div>
          <button className="btn btn-primary btn-sm me-2">Model Inputs</button>
          <button className="btn btn-primary btn-sm me-2" onClick={handleSave}>
            Save
          </button>
          <button
            className="btn btn-outline-secondary btn-sm"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>
      <div className="card p-4 rounded-4 shadow-sm">
        <h6 className="fw-bold mb-3">Model Input Configuration</h6>
        <small className="mb-2 d-block text-muted">
          Enter values to predict medical equipment failure. These inputs can be
          saved as defaults.
        </small>
        <form className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Age (months)</label>
            <input
              type="number"
              name="age_months"
              className="form-control"
              placeholder="e.g., 36"
              value={inputs.age_months}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Usage Hours/Day</label>
            <input
              type="number"
              name="usage_hours_per_day"
              className="form-control"
              placeholder="e.g., 8"
              value={inputs.usage_hours_per_day}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Operational Hours</label>
            <input
              type="number"
              name="operational_hours"
              className="form-control"
              placeholder="Total lifetime hours"
              value={inputs.operational_hours}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Temperature Avg (°C)</label>
            <input
              type="number"
              name="temperature_avg"
              className="form-control"
              placeholder="Past 7 days average"
              value={inputs.temperature_avg}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Humidity (%)</label>
            <input
              type="number"
              name="humidity"
              className="form-control"
              placeholder="Typical range 30-60"
              value={inputs.humidity}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Vibration Level Avg</label>
            <input
              type="number"
              name="vibration_level_avg"
              className="form-control"
              placeholder="RMS"
              value={inputs.vibration_level_avg}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Voltage Fluctuation (%)</label>
            <input
              type="number"
              name="voltage_fluctuation_pct"
              className="form-control"
              placeholder="Std dev as %"
              value={inputs.voltage_fluctuation_pct}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Error Count (24h)</label>
            <input
              type="number"
              name="error_count_24h"
              className="form-control"
              placeholder="Number of errors"
              value={inputs.error_count_24h}
              onChange={handleChange}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Last Repair Cost ($)</label>
            <input
              type="number"
              name="last_repair_cost"
              className="form-control"
              placeholder="Most recent"
              value={inputs.last_repair_cost}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Device Type</label>
            <select
              name="device_type"
              className="form-control"
              value={inputs.device_type}
              onChange={handleChange}
            >
              <option value="">Select Device Type</option>
              <option value="MRI">MRI</option>
              <option value="Ultrasound">Ultrasound</option>
              <option value="Ventilator">Ventilator</option>
              <option value="X-ray">X-ray</option>
              <option value="Dialysis">Dialysis</option>
            </select>
          </div>
        </form>
        <div className="d-flex justify-content-end gap-2 mt-4">
          <button
            className="btn btn-outline-secondary"
            type="button"
            onClick={handleClear}
          >
            Clear
          </button>
          <button
            className="btn btn-primary"
            type="button"
            onClick={handleRunPrediction}
          >
            Run Prediction
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModelInputsForm;
