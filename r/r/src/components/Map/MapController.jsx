// MapController.jsx
import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

const MapController = ({ center, zoom }) => {
  const map = useMap();

  useEffect(() => {
    if (center && zoom) {
      map.setView(center, zoom, { animate: true });
    }
  }, [center, zoom, map]);

  return null;
};

export default MapController;