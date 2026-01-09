import { useState } from "react";
import CameraGPS from "../../components/CameraGPS";
import { engineers } from "../../data/dummyMasters";

function TimeOutTab({ onSuccess }) {
  const [formData, setFormData] = useState({
    outTime: new Date().toISOString(), // store ISO
    photo: null, // base64
    gps: null,
    engineerId: "",
  });

  const [error, setError] = useState("");

  /* ---------- Camera + GPS ---------- */
  const handleCapture = ({ photos, gps }) => {
    setFormData((prev) => ({
      ...prev,
      photo: photos?.[0] || null, // only 1 photo required
      gps,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /* ---------- Submit ---------- */
  const handleSubmit = () => {
    setError("");

    if (!formData.photo) {
      setError("Photo is mandatory");
      return;
    }

    if (!formData.gps?.lat || !formData.gps?.lng) {
      setError("GPS is still fetching. Please wait a few seconds.");
      return;
    }
    

    if (!formData.engineerId) {
      setError("Site Engineer confirmation is required");
      return;
    }

    const payload = {
      ...formData,
      id: "TO-" + Date.now(),
      offline: !navigator.onLine,
    };

    console.log("TIME OUT SAVED", payload);

    onSuccess(); // ➜ Move to QC Tab
  };

  return (
    <div>
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Out Time */}
      <div className="mb-2">
        <label>Out Time</label>
        <input
          type="text"
          className="form-control"
          disabled
          value={new Date(formData.outTime).toLocaleTimeString()}
        />
      </div>

      {/* Photo + GPS */}
      <div className="mb-2">
        <label>
          Photo Out <span className="text-danger">*</span>
        </label>
        <CameraGPS maxPhotos={1} onCapture={handleCapture} />
      </div>

      {/* Engineer Confirmation */}
      <div className="mb-2">
        <label>
          Site Engineer Confirmation <span className="text-danger">*</span>
        </label>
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

      <button className="btn btn-primary w-100 mt-2" onClick={handleSubmit}>
        Confirm Time Out
      </button>
    </div>
  );
}

export default TimeOutTab;
