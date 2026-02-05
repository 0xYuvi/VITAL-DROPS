const BlockchainService = require('./services/blockchainService');

const bs = new BlockchainService();
console.log('Account exists:', !!bs.account);
if (bs.account) {
  console.log('Account address:', bs.account.addr.toString());
}