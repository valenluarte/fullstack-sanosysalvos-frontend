import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, test, expect } from 'vitest';
import { ReportCard } from './ReportCard';

describe('Pruebas Unitarias: Componente Presentational (ReportCard)', () => {
    
    test('Debe renderizar la información de la mascota y el dueño correctamente al recibir propiedades', () => {
        // Mock de datos idéntico al payload estructurado que entrega tu BFF
        const mockData = {
            id: 1,
            mascota: { nombre: 'Firu', especie: 'Quiltro' },
            ubicacion: { direccion: 'Santiago, Chile' },
            dueno: { nombre: 'Patricio Dueño', telefono: '+56912345678' }
        };

        // Renderizamos el componente de forma aislada en el DOM virtual
        render(<ReportCard data={mockData} error={null} loading={false} />);

        // Verificaciones (Assertions)
        expect(screen.getByText('Alerta de Extravío N°: 1')).toBeInTheDocument();
        expect(screen.getByText('Nombre:')).toBeInTheDocument();
        expect(screen.getByText('Firu')).toBeInTheDocument();
        expect(screen.getByText('Santiago, Chile')).toBeInTheDocument();
        expect(screen.getByText('Patricio Dueño')).toBeInTheDocument();
    });

    test('Debe renderizar el mensaje de error controlado cuando la propiedad error contiene datos', () => {
        // Forzamos el escenario de fallo de red
        render(<ReportCard data={null} error="Error de red" loading={false} />);

        // Verificamos que la UI mute y muestre el error capturado por el Container
        expect(screen.getByText('Error: Error de red')).toBeInTheDocument();
    });
});