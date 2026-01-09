import React, { useState } from "react";
import CameraGPS from "../../components/CameraGPS";
import {
  sites,
  engineers,
  contractors,
  labours,
  skills,
} from "../../data/dummyMasters";

const SAVED_KEY = "TIMEIN_SAVED";

function TimeInTab({ onSuccess }) {
  const [formData, setFormData] = useState({
    siteId: "",
    engineerId: "",
    contractorId: "",
    labourId: "",
    skill: "",
    date: new Date().toISOString().split("T")[0],
    photo: null,
    gps: null,
  });

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  /* ---------- Camera Capture ---------- */
  const handleCapture = ({ photos, gps }) => {
    setFormData((prev) => ({
      ...prev,
      photo: photos?.[0] || null,
      gps,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* ---------- Submit ---------- */
  const handleSubmit = () => {
    if (saving) return;

    if (
      !formData.siteId ||
      !formData.engineerId ||
      !formData.contractorId ||
      !formData.labourId ||
      !formData.skill
    ) {
      setError("Please fill all mandatory fields");
      return;
    }

    if (!formData.photo) {
      setError("Photo is mandatory");
      return;
    }

    if (!formData.gps) {
      setError("GPS not captured");
      return;
    }

    setSaving(true);

    const saved = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");

    const exists = saved.find(
      (s) => s.labourId === formData.labourId && s.date === formData.date
    );

    if (exists) {
      setError("Time-In already done for this labour today");
      setSaving(false);
      onSuccess();
      return;
    }

    const payload = {
      ...formData,
      inTime: new Date().toLocaleTimeString(), // ⏱️ capture at save time
      id: "LT-" + Date.now(),
      offline: !navigator.onLine,
    };

    saved.push(payload);
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));

    setError("");
    setSaving(false);

    // clear form for next entry
    setFormData((prev) => ({
      ...prev,
      siteId: "",
      engineerId: "",
      contractorId: "",
      labourId: "",
      skill: "",
      photo: null,
      gps: null,
    }));

    console.log("TIME IN SAVED", payload);
    onSuccess();
  };

  return (
    <div>
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Date */}
      <div className="mb-2">
        <label>Date</label>
        <input type="date" value={formData.date} disabled className="form-control" />
      </div>

      {/* Site */}
      <div className="mb-2">
        <label>Site</label>
        <select
          name="siteId"
          value={formData.siteId}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Select Site</option>
          {sites.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>

      {/* Engineer */}
      <div className="mb-2">
        <label>Site Engineer</label>
        <select
          name="engineerId"
          value={formData.engineerId}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Select Engineer</option>
          {engineers.map((e) => (
            <option key={e.id} value={e.id}>
              {e.name}
            </option>
          ))}
        </select>
      </div>

      {/* Contractor */}
      <div className="mb-2">
        <label>Contractor</label>
        <select
          name="contractorId"
          value={formData.contractorId}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Select Contractor</option>
          {contractors.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {/* Labour */}
      <div className="mb-2">
        <label>Labour</label>
        <select
          name="labourId"
          value={formData.labourId}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Select Labour</option>
          {labours.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name}
            </option>
          ))}
        </select>
      </div>

      {/* Skill */}
      <div className="mb-2">
        <label>Skill</label>
        <select
          name="skill"
          value={formData.skill}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Select Skill</option>
          {skills.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* In Time (Preview only) */}
      <div className="mb-2">
        <label>In Time</label>
        <input
          type="text"
          value={new Date().toLocaleTimeString()}
          disabled
          className="form-control"
        />
      </div>

      {/* Camera + GPS */}
      <CameraGPS maxPhotos={2} onCapture={handleCapture} />

      <button
        className="btn btn-primary mt-3 w-100"
        disabled={saving}
        onClick={handleSubmit}
      >
        {saving ? "Saving..." : "Save Time In"}
      </button>
    </div>
  );
}

export default TimeInTab;
