import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyAudits } from "../services/auditService";
import DashboardLayout from "../layouts/DashboardLayout";

function Auditordashboard() {

    const [audits, setAudits] =
        useState([]);

    const navigate =
        useNavigate();

    useEffect(() => {

        const loadAudits =
            async () => {

                try {

                    const data =
                        await getMyAudits();

                    setAudits(data);

                } catch (error) {

                    console.log(error);
                }
            };

        loadAudits();

    }, []);
    const logout=()=>{
        localStorage.removeItem("token")
        localStorage.removeItem("role")
        navigate("/login")
      }

    return (
     <DashboardLayout>
        <div>

            <h2>
                My Assigned Audits
            </h2>

            <table border="1">

                <thead>

                    <tr>

                        <th>
                            Audit Code
                        </th>

                        <th>
                            Audit Name
                        </th>

                        <th>
                            Status
                        </th>

                        <th>
                            Action
                        </th>

                    </tr>

                </thead>

                <tbody>

                    {
                        audits.map(
                            (audit) => (

                                <tr
                                    key={
                                        audit.id
                                    }
                                >

                                    <td>
                                        {
                                            audit.auditCode
                                        }
                                    </td>

                                    <td>
                                        {
                                            audit.auditName
                                        }
                                    </td>

                                    <td>
                                        {
                                            audit.status
                                        }
                                    </td>

                                    <td>

                                        <button
                                            onClick={() =>
                                                navigate(
                                                    `/audit/${audit.id}`
                                                )
                                            }
                                        >
                                            Open
                                        </button>

                                    </td>

                                </tr>
                            )
                        )
                    }

                </tbody>
                
            </table>
            <button onClick={logout}>logout</button>
        </div>
        </DashboardLayout>
    );
}

export default Auditordashboard;