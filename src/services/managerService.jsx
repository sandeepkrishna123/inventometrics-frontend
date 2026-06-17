import api from "../api/axios";

export const getManagerDashboard =
async () => {

    const response =
        await api.get(
            "/dashboard/manager"
        );

    return response.data;
};