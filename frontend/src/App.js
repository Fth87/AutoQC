import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "@/layouts/AppLayout";
import Dashboard from "@/pages/Dashboard";
import BoxStatus from "@/pages/BoxStatus";
import DefectHistory from "@/pages/DefectHistory";
import Analytics from "@/pages/Analytics";
import Traceability from "@/pages/Traceability";
import Reports from "@/pages/Reports";
import Alerts from "@/pages/Alerts";
import Settings from "@/pages/Settings";
import { Toaster } from "sonner";

function App() {
  useEffect(() => {
    document.title = "AutoQC — Central Monitoring";
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/box-status" element={<BoxStatus />} />
            <Route path="/defect-history" element={<DefectHistory />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/traceability" element={<Traceability />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/alerts" element={<Alerts />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
}

export default App;
