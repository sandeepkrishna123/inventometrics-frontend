import { useEffect, useState } from "react";
import { getAudits } from "../services/auditService";
import { useNavigate } from "react-router-dom";

function AuditList() {
    const navigate=useNavigate();
  const [audits, setAudits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAudits();
  }, []);

  const loadAudits = async () => {
    try {
      const response = await getAudits();

      setAudits(response.content);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>Audit List</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Audit Code</th>
            <th>Audit Name</th>
            <th>Status</th>
            <th>Due Date</th>
            <th>Assigned Auditor</th>
            <th>Created By</th>
            <th>checkdetails/assignauditor</th>
          </tr>
        </thead>

        <tbody>
          {audits.map((audit) => (
            <tr key={audit.id} >
              <td>{audit.id}</td>
              <td>{audit.auditCode}</td>
              <td>{audit.auditName}</td>
              <td>{audit.status}</td>
              <td>{audit.dueDate}</td>
              <td>{audit.assignedAuditor || "Not Assigned"}</td>
              <td>{audit.createdBy}</td>
            
              <td>
        <button
          onClick={() =>
            navigate(`/audit/${audit.id}`)
          }
        >
          View Details
        </button>
        {
    audit.assignedAuditor === "Not Assigned" ? (

        <button
            onClick={() =>
                navigate(
                    `/audit/${audit.id}/assign`
                )
            }
        >
            Assign Auditor
        </button>

    ) : (

        <button disabled>
            Assigned
        </button>

    )
}
      </td>
            </tr>
          ))}
          
        </tbody>
      </table>
    </div>
  );
}

export default AuditList;