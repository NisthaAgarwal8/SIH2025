// MapComponent.jsx
import React, { useEffect, useRef, useState, useCallback } from 'react';
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Circle, Tooltip, useMapEvents } from "react-leaflet";
import MapController from './MapController';
import './Map.css';

// Import the blockchain ID generator
import { generateBlockchainId } from '../Tourists/TouristCard';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

// Updated tourists with blockchain IDs and consistent structure
const createTouristsWithBlockchainIds = () => {
  const baseTourists = [
    { 
      details: { name: "Alice Johnson" }, 
      position: { lat: 21.7807, lng: 85.6196 }, 
      status: "active", 
      safetyScore: 85,
      lastUpdated: Date.now(),
      alerts: [],
      safety: "low_risk"
    },
    { 
      details: { name: "Pranav Dubey" }, 
      position: { lat: 21.7830, lng: 85.6220 }, 
      status: "active", 
      safetyScore: 65,
      lastUpdated: Date.now(),
      alerts: [],
      safety: "medium_risk"
    },
    { 
      details: { name: "Sneha Gupta" }, 
      position: { lat: 21.7845, lng: 85.6201 }, 
      status: "warning", 
      safetyScore: 45,
      lastUpdated: Date.now(),
      alerts: [],
      safety: "high_risk"
    },
    { 
      details: { name: "Mohan Patel" }, 
      position: { lat: 21.7822, lng: 85.6182 }, 
      status: "critical", 
      safetyScore: 25,
      lastUpdated: Date.now(),
      alerts: [],
      safety: "critical"
    }
  ];
  
  return baseTourists.map(tourist => ({
    ...tourist,
    id: generateBlockchainId(tourist.details.name, Date.now() + Math.random() * 1000)
  }));
};

const INIT_TOURISTS = createTouristsWithBlockchainIds();

const DEPARTMENTS = [
  { type: "police", label: "Police Station", position: [21.7795, 85.6177] },
  { type: "forestry", label: "Forest Office", position: [21.7860, 85.6230] },
  { type: "tourism", label: "Tourism Board", position: [21.7812, 85.6205] },
  { type: "hospital", label: "Community Hospital", position: [21.7838, 85.6161] }
];

const ZONES = [
  { id: 1, center: [21.7820, 85.6200], radius: 300, label: "General Area", risk: "low" },
  { id: 2, center: [21.7840, 85.6215], radius: 180, label: "Warning Zone", risk: "medium" },
  { id: 3, center: [21.7830, 85.6220], radius: 120, label: "High-Risk Zone", risk: "high" }
];

function moveTouristRandomly(pos) {
  const latOffset = (Math.random() - 0.5) * 0.00025;
  const lngOffset = (Math.random() - 0.5) * 0.00025;
  return { lat: pos.lat + latOffset, lng: pos.lng + lngOffset };
}

// Calculate bounds of all points to fit the map view
const getAllPointsBounds = () => {
  const allPoints = [
    ...INIT_TOURISTS.map(t => [t.position.lat, t.position.lng]),
    ...DEPARTMENTS.map(d => d.position),
    ...ZONES.map(z => z.center)
  ];
  
  return L.latLngBounds(allPoints);
};

// Calculate the center point of all elements
const calculateCenter = () => {
  const bounds = getAllPointsBounds();
  return bounds.getCenter();
};

// Calculate appropriate zoom level to show all elements
const calculateZoom = () => {
  return 15;
};

// Click handler component to separate concerns
function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: onMapClick,
  });
  return null;
}

