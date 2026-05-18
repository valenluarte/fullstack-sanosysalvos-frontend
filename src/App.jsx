import React from 'react';
import { ReportDetailContainer } from './containers/ReportDetailContainer';

function App() {
  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Sanos y Salvos - Panel de Monitoreo</h1>
      {/* Probamos con el ID 1 que es el que configuraste con éxito en tu prueba de humo */}
      <ReportDetailContainer reporteId={1} />
    </div>
  );
}

export default App;