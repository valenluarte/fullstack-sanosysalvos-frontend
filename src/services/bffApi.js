import axios from 'axios';

// Configuración de la instancia apuntando al puerto del BFF (8080)
const API_BFF = axios.create({
    baseURL: 'http://localhost:8080/api/bff'
});

export const getReporteDetallado = async (id) => {
    const response = await API_BFF.get(`/reporte-detallado/${id}`);
    return response.data;
};