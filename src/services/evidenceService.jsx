import api from "../api/axios";

export const uploadEvidence =
async (findingId, file) => {

    const formData =
        new FormData();

    formData.append(
        "file",
        file
    );

    const response =
        await api.post(
            `/evidence/upload/${findingId}`,
            formData,
            {
                headers: {
                    "Content-Type":
                        "multipart/form-data"
                }
            }
        );

    return response.data;
};

export const getEvidenceByFinding =
async (findingId) => {

    const response =
        await api.get(
            `/evidence/finding/${findingId}`
        );

    return response.data;
};

export const downloadEvidence = async (
    evidenceId,
    fileName
) => {

    const response = await api.get(
        `/evidence/download/${evidenceId}`,
        {
            responseType: "blob"
        }
    );

    const url =
        window.URL.createObjectURL(
            new Blob([response.data])
        );

    const link =
        document.createElement("a");

    link.href = url;

    link.setAttribute(
        "download",
        fileName
    );

    document.body.appendChild(link);

    link.click();

    link.remove();
};