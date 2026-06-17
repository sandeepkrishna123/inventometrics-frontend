import api from '../api/axios';

export const getAudits=async(page=0,size=10)=>{
    const response=await api.get(
        `/audit?page=${page}&size=${size}`
    );
    return response.data;
};
export const getAuditDetails=async(auditId)=>{
const response=await api.get(`/audit/${auditId}`);
return response.data;
};
export const createAudit=async(auditData)=>{
const response=await api.post("/audit",auditData);
return response.data;
};
export const assignAuditor = async (
    auditId,
    auditorId
) => {

    const response =
        await api.put(
            `/audit/${auditId}/assign/${auditorId}`
        );

    return response.data;
};

export const getMyAudits=async()=>{
    const response=await api.get("/audit/my-audits");
    return response.data;
};

export const submittedAudits=async(auditId)=>{
    const response=await api.put(`/audit/${auditId}/submit`);
    return response.data;
};
export const getSubmittedAudits = async () => {

    const response =
        await api.get(
            "/audit/submitted"
        );

    return response.data;
};
export const approveAudit =
    async (auditId) => {

        const response =
            await api.put(
                `/audit/${auditId}/approve`
            );

        return response.data;
};

export const rejectAudit =
    async (auditId) => {

        const response =
            await api.put(
                `/audit/${auditId}/reject`
            );

        return response.data;
};
export const getAllAudits=async()=>{
    const response=await api.get("/audit/all");
    return response.data;
};