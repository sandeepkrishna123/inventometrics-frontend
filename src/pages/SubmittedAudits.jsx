import { useEffect, useState } from "react";
import { getSubmittedAudits }
from "../services/auditService";
import { useNavigate }
from "react-router-dom";

function SubmittedAudits() {

    const [audits, setAudits] =
        useState([]);

    const navigate =
        useNavigate();

    useEffect(() => {

        loadAudits();

    }, []);

    const loadAudits =
        async () => {

            try {

                const data =
                    await getSubmittedAudits();

                setAudits(data);

            } catch (error) {

                console.log(error);
            }
        };

    return (

        <div>

            <h2>
                Submitted Audits
            </h2>

            <table border="1">

                <thead>

                    <tr>

                        <th>Code</th>
                        <th>Name</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        audits.map(
                            audit => (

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
                                            Review
                                        </button>

                                    </td>

                                </tr>
                            )
                        )
                    }

                </tbody>

            </table>

        </div>
    );
}

export default SubmittedAudits;