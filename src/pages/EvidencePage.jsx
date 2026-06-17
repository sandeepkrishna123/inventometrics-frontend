import { useEffect, useState }
from "react";

import { useParams }
from "react-router-dom";

import {
    uploadEvidence,
    getEvidenceByFinding,
    downloadEvidence
}
from "../services/evidenceService";

function EvidencePage() {

    const { findingId } =
        useParams();

    const [file, setFile] =
        useState(null);

    const [evidence, setEvidence] =
        useState([]);

    const loadEvidence =
        async () => {

            const data =
                await getEvidenceByFinding(
                    findingId
                );

            setEvidence(data);
        };

    useEffect(() => {

        loadEvidence();

    }, []);

    const handleUpload =
        async () => {

            await uploadEvidence(
                findingId,
                file
            );

            alert(
                "Uploaded Successfully"
            );

            loadEvidence();
        };

    return (

        <div>

            <h2>
                Evidence
            </h2>

            <input
                type="file"
                onChange={(e) =>
                    setFile(
                        e.target.files[0]
                    )
                }
            />

            <button
                onClick={
                    handleUpload
                }
            >
                Upload
            </button>

            <hr />

            {
                evidence.map(
                    (ev) => (

                        <div
                            key={ev.id}
                        >

                            <p>
                                {
                                    ev.fileName
                                }
                            </p>

                            <button
    onClick={() =>
        downloadEvidence(
            ev.id,
            ev.fileName
        )
    }
>
    Download
</button>

                        </div>
                    )
                )
            }

        </div>
    );
}

export default EvidencePage;