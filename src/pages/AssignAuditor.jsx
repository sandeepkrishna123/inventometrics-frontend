import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAuditors } from "../services/userService";
import { assignAuditor } from "../services/auditService";

function AssignAuditor() {

    const { auditId } = useParams();

    const [auditors, setAuditors] = useState([]);
    const [auditorId, setAuditorId] = useState("");

    useEffect(() => {

        const loadAuditors = async () => {

            try {

                const data =
                    await getAuditors();

                setAuditors(data);

            } catch (error) {

                console.log(error);
            }
        };

        loadAuditors();

    }, []);

    const handleAssign = async () => {

        try {

            await assignAuditor(
                auditId,
                auditorId
            );

            alert(
                "Auditor Assigned Successfully"
            );

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div>

            <h2>Assign Auditor</h2>

            <select
                value={auditorId}
                onChange={(e) =>
                    setAuditorId(
                        e.target.value
                    )
                }
            >

                <option value="">
                    Select Auditor
                </option>

                {
                    auditors.map(
                        (auditor) => (
                            <option
                                key={auditor.id}
                                value={auditor.id}
                            >
                                {auditor.name}
                            </option>
                        )
                    )
                }

            </select>

            <button
                onClick={handleAssign}
            >
                Assign
            </button>

        </div>
    );
}

export default AssignAuditor;