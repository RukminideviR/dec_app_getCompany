import { useState } from "react";

/* =========================
   REAL WORLD MASTER DATA
========================= */

// Project Structure
const blocks = [
  { id: 1, name: "Tower A" },
  { id: 2, name: "Tower B" }
];

const phases = [
  { id: 1, name: "Structure", type: "STRUCTURE" },
  { id: 2, name: "Finishing", type: "FINISHING" },
  { id: 3, name: "External", type: "EXTERNAL" }
];

const floors = [
  { id: 1, name: "Ground Floor" },
  { id: 2, name: "First Floor" }
];

const rooms = [
  { id: 1, name: "Living Room" },
  { id: 2, name: "Bedroom" }
];

const natures = [
  { id: 1, name: "Masonry" },
  { id: 2, name: "Plastering" },
  { id: 3, name: "Painting" }
];

// Contract BOQ (Rate comes only from contract)
const workCodes = [
  { code: "BRK-001", name: "Brick Work 230mm", rate: 550 },
  { code: "PL-002", name: "Internal Plaster 12mm", rate: 120 },
  { code: "PT-003", name: "Internal Painting", rate: 45 }
];

function WorkAllocationTab({ onSuccess }) {
  const [formData, setFormData] = useState({
    blockId: "",
    phaseId: "",
    grid: "",
    floorId: "",
    roomId: "",
    natureId: "",
    workCode: "",
    targetQty: "",
    rate: 0,
    amount: 0
  });

  const [error, setError] = useState("");

  /* =========================
     PHASE BASED LOGIC
  ========================= */
  const selectedPhase = phases.find(
    p => p.id === Number(formData.phaseId)
  );

  const isFloorEnabled = selectedPhase?.type === "STRUCTURE";
  const isRoomEnabled = selectedPhase?.type === "FINISHING";

  /* =========================
     HANDLE CHANGE (SAFE)
  ========================= */
  const handleChange = e => {
    const { name, value } = e.target;

    setFormData(prev => {
      let updated = { ...prev, [name]: value };

      // Reset dependent fields when phase changes
      if (name === "phaseId") {
        updated.floorId = "";
        updated.roomId = "";
      }

      // Update rate & amount from contract only
      if (name === "workCode" || name === "targetQty") {
        const work = workCodes.find(w => w.code === updated.workCode);
        const rate = work ? work.rate : 0;
        updated.rate = rate;
        updated.amount = rate * Number(updated.targetQty || 0);
      }

      return updated;
    });
  };

  /* =========================
     SUBMIT
  ========================= */
  const handleSubmit = () => {
    if (
      !formData.blockId ||
      !formData.phaseId ||
      !formData.natureId ||
      !formData.workCode ||
      !formData.targetQty
    ) {
      setError("Please fill all mandatory fields");
      return;
    }

    if (isFloorEnabled && !formData.floorId) {
      setError("Floor is mandatory for Structure phase");
      return;
    }

    if (isRoomEnabled && !formData.roomId) {
      setError("Room is mandatory for Finishing phase");
      return;
    }

    if (Number(formData.targetQty) <= 0) {
      setError("Target quantity must be greater than zero");
      return;
    }

    setError("");

    // 🔴 REAL API CALL WILL COME HERE
    console.log("WORK ALLOCATION SAVED:", formData);

    // Move to Completion Tab
    onSuccess(formData);
  };

  return (
    <div>
      {error && <div className="alert alert-danger">{error}</div>}

      {/* Block */}
      <label>Block / Building *</label>
      <select
        name="blockId"
        value={formData.blockId}
        onChange={handleChange}
        className="form-control mb-2"
      >
        <option value="">Select Block</option>
        {blocks.map(b => (
          <option key={b.id} value={b.id}>{b.name}</option>
        ))}
      </select>

      {/* Phase */}
      <label>Phase *</label>
      <select
        name="phaseId"
        value={formData.phaseId}
        onChange={handleChange}
        className="form-control mb-2"
      >
        <option value="">Select Phase</option>
        {phases.map(p => (
          <option key={p.id} value={p.id}>{p.name}</option>
        ))}
      </select>

      {/* Grid */}
      <label>Grid</label>
      <input
        type="text"
        name="grid"
        value={formData.grid}
        onChange={handleChange}
        className="form-control mb-2"
      />

      {/* Floor */}
      <label>Location / Floor</label>
      <select
        name="floorId"
        value={formData.floorId}
        onChange={handleChange}
        disabled={!isFloorEnabled}
        className="form-control mb-2"
      >
        <option value="">Select Floor</option>
        {floors.map(f => (
          <option key={f.id} value={f.id}>{f.name}</option>
        ))}
      </select>

      {/* Room */}
      <label>Room</label>
      <select
        name="roomId"
        value={formData.roomId}
        onChange={handleChange}
        disabled={!isRoomEnabled}
        className="form-control mb-2"
      >
        <option value="">Select Room</option>
        {rooms.map(r => (
          <option key={r.id} value={r.id}>{r.name}</option>
        ))}
      </select>

      {/* Nature */}
      <label>Nature of Work *</label>
      <select
        name="natureId"
        value={formData.natureId}
        onChange={handleChange}
        className="form-control mb-2"
      >
        <option value="">Select Nature</option>
        {natures.map(n => (
          <option key={n.id} value={n.id}>{n.name}</option>
        ))}
      </select>

      {/* Work Code */}
      <label>Work Code *</label>
      <select
        name="workCode"
        value={formData.workCode}
        onChange={handleChange}
        className="form-control mb-2"
      >
        <option value="">Select Work Code</option>
        {workCodes.map(w => (
          <option key={w.code} value={w.code}>
            {w.code} - {w.name}
          </option>
        ))}
      </select>

      {/* Target Quantity */}
      <label>Target Quantity *</label>
      <input
        type="number"
        name="targetQty"
        min="1"
        step="1"
        inputMode="numeric"
        value={formData.targetQty}
        onChange={handleChange}
        className="form-control mb-2"
      />

      {/* Rate */}
      <label>Rate (Contract)</label>
      <input
        type="number"
        value={formData.rate}
        disabled
        className="form-control mb-2"
      />

      {/* Amount */}
      <label>Amount</label>
      <input
        type="number"
        value={formData.amount}
        disabled
        className="form-control mb-3"
      />

      <button className="btn btn-primary w-100" onClick={handleSubmit}>
        Save & Go to Completion
      </button>
    </div>
  );
}

export default WorkAllocationTab;
