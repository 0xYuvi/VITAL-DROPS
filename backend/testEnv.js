require('dotenv').config();

console.log('Environment variables check:');
console.log('ALGOD_SERVER:', process.env.ALGOD_SERVER);
console.log('ALGORAND_MNEMONIC exists:', !!process.env.ALGORAND_MNEMONIC);
console.log('ALGORAND_MNEMONIC length:', process.env.ALGORAND_MNEMONIC ? process.env.ALGORAND_MNEMONIC.split(' ').length : 0);

if (process.env.ALGORAND_MNEMONIC) {
  console.log('First 3 words:', process.env.ALGORAND_MNEMONIC.split(' ').slice(0, 3).join(' '));
}