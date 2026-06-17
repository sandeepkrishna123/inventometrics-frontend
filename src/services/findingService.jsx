import api from '../api/axios';

export const getFindingsByAudit = async (auditId) => {
    const response = await api.get(
      `/findings/audit/${auditId}`
    );
  
    return response.data;
  };
  export const createFinding=async(findingData)=>{
    const response=await api.post(
        "/findings",findingData
    );
    return response.data;
  };