import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Register from "./pages/Register";
import Login from "./pages/Login";
import Admindashboard from "./dashboards/Admindashboard";
import AuditList from "./pages/AuditList";
import ProtectedRoute from "./components/ProtectedRoute";
import AuditDetails from "./pages/AuditDetails";
import CreateFinding from "./pages/CreateFinding";
import CreateAudit from "./pages/CreateAudit";
import AssignAuditor from "./pages/AssignAuditor";
import Auditordashboard from "./dashboards/Auditordashboard";
import SubmittedAudits from "./pages/SubmittedAudits";
import EvidencePage from "./pages/EvidencePage";
import MyActions from "./pages/MyActions";
import ManagerDashboard from "./dashboards/ManagerDashboard";
import CreateAction from "./pages/CreateAction";
import "./styles/global.css";
import "./styles/dashboard.css";
import "./styles/forms-tables.css";
import Home from "./pages/Home";
function App() {
  return (
    <BrowserRouter>
      <Routes>
      <Route
    path="/"
    element={<Home />}
/>
        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/login"
          element={<Login />}
        />
        <Route
          path="/admin-dashboard"
          element={
          <ProtectedRoute allowedRoles={[
            "ADMIN"
           ]}>
          <Admindashboard />
          </ProtectedRoute>}
        />
        <Route path="/audits" element={
          <ProtectedRoute allowedRoles={["ADMIN","MANAGER"]}>
          <AuditList/>
          </ProtectedRoute>
          }></Route>
          <Route
path="/audit/:auditId"
element={<AuditDetails />}
/>
<Route
    path="/audit/:auditId/finding/create"
    element={<CreateFinding />}
/>
<Route path="/audit/create" element={<CreateAudit/>}></Route>
<Route
    path="/audit/:auditId/assign"
    element={<AssignAuditor />}
/>
<Route path="/auditor-dashboard" element={<ProtectedRoute allowedRoles={[
    "AUDITOR"
   ]}><Auditordashboard/></ProtectedRoute>}
></Route>    
<Route
    path="/submitted-audits"
    element={<SubmittedAudits />}
/>
<Route
    path="/finding/:findingId/evidence"
    element={<EvidencePage />}
/>
<Route path="/my-actions" element={<ProtectedRoute allowedRoles={[
    "AUDITOR",
    "MANAGER"
   ]}><MyActions/></ProtectedRoute>}>

</Route>
<Route path="/manager-dashboard" element={<ProtectedRoute allowedRoles={[
    "ADMIN","MANAGER"
   ]}><ManagerDashboard/></ProtectedRoute>}></Route>
<Route
    path="/action/create"
    element={
        <ProtectedRoute allowedRoles={["MANAGER","ADMIN"]}>
            <CreateAction />
        </ProtectedRoute>
    }
/>
  </Routes>
    </BrowserRouter>
  );
}

export default App;
