import React from 'react';

export const ReportCard = ({ data, error, loading }) => {
    if (loading) return <div style={{ padding: '20px' }}>Cargando datos desde el BFF...</div>;
    if (error) return <div style={{ color: 'red', padding: '20px' }}>Error: {error}</div>;
    if (!data) return null;

    return (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '500px', margin: '20px auto' }}>
            <h2>Alerta de Extravío N°: {data.id}</h2>
            <hr />
            <h3>Datos de la Mascota</h3>
            <p><strong>Nombre:</strong> {data.mascota?.nombre}</p>
            <p><strong>Especie/Detalle:</strong> {data.mascota?.especie}</p>
            
            <h3>Ubicación del Suceso</h3>
            <p><strong>Dirección:</strong> {data.ubicacion?.direccion}</p>
            
            <h3>Contacto de Emergencia</h3>
            <p><strong>Dueño:</strong> {data.dueno?.nombre}</p>
            <p><strong>Teléfono:</strong> {data.dueno?.telefono}</p>
        </div>
    );
};