const MapComponent = () => {
  const debugRef = useRef();
  const [tourists, setTourists] = useState(INIT_TOURISTS);
  const [overlayOpen, setOverlayOpen] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const [mapCenter, setMapCenter] = useState(calculateCenter());
  const [mapZoom, setMapZoom] = useState(calculateZoom());

  // Memoize icon creation to prevent unnecessary re-renders
  const createCustomIcon = useCallback((status) => {
    const colors = {
      active: "#4f46e5",
      warning: "#f59e0b",
      critical: "#ef4444",
      low_risk: "#10b981",
      medium_risk: "#f97316",
      high_risk: "#ef4444"
    };
    const color = colors[status] || "#4f46e5";
    return L.divIcon({
      html: `<div class="custom-marker marker-${status.replace('_', '-')}" style="background-color: ${color};"></div>`,
      className: "",
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
  }, []);

  const createDepartmentIcon = useCallback((type) => {
    const icons = {
      police: "👮",
      forestry: "🌲",
      tourism: "🏛️",
      hospital: "🏥"
    };
    return L.divIcon({
      html: `<div class="department-marker ${type}-marker">${icons[type] || "🏛️"}</div>`,
      className: "",
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTourists(prev =>
        prev.map(t => ({
          ...t,
          position: moveTouristRandomly(t.position)
        }))
      );
    }, 1600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (debugRef.current) {
      debugRef.current.innerText = `Center: ${mapCenter.lat.toFixed(4)}, ${mapCenter.lng.toFixed(4)} | Zoom: ${mapZoom} | Tourists: ${tourists.length}`;
    }
  }, [mapCenter, mapZoom, tourists]);

  const handleMapClick = useCallback(() => {
    setOverlayOpen(true);
    const timer = setTimeout(() => setOverlayOpen(false), 6000);
    return () => clearTimeout(timer);
  }, []);

  const closeOverlay = useCallback(() => {
    setOverlayOpen(false);
  }, []);

  return (
    <div className="map-component-container">
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        scrollWheelZoom
        style={{ height: "100%", width: "100%" }}
        whenReady={() => setMapReady(true)}
      >
        <MapClickHandler onMapClick={handleMapClick} />
        <MapController center={mapCenter} zoom={mapZoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {ZONES.map((zone) => (
          <Circle
            key={zone.id}
            center={zone.center}
            radius={zone.radius}
            pathOptions={{
              color: zone.risk === "high" ? "#ef4444" : zone.risk === "medium" ? "#f59e0b" : "#4f46e5",
              fillColor: zone.risk === "high" ? "#ef4444" : zone.risk === "medium" ? "#f59e0b" : "#4f46e5",
              fillOpacity: 0.2,
              weight: 2
            }}
          >
            <Tooltip className="zone-tooltip" permanent={false}>
              <div className="zone-info">
                <div><b>{zone.label}</b></div>
                <div>Risk: {zone.risk}</div>
              </div>
            </Tooltip>
          </Circle>
        ))}

        {tourists.map((tourist) => (
          <Marker
            key={tourist.id}
            position={[tourist.position.lat, tourist.position.lng]}
            icon={createCustomIcon(tourist.safety)}
          >
            <Tooltip className="tourist-tooltip" direction="top" offset={[0, -10]}>
              <div className="tourist-name">{tourist.details.name}</div>
              <div className="tourist-status">Status: {tourist.status}</div>
              <div className="tourist-safety">Safety: {tourist.safety.replace('_', ' ')}</div>
            </Tooltip>
          </Marker>
        ))}

        {DEPARTMENTS.map((dept, idx) => (
          <Marker
            key={`dept-${idx}`}
            position={dept.position}
            icon={createDepartmentIcon(dept.type)}
          >
            <Tooltip className="service-tooltip" direction="bottom" offset={[0, 10]}>
              <div>{dept.label}</div>
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>

      {!mapReady && (
        <div className="map-loading">
          <div className="loading-spinner"></div>
          <p>Loading map...</p>
        </div>
      )}

      {overlayOpen && (
        <div className="map-overlay">
          <button className="overlay-close" onClick={closeOverlay} aria-label="Close overlay">×</button>
          <div className="overlay-header">All Places on Map</div>
          <div className="overlay-list">
            <h4>Tourists ({tourists.length})</h4>
            {tourists.map(tourist => (
              <div key={tourist.id}>
                <span className="name">{tourist.details.name}</span>
                <span className="label">
                  ({tourist.position.lat.toFixed(5)}, {tourist.position.lng.toFixed(5)})
                </span>
                <span className={`status ${tourist.safety}`}>{tourist.safety.replace('_', ' ')}</span>
              </div>
            ))}
            
            <h4>Services ({DEPARTMENTS.length})</h4>
            {DEPARTMENTS.map(dept => (
              <div key={dept.label}>
                <span className="name">{dept.label}</span>
                <span className="label">
                  ({dept.position[0].toFixed(5)}, {dept.position[1].toFixed(5)})
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="map-debug-info" ref={debugRef} />
    </div>
  );
};

export default React.memo(MapComponent);