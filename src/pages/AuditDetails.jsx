import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getAuditDetails } from "../services/auditService";
import { getFindingsByAudit } from "../services/findingService";
import { submittedAudits } from "../services/auditService";
import {
    approveAudit,
    rejectAudit
}
from "../services/auditService";

function AuditDetails() {

    const { auditId } = useParams();
    const role=localStorage.getItem("role");

    const [audit, setAudit] = useState(null);
    const [findings, setFindings] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {

        loadAudit();
        loadFindings();

    }, [auditId]);
    const handleSubmitAudit =
    async () => {

        try {

            await submittedAudits(
                auditId
            );

            alert(
                "Audit Submitted"
            );

            window.location.reload();

        } catch (error) {

            console.log(error);
        }
    };

    const loadAudit = async () => {

        try {

            const data =
                await getAuditDetails(auditId);

            setAudit(data);

        } catch (error) {

            console.log(error);
        }
    };

    const loadFindings = async () => {

        try {

            const data =
                await getFindingsByAudit(auditId);

            setFindings(data);

        } catch (error) {

            console.log(error);
        }
    };
    const handleApprove =
async () => {

    await approveAudit(
        auditId
    );

    alert(
        "Audit Approved"
    );

    window.location.reload();
};

const handleReject =
async () => {

    await rejectAudit(
        auditId
    );

    alert(
        "Audit Rejected"
    );

    window.location.reload();
};

    if (!audit) {

        return <h2>Loading...</h2>;
    }

    return (

        <div>

            <h2>Audit Details</h2>

            <p>
                <strong>Audit Code:</strong>
                {" "}
                {audit.auditCode}
            </p>

            <p>
                <strong>Audit Name:</strong>
                {" "}
                {audit.auditName}
            </p>

            <p>
                <strong>Description:</strong>
                {" "}
                {audit.description}
            </p>

            <p>
                <strong>Status:</strong>
                {" "}
                {audit.status}
            </p>

            <p>
                <strong>Due Date:</strong>
                {" "}
                {audit.dueDate}
            </p>

            <hr />

            <h2>Findings</h2>

            <button
                onClick={() =>
                    navigate(
                        `/audit/${auditId}/finding/create`
                    )
                }
            >
                Create Finding
            </button>
            {
audit.status === "IN_PROGRESS" && (

<button
    onClick={
        handleSubmitAudit
    }
>
    Submit Audit
</button>


)

}

            {findings.length === 0 ? (

                <p>No Findings Available</p>

            ) : (

                findings.map((finding) => (

                    <div
                        key={finding.id}
                        style={{
                            border: "1px solid gray",
                            padding: "10px",
                            marginTop: "10px"
                        }}
                    >

                        <h3>{finding.title}</h3>

                        <p>
                            <strong>Severity:</strong>
                            {" "}
                            {finding.severity}
                        </p>

                        <p>
                            <strong>Observation:</strong>
                            {" "}
                            {finding.observation}
                        </p>

                        <p>
                            <strong>Recommendation:</strong>
                            {" "}
                            {finding.recommendation}
                        </p>
                        <button
                        onClick={() =>
                            navigate(
                                `/finding/${finding.id}/evidence`
                            )
                        }
                    >
                        Evidence
                    </button>

                    </div>

                ))
            )}
            


            {
audit.status?.trim().toUpperCase() === "SUBMITTED" && (
    <div>
        <button onClick={handleApprove}>
            Approve
        </button>

        <button onClick={handleReject}>
            Reject
        </button>
    </div>
)
}

            </div>
    );
}

export default AuditDetails;