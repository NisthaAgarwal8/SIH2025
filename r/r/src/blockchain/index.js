// Blockchain utilities and core functions
import CryptoJS from 'crypto-js'; // Add this import

class SimpleBlockchain {
  constructor() {
    this.chain = [];
    this.pendingTransactions = [];
    this.difficulty = 2;
    this.miningReward = 100;
    
    // Create genesis block
    this.createGenesisBlock();
  }

  createGenesisBlock() {
    const genesisBlock = {
      index: 0,
      timestamp: Date.now(),
      transactions: [],
      previousHash: '0',
      hash: this.calculateHash(0, Date.now(), [], '0'),
      nonce: 0
    };
    this.chain.push(genesisBlock);
  }

  calculateHash(index, timestamp, transactions, previousHash, nonce) {
    return CryptoJS.SHA256(index + timestamp + JSON.stringify(transactions) + previousHash + nonce).toString();
  }

  minePendingTransactions(miningRewardAddress) {
    const block = {
      index: this.chain.length,
      timestamp: Date.now(),
      transactions: this.pendingTransactions,
      previousHash: this.chain[this.chain.length - 1].hash,
      nonce: 0
    };

    block.hash = this.calculateHash(block.index, block.timestamp, block.transactions, block.previousHash, block.nonce);

    while (block.hash.substring(0, this.difficulty) !== Array(this.difficulty + 1).join('0')) {
      block.nonce++;
      block.hash = this.calculateHash(block.index, block.timestamp, block.transactions, block.previousHash, block.nonce);
    }

    this.chain.push(block);
    this.pendingTransactions = [
      {
        from: null,
        to: miningRewardAddress,
        amount: this.miningReward
      }
    ];
  }

  createTransaction(transaction) {
    this.pendingTransactions.push(transaction);
  }

  getBalanceOfAddress(address) {
    let balance = 0;
    for (const block of this.chain) {
      for (const trans of block.transactions) {
        if (trans.from === address) {
          balance -= trans.amount;
        }
        if (trans.to === address) {
          balance += trans.amount;
        }
      }
    }
    return balance;
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
      const currentBlock = this.chain[i];
      const previousBlock = this.chain[i - 1];

      if (currentBlock.hash !== this.calculateHash(
        currentBlock.index,
        currentBlock.timestamp,
        currentBlock.transactions,
        currentBlock.previousHash,
        currentBlock.nonce
      )) {
        return false;
      }

      if (currentBlock.previousHash !== previousBlock.hash) {
        return false;
      }
    }
    return true;
  }
}

// Remove the duplicate SHA256 function declaration entirely
// Export singleton instance
export const blockchain = new SimpleBlockchain();