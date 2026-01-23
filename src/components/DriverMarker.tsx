'use client';

import { Marker } from 'react-leaflet';
import L from 'leaflet';

interface Location {
  lat: number;
  lng: number;
}

interface DriverMarkerProps {
  position: Location;
}

const driverIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/512/10/10931.png',
  iconSize: [40, 40],
});

const DriverMarker: React.FC<DriverMarkerProps> = ({ position }) => {
  return (
    <Marker position={position} icon={driverIcon} />
  );
};

export default DriverMarker;
