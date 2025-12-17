// src/pages/PoliceDashboard.jsx
import React, { useState, useEffect } from 'react';
import Header from '../components/Header/Header';
import Sidebar from '../components/Sidebar/Sidebar';
import Dashboard from '../components/Dashboard/Dashboard';
import MapComponent from '../components/Map/MapComponent';
import PoliceTouristListView from '../components/Police/PoliceTouristListView';
import EFIRManagement from '../components/Police/EFIRManagement';
import TouristDetailView from '../components/Tourists/TouristDetailView';
import AlertPanel from '../components/Alerts/AlertPanel';
import LoadingSpinner from '../components/Common/LoadingSpinner';
import EFIRGenerator from '../components/Police/EFIRGenerator';
import './DashboardPage.css';

const PoliceDashboard = ({ user, onLogout }) => {
  const [view, setView] = useState("dashboard");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAlertPanelOpen, setIsAlertPanelOpen] = useState(false);
  const [selectedTourist, setSelectedTourist] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [efirQueue, setEfirQueue] = useState([]);
  
  // Sample data - updated to match PoliceTouristListView structure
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
      alerts: [],
      inactivityTimer: 0, // hours of inactivity
      efirGenerated: false // Added this field
    },
    {
      id: "TID-002",
      details: {
        name: "Emma Johnson",
        idType: "Driver License",
        idNumber: "DL987654",
        itinerary: "Trekking Expedition",
        duration: "5 days",
        emergencyContact: "+1-555-0124"
      },
      position: { lat: 11.5589, lng: 76.9201 },
      status: "warning",
      safetyScore: 65,
      lastUpdated: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      alerts: [{ alert_type: "Unusual movement detected", timestamp: new Date(Date.now() - 35 * 60 * 1000) }],
      inactivityTimer: 6, // hours of inactivity
      efirGenerated: false // Added this field
    },
    {
      id: "TID-003",
      details: {
        name: "Michael Brown",
        idType: "National ID",
        idNumber: "NID456789",
        itinerary: "Bird Watching",
        duration: "3 days",
        emergencyContact: "+1-555-0125"
      },
      position: { lat: 11.5602, lng: 76.9158 },
      status: "critical",
      safetyScore: 45,
      lastUpdated: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
      alerts: [{ alert_type: "Distress signal activated", timestamp: new Date(Date.now() - 20 * 60 * 1000) }],
      inactivityTimer: 10, // hours of inactivity
      efirGenerated: false // Added this field
    }
  ]);

  const [alerts, setAlerts] = useState([
    { 
      tourist_id: "TID-003", 
      alert_type: "Distress signal activated", 
      timestamp: new Date(Date.now() - 20 * 60 * 1000),
      read: false // Added read status
    },
    { 
      tourist_id: "TID-002", 
      alert_type: "Unusual movement detected", 
      timestamp: new Date(Date.now() - 35 * 60 * 1000),
      read: false
    },
    { 
      tourist_id: "TID-001", 
      alert_type: "Safe zone entered", 
      timestamp: new Date(Date.now() - 120 * 60 * 1000),
      read: true
    },
    { 
      tourist_id: "TID-003", 
      alert_type: "Heart rate elevated", 
      timestamp: new Date(Date.now() - 25 * 60 * 1000),
      read: false
    }
  ]);

  const emergencyServices = [
    { name: "Police Station", type: "police", position: { lat: 11.5578, lng: 76.9192 } },
    { name: "Forest Department", type: "forestry", position: { lat: 11.5593, lng: 76.9174 } },
    { name: "Medical Center", type: "medical", position: { lat: 11.5559, lng: 76.9218 } }
  ];

  const highRiskZones = [
    { name: "Elephant Corridor", position: { lat: 11.5623, lng: 76.9145 }, radius: 500, color: "#ef4444", riskLevel: 8 },
    { name: "Steep Cliff", position: { lat: 11.5534, lng: 76.9227 }, radius: 300, color: "#f59e0b", riskLevel: 7 },
    { name: "Dense Forest", position: { lat: 11.5587, lng: 76.9132 }, radius: 800, color: "#f59e0b", riskLevel: 6 }
  ];

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    // Check for automatic EFIR generation every minute
    const efirCheckInterval = setInterval(() => {
      checkForAutomaticEFIR();
    }, 60000);

    return () => {
      clearTimeout(timer);
      clearInterval(efirCheckInterval);
    };
  }, []);

  const checkForAutomaticEFIR = () => {
    const now = new Date();
    const newEfirQueue = [];
    
    tourists.forEach(tourist => {
      // Check if tourist has been inactive for more than 12 hours
      const hoursInactive = Math.floor((now - new Date(tourist.lastUpdated)) / (1000 * 60 * 60));
      
      if (hoursInactive >= 12 && !tourist.efirGenerated) {
        // Add to EFIR queue
        newEfirQueue.push({
          touristId: tourist.id,
          touristName: tourist.details.name,
          reason: `Inactivity for ${hoursInactive} hours`,
          timestamp: now
        });
        
        // Mark EFIR as generated for this tourist - fixed state update
        setTourists(prevTourists => 
          prevTourists.map(t => 
            t.id === tourist.id ? {...t, efirGenerated: true} : t
          )
        );
      }
    });
    
    if (newEfirQueue.length > 0) {
      setEfirQueue(prev => [...prev, ...newEfirQueue]);
    }
  };

  const touristCount = tourists.length;
  const activeTourists = tourists.filter(t => t.status === "active").length;
  const warningTourists = tourists.filter(t => t.status === "warning").length;
  const criticalTourists = tourists.filter(t => t.status === "critical").length;
  const responseTime = 8; // minutes

  const generateEFIR = (alert) => {
    alert(`EFIR generated for alert: ${alert.alert_type}\nTourist ID: ${alert.tourist_id}`);
  };

  const handleTouristSelect = (tourist) => {
    setSelectedTourist(tourist);
  };

  const handleEFIRProcessed = (efirId) => {
    setEfirQueue(prev => prev.filter(efir => efir.touristId !== efirId));
  };

  // Pass police officer ID to tourist list view
  const renderTouristListView = () => (
    <PoliceTouristListView
      tourists={tourists}
      onSelectTourist={handleTouristSelect}
      policeOfficer={user.id} // Pass the police officer ID
    />
  );

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner message="Loading police dashboard..." />;
    }

    switch (view) {
      case "dashboard":
        return (
          <>
            <Dashboard
              alerts={alerts}
              touristCount={touristCount}
              activeTourists={activeTourists}
              safeTourists={activeTourists}
              responseTime={responseTime}
              generateEFIR={generateEFIR}
            />
            {efirQueue.length > 0 && (
              <EFIRGenerator 
                efirQueue={efirQueue} 
                onEFIRProcessed={handleEFIRProcessed}
              />
            )}
          </>
        );
      case "map":
        return (
          <div className="map-view-container">
            <div className="map-view-header">
              <h2>
                <i className="fas fa-map"></i> Live Map View - Police Monitoring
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
              emergencyServices={emergencyServices}
              highRiskZones={highRiskZones}
              onTouristSelect={handleTouristSelect}
            />
          </div>
        );
      case "tourists":
        return renderTouristListView();
      case "efir":
        return <EFIRManagement />;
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
          warningTourists={warningTourists}
          criticalTourists={criticalTourists}
          isPolice={true}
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
          isPolice={true}
        />
      )}
    </div>
  );
};

export default PoliceDashboard;