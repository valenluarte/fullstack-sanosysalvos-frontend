import React from 'react';

export const ReportCard = ({ data, error, loading }) => {
    if (loading) return <div style={{ padding: '20px' }}>Cargando datos desde el BFF...</div>;
    if (error) return <div style={{ color: 'red', padding: '20px' }}>Error: {error}</div>;
    if (!data) return null;

    return (
        <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', maxWidth: '500px', margin: '20px auto' }}>
            {/* 1. Cambiado de data.id a data.reporteId */}
            <h2>Alerta de Extravío N°: {data.reporteId}</h2>
            <hr />
            
            <h3>Datos de la Mascota</h3>
            <p><strong>Nombre:</strong> {data.mascota?.nombre}</p>
            {/* 2. Cambiado de data.mascota?.especie a data.mascota?.raza */}
            <p><strong>Especie/Detalle:</strong> {data.mascota?.raza}</p>
            
            <h3>Ubicación del Suceso</h3>
            {/* 3. Cambiado de data.ubicacion?.direccion a data.geolocalizacion?.direccion */}
            <p><strong>Dirección:</strong> {data.geolocalizacion?.direccion}</p>
            
            <h3>Contacto de Emergencia</h3>
            {/* 4. Cambiado de data.dueno?.nombre a data.contacto?.nombre */}
            <p><strong>Dueño:</strong> {data.contacto?.nombre}</p>
            {/* 5. Cambiado de data.dueno?.telefono a data.contacto?.telefono */}
            <p><strong>Teléfono:</strong> {data.contacto?.telefono}</p>
        </div>
    );
};
