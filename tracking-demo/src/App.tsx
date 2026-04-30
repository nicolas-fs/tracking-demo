import { useState } from 'react';
import Map from './components/Map';
import './App.css';

function App() {
  // Coordenadas fijas: Los Ángeles (sede de 1UP Cargo)
  const [position] = useState({ lat: 34.0522, lng: -118.2437 });
  const [status] = useState('pending');

  const getStatusText = () => {
    switch(status) {
      case 'pending': return 'Pendiente - Centro de distribución';
      case 'in_transit': return 'En tránsito';
      case 'customs': return 'En aduana';
      case 'delivered': return 'Entregado';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="app">
      <h1>📦 Tracking de Envíos - 1UP Cargo Demo</h1>
      <div className="info">
        <p><strong>Número de tracking:</strong> 1UP-12345</p>
        <p><strong>Estado actual:</strong> {getStatusText()}</p>
        <p><strong>Ubicación:</strong> Los Ángeles, CA</p>
      </div>
      <Map latitude={position.lat} longitude={position.lng} title="Centro de distribución 1UP" />
      <p className="note">📍 Marcador fijo – Día 1 del calendario</p>
    </div>
  );
}

export default App;