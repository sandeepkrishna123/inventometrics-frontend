import api from '../api/axios';
export const getAuditors=async()=>{
    const response=await api.get("/users/auditors");
    return response.data;
};