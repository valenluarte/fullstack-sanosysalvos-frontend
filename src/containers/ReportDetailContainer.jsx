import React, { useState, useEffect } from 'react';
import { getReporteDetallado } from '../services/bffApi';
import { ReportCard } from '../components/ReportCard';

export const ReportDetailContainer = ({ reporteId }) => {
    const [reporte, setReporte] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        getReporteDetallado(reporteId)
            .then((data) => {
                setReporte(data);
                setError(null);
            })
            .catch((err) => {
                setError(err.message || 'Error al conectar con el BFF');
            })
            .finally(() => {
                setLoading(false);
            });
    }, [reporteId]);

    // Renderiza el componente presentacional pasándole los estados por propiedades
    return <ReportCard data={reporte} error={error} loading={loading} />;
};