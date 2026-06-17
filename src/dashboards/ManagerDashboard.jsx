
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getManagerDashboard } from "../services/managerService";
import DashboardLayout from "../layouts/DashboardLayout";
import "../styles/manager.css";

function ManagerDashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] =
        useState(null);

    useEffect(() => {

        const loadDashboard =
            async () => {

                const data =
                    await getManagerDashboard();

                setDashboard(data);
            };

        loadDashboard();

    }, []);

    const logout = () => {

        localStorage.removeItem(
            "token"
        );

        localStorage.removeItem(
            "role"
        );

        navigate("/login");
    };

    if (!dashboard)
        return <h2>Loading...</h2>;

    return (

        <DashboardLayout>

            <div className="manager-container">

                <h1 className="manager-title">
                    Manager Dashboard
                </h1>

                <div className="stats-grid">

                    <div className="manager-card">
                        <h2>
                            {
                                dashboard.plannedAudits
                            }
                        </h2>

                        <p>
                            Planned Audits
                        </p>
                    </div>

                    <div className="manager-card">
                        <h2>
                            {
                                dashboard.assignedAudits
                            }
                        </h2>

                        <p>
                            Assigned Audits
                        </p>
                    </div>

                    <div className="manager-card">
                        <h2>
                            {
                                dashboard.submittedAudits
                            }
                        </h2>

                        <p>
                            Submitted Audits
                        </p>
                    </div>

                    <div className="manager-card">
                        <h2>
                            {
                                dashboard.approvedAudits
                            }
                        </h2>

                        <p>
                            Approved Audits
                        </p>
                    </div>

                    <div className="manager-card">
                        <h2>
                            {
                                dashboard.rejectedAudits
                            }
                        </h2>

                        <p>
                            Rejected Audits
                        </p>
                    </div>

                </div>

                <div className="manager-actions">

                    <button
                        onClick={() =>
                            navigate(
                                "/submitted-audits"
                            )
                        }
                    >
                        Submitted Audits
                    </button>

                    <button
                        onClick={() =>
                            navigate(
                                "/action/create"
                            )
                        }
                    >
                        Create Action
                    </button>

                    <button
                        onClick={() =>
                            navigate(
                                "/audits"
                            )
                        }
                    >
                        All Audits
                    </button>

                    <button
                        onClick={
                            logout
                        }
                    >
                        Logout
                    </button>

                </div>

            </div>

        </DashboardLayout>
    );
}

export default ManagerDashboard;
