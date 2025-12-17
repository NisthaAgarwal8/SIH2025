import { blockchain } from './index';
import { generateBlockchainId } from '../components/Tourists/TouristCard';

// Tourist registry on blockchain
class TouristRegistry {
  constructor() {
    this.tourists = new Map();
    this.efirs = new Map();
  }

  registerTourist(touristData) {
    const touristId = generateBlockchainId(touristData.details.name, Date.now());
    const timestamp = Date.now();
    
    const touristRecord = {
      id: touristId,
      ...touristData,
      registeredAt: timestamp,
      lastUpdated: timestamp,
      transactions: []
    };

    // Create blockchain transaction
    const transaction = {
      from: 'system',
      to: touristId,
      amount: 1, // Representing registration token
      data: {
        type: 'REGISTER_TOURIST',
        touristData: touristData.details
      },
      timestamp: timestamp
    };

    blockchain.createTransaction(transaction);
    this.tourists.set(touristId, touristRecord);

    return touristId;
  }

  updateTouristLocation(touristId, position) {
    const tourist = this.tourists.get(touristId);
    if (!tourist) {
      throw new Error(`Tourist with ID ${touristId} not found`);
    }

    tourist.position = position;
    tourist.lastUpdated = Date.now();

    // Create blockchain transaction for location update
    const transaction = {
      from: touristId,
      to: 'system',
      amount: 0,
      data: {
        type: 'LOCATION_UPDATE',
        position: position,
        timestamp: Date.now()
      },
      timestamp: Date.now()
    };

    blockchain.createTransaction(transaction);
    tourist.transactions.push(transaction);

    this.tourists.set(touristId, tourist);
    return tourist;
  }

  updateTouristStatus(touristId, status, safetyScore) {
    const tourist = this.tourists.get(touristId);
    if (!tourist) {
      throw new Error(`Tourist with ID ${touristId} not found`);
    }

    tourist.status = status;
    tourist.safetyScore = safetyScore;
    tourist.lastUpdated = Date.now();

    // Create blockchain transaction for status update
    const transaction = {
      from: 'system',
      to: touristId,
      amount: 0,
      data: {
        type: 'STATUS_UPDATE',
        status: status,
        safetyScore: safetyScore,
        timestamp: Date.now()
      },
      timestamp: Date.now()
    };

    blockchain.createTransaction(transaction);
    tourist.transactions.push(transaction);

    this.tourists.set(touristId, tourist);
    return tourist;
  }

  addAlert(touristId, alertType, message) {
    const tourist = this.tourists.get(touristId);
    if (!tourist) {
      throw new Error(`Tourist with ID ${touristId} not found`);
    }

    const alert = {
      alert_type: alertType,
      message: message,
      timestamp: Date.now()
    };

    tourist.alerts.push(alert);
    tourist.lastUpdated = Date.now();

    // Create blockchain transaction for alert
    const transaction = {
      from: 'system',
      to: touristId,
      amount: 0,
      data: {
        type: 'ALERT',
        alert: alert,
        timestamp: Date.now()
      },
      timestamp: Date.now()
    };

    blockchain.createTransaction(transaction);
    tourist.transactions.push(transaction);

    this.tourists.set(touristId, tourist);
    return tourist;
  }

  getTourist(touristId) {
    return this.tourists.get(touristId);
  }

  getAllTourists() {
    return Array.from(this.tourists.values());
  }

  getTouristHistory(touristId) {
    const tourist = this.tourists.get(touristId);
    if (!tourist) return [];
    
    return tourist.transactions;
  }

  verifyTouristIdentity(touristId) {
    const tourist = this.tourists.get(touristId);
    if (!tourist) return false;

    // Verify through blockchain transactions
    const registrationTx = tourist.transactions.find(tx => 
      tx.data.type === 'REGISTER_TOURIST'
    );

    return !!registrationTx;
  }
}

// Export singleton instance
export const touristRegistry = new TouristRegistry();