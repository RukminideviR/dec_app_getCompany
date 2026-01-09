import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CameraGPS from "../../components/CameraGPS";
import { qcExecutives } from "../../data/dummyMasters";

function QCTab({ completedQty }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    qcPhotos: [],
    qcExecutiveId: "",
    qcStatus: "",
    qcRemarks: "",
    approvedQty: 0,
    qcTime: new Date().toISOString(),
  });

  const [error, setError] = useState("");

  /* ---------- Camera ---------- */
  const handleCapture = ({ photos }) => {
    setFormData((prev) => ({
      ...prev,
      qcPhotos: photos || [],
    }));
  };

  /* ---------- Change ---------- */
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      approvedQty:
        name === "qcStatus" && value === "PASS" ? completedQty : prev.approvedQty,
    }));
  };

  /* ---------- Submit ---------- */
  const handleSubmit = () => {
    setError("");

    if (formData.qcPhotos.length === 0) {
      setError("At least one QC photo is mandatory");
      return;
    }

    if (!formData.qcExecutiveId) {
      setError("QC Executive selection is mandatory");
      return;
    }

    if (!formData.qcStatus) {
      setError("QC Status must be selected");
      return;
    }

    if (formData.qcStatus === "FAIL" && !formData.qcRemarks.trim()) {
      setError("QC Remarks are mandatory for FAIL status");
      return;
    }

    const payload = {
      ...formData,
      completedQty,
      id: "QC-" + Date.now(),
    };

    console.log("QC FINAL SUBMISSION:", payload);

    alert("QC Completed successfully.");

    navigate("/dashboard");
  };

  return (
    <div>
      {error && <div className="alert alert-danger">{error}</div>}

      {/* QC Photos */}
      <div className="mb-2">
        <label>
          QC Photos <span className="text-danger">*</span>
        </label>
        <CameraGPS maxPhotos={2} onCapture={handleCapture} />
      </div>

      {/* QC Executive */}
      <div className="mb-2">
        <label>
          QC Executive <span className="text-danger">*</span>
        </label>
        <select
          name="qcExecutiveId"
          value={formData.qcExecutiveId}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Select QC Executive</option>
          {qcExecutives.map((qc) => (
            <option key={qc.id} value={qc.id}>
              {qc.name}
            </option>
          ))}
        </select>
      </div>

      {/* QC Status */}
      <div className="mb-2">
        <label>
          QC Status <span className="text-danger">*</span>
        </label>
        <select
          name="qcStatus"
          value={formData.qcStatus}
          onChange={handleChange}
          className="form-control"
        >
          <option value="">Select Status</option>
          <option value="PASS">PASS</option>
          <option value="FAIL">FAIL</option>
        </select>
      </div>

      {/* Approved Quantity */}
      <div className="mb-2">
        <label>Approved Quantity</label>
        <input
          type="number"
          className="form-control"
          value={formData.approvedQty}
          disabled
        />
        <small className="text-muted">
          Completed Qty: {completedQty}
        </small>
      </div>

      {/* QC Remarks */}
      <div className="mb-2">
        <label>
          QC Remarks{" "}
          {formData.qcStatus === "FAIL" && (
            <span className="text-danger">*</span>
          )}
        </label>
        <textarea
          name="qcRemarks"
          value={formData.qcRemarks}
          onChange={handleChange}
          className="form-control"
        />
      </div>

      <button
        className="btn btn-success w-100 mt-2"
        onClick={handleSubmit}
      >
        Submit QC
      </button>
    </div>
  );
}

export default QCTab;
