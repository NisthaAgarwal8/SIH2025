// src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import Header from '../components/Header/Header';
import Sidebar from '../components/Sidebar/Sidebar';
import Dashboard from '../components/Dashboard/Dashboard';
import MapComponent from '../components/Map/MapComponent';
import TouristDetailView from '../components/Tourists/TouristDetailView';
import TouristTouristListView from '../components/Tourists/TouristTouristListView';
import AlertPanel from '../components/Alerts/AlertPanel';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import './DashboardPage.css';

const DashboardPage = ({ user, onLogout }) => {
  const [view, setView] = useState("dashboard");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAlertPanelOpen, setIsAlertPanelOpen] = useState(false);
  const [selectedTourist, setSelectedTourist] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Sample data for tourist view
  const [tourists, setTourists] = useState([
    {
      id: "TID-001",
      details: {
        name: "John Smith",
        idType: "Passport",
        idNumber: "P1234567",
        itinerary: "Wildlife Safari",
        duration: "7 days",
        emergencyContact: "+1-555-0123"
      },
      position: { lat: 11.5564, lng: 76.9186 },
      status: "active",
      safetyScore: 85,
      lastUpdated: new Date(),
      alerts: []
    }
  ]);

  const [alerts, setAlerts] = useState([
    { tourist_id: "TID-001", alert_type: "Safe zone entered", timestamp: new Date(Date.now() - 120 * 60 * 1000) }
  ]);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const touristCount = tourists.length;
  const activeTourists = tourists.filter(t => t.status === "active").length;
  const responseTime = 8; // minutes

  const generateEFIR = (alert) => {
    alert(`EFIR generated for alert: ${alert.alert_type}\nTourist ID: ${alert.tourist_id}`);
  };

  const handleTouristSelect = (tourist) => {
    setSelectedTourist(tourist);
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner message="Loading dashboard..." />;
    }

    switch (view) {
      case "dashboard":
        return (
          <Dashboard
            alerts={alerts}
            touristCount={touristCount}
            activeTourists={activeTourists}
            safeTourists={activeTourists}
            responseTime={responseTime}
            generateEFIR={generateEFIR}
          />
        );
      case "tourists":
      return (
        <TouristTouristListView
          tourists={tourists}
          onSelectTourist={handleTouristSelect}
        />
      );
      case "map":
        return (
          <div className="map-view-container">
            <div className="map-view-header">
              <h2>
                <i className="fas fa-map"></i> Live Map View - Tourist Monitoring
              </h2>
              <div className="legend">
                <div className="legend-item">
                  <div className="legend-color active"></div>
                  <span>Active</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color warning"></div>
                  <span>Warning</span>
                </div>
                <div className="legend-item">
                  <div className="legend-color critical"></div>
                  <span>Critical</span>
                </div>
              </div>
            </div>
            <MapComponent
              center={[11.5564, 76.9186]}
              zoom={14}
              tourists={tourists}
              onTouristSelect={handleTouristSelect}
            />
          </div>
        );
      default:
        return (
          <div className="coming-soon">
            <i className="fas fa-cogs"></i>
            <h2>Feature Coming Soon</h2>
            <p>This section is under development</p>
          </div>
        );
    }
  };

  return (
    <div className="dashboard-page">
      <Header
        user={user}
        alerts={alerts}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        setIsAlertPanelOpen={setIsAlertPanelOpen}
        onLogout={onLogout}
      />
      
      <div className="dashboard-layout">
        <Sidebar
          isMenuOpen={isMenuOpen}
          view={view}
          setView={setView}
          setIsMenuOpen={setIsMenuOpen}
          activeTourists={activeTourists}
          isPolice={false} // This is the tourist view
        />
        
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
      
      <AlertPanel
        alerts={alerts}
        isOpen={isAlertPanelOpen}
        setIsOpen={setIsAlertPanelOpen}
        generateEFIR={generateEFIR}
      />
      
      {selectedTourist && (
        <TouristDetailView
          tourist={selectedTourist}
          onClose={() => setSelectedTourist(null)}
          isPolice={false} // This is the tourist view
        />
      )}
    </div>
  );
};

export default DashboardPage;