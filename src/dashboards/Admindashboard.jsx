import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getAdminDashboard } from "../services/dashboardService";
import { useNavigate } from "react-router-dom";

function Admindashboard() {
  const navigate=useNavigate();
  const [dashboardData, setDashboardData] =
    useState(null);

  useEffect(() => {

    const loadDashboard = async () => {
      try {

        const data =
          await getAdminDashboard();

        setDashboardData(data);

      } catch (error) {

        console.log(error);

      }
    };

    loadDashboard();

  }, []);
  const logout=()=>{
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    navigate("/login")
  }

  if (!dashboardData) {
    return (
      <DashboardLayout>
        <h2>Loading...</h2>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <h1>Admin Dashboard</h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px",
        }}
      >

        <div className="card">
          <h3>Total Users</h3>
          <h2>
            {dashboardData.totalusers}
          </h2>
        </div>

        <div className="card">
          <h3>Total Audits</h3>
          <h2>
            {dashboardData.totalaudits}
          </h2>
        </div>

        <div className="card">
          <h3>Total Findings</h3>
          <h2>
            {dashboardData.totalfindings}
          </h2>
        </div>

        <div className="card">
          <h3>Total Actions</h3>
          <h2>
            {dashboardData.totalActions}
          </h2>
        </div>
     <button onClick={logout}>logout</button>
     <button
 onClick={() =>
 navigate("/audit/create")
}
>
 Create Audit
</button>
      </div>

    </DashboardLayout>
  );
}

export default Admindashboard;