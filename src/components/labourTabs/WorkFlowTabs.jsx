import { useState } from "react";

import WorkAllocationTab from "./WorkAllocationTab";
import TimeInTab from "./TimeInTab";
import CompletionTab from "./CompletionTab";
import TimeOutTab from "./TimeOutTab";
import QCTab from "./QCTab"; // <-- QC TAB

function WorkFlowTabs() {
  const [activeTab, setActiveTab] = useState("work");
  const [targetQty, setTargetQty] = useState(0);

  return (
    <div>
      {/* -------- TAB HEADER (OPTIONAL) -------- */}
      <div className="mb-3">
        <strong>Current Step:</strong> {activeTab.toUpperCase()}
      </div>

      {/* -------- WORK ALLOCATION -------- */}
      {activeTab === "work" && (
        <WorkAllocationTab
          onSuccess={(data) => {
            setTargetQty(data.targetQty);
            setActiveTab("timein");
          }}
        />
      )}

      {/* -------- TIME IN -------- */}
      {activeTab === "timein" && (
        <TimeInTab
          onSuccess={() => setActiveTab("completion")}
        />
      )}

      {/* -------- COMPLETION -------- */}
      {activeTab === "completion" && (
        <CompletionTab
          targetQty={targetQty}
          onSuccess={() => setActiveTab("timeout")}
        />
      )}

      {/* -------- TIME OUT -------- */}
      {activeTab === "timeout" && (
        <TimeOutTab
          onSuccess={() => setActiveTab("qc")}
        />
      )}

      {/* -------- QC TAB -------- */}
      {activeTab === "qc" && (
        <QCTab />
      )}
    </div>
  );
}

export default WorkFlowTabs;
