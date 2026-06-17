
import api from '../api/axios';
export const createAction=async(data)=>{
    const response=await api.post("/actions",data);
    return response.data;
};
export const getMyActions=async()=>{
    const response=await api.get("/actions/my-actions");
    return response.data;
};
export const startAction=async(auditId)=>{
    const response=await api.put(`/actions/${auditId}/start`);
    return response.data;
};
export const completeAction=async(auditId)=>{
    const response=await api.put(`/actions/${auditId}/complete`);
    return response.data;
}