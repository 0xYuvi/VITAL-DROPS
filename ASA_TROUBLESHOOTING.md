# ASA Troubleshooting Guide

This guide helps you troubleshoot common issues when viewing Algorand Standard Assets (ASAs) on AlgoExplorer, particularly for blood packet NFTs in the Vital Drops system.

## Common Issue: "Sorry, we couldn't find this ASA"

### Problem
When searching for an ASA on AlgoExplorer, you receive the message: "Sorry, we couldn't find this ASA. Did you copy the Asset ID correctly?"

### Solutions

#### 1. Verify You're Using the Correct ID

**❌ Incorrect IDs:**
- NFT ID: `BP_123456789`
- Transaction ID: `PKAFQ2T7I3SNCYDJDG7UXIY3JPCHJLSH5LVSBM5JDAU5BS5RZMWA`

**✅ Correct ID:**
- Asset ID: `123456789` (a number)

#### 2. Check Your Minting Transaction Result

When you mint a blood packet NFT, make sure you're capturing the correct Asset ID:

```javascript
const mintResult = await blockchainService.mintBloodPacket(bloodPacketData);
console.log('Mint Result:', mintResult);

// The correct ID is in mintResult.assetId
console.log('Asset ID:', mintResult.assetId); // This is what you need
```

#### 3. Use the Correct AlgoExplorer URL

**✅ Correct URL format:**
```
https://testnet.algoexplorer.io/asset/{ASSET_ID}
```

**Examples:**
- ✅ `https://testnet.algoexplorer.io/asset/748924705`
- ❌ `https://testnet.algoexplorer.io/asset/BP_748924705`

#### 4. Network Verification

Make sure you're using the correct network:

- **For TestNet ASAs:** `https://testnet.algoexplorer.io/asset/{ASSET_ID}`
- **For MainNet ASAs:** `https://algoexplorer.io/asset/{ASSET_ID}`

The Vital Drops system uses TestNet by default.

#### 5. Wait for Blockchain Confirmation

After minting an ASA:
1. Wait 30-60 seconds for the transaction to be fully confirmed
2. ASAs may take a moment to appear in AlgoExplorer search
3. You can first verify the transaction succeeded by checking the transaction ID

#### 6. Verify Transaction Success

Before checking the ASA, verify the minting transaction succeeded:

1. Go to: `https://testnet.algoexplorer.io/tx/{TRANSACTION_ID}`
2. Confirm the transaction shows as "Success"
3. Look for the "asset-index" in the transaction details - this is your Asset ID

## How to Find Your Asset ID

### Method 1: From the Minting Result

```javascript
// When minting a blood packet NFT
const bloodPacketData = {
  bloodUnitId: "BLD-2025-04-001",
  bloodType: "O+",
  collectionDate: new Date().toISOString(),
  // ... other data
};

const result = await blockchainService.mintBloodPacket(bloodPacketData);
console.log("✅ Asset ID:", result.assetId); // This is the number you need
console.log("📄 Transaction ID:", result.transactionId);
```

### Method 2: From Blockchain Transaction History

If you've lost the minting result, you can find the Asset ID in the transaction history:

```javascript
// Get transaction history for an NFT
const history = await blockchainService.getBloodPacketHistory("BP_123456789");
console.log("History:", history);

// Look for the minting transaction which will contain the asset-index
```

### Method 3: Using the Application Interface

In the Vital Drops application:

1. Navigate to the Blockchain Verification page
2. Find your transaction in the table
3. The Asset ID is displayed in the "Blood Packet ID" column
4. Click "View ASA" to go directly to the correct AlgoExplorer page

## Testing Your ASA

### Step-by-Step Verification Process

1. **Check Minting Result:**
   ```javascript
   const result = await mintBloodPacket(bloodPacketData);
   console.log("Asset ID:", result.assetId);
   ```

2. **Verify Transaction:**
   - Go to: `https://testnet.algoexplorer.io/tx/{result.transactionId}`
   - Confirm status is "Success"

3. **View ASA:**
   - Go to: `https://testnet.algoexplorer.io/asset/{result.assetId}`
   - You should see the ASA details

4. **Check ASA Details:**
   - Verify the asset name (e.g., "BloodPacket_123456789")
   - Check the URL field contains your metadata/image link
   - Confirm total supply is 1 (indicating an NFT)

## Common Mistakes to Avoid

### 1. Using NFT ID Instead of Asset ID
```javascript
// ❌ Wrong
const nftId = "BP_123456789";
window.open(`https://testnet.algoexplorer.io/asset/${nftId}`);

// ✅ Correct
const assetId = 123456789; // This is a number
window.open(`https://testnet.algoexplorer.io/asset/${assetId}`);
```

### 2. Using MainNet Instead of TestNet
```javascript
// ❌ Wrong for Vital Drops (uses TestNet)
window.open(`https://algoexplorer.io/asset/${assetId}`);

// ✅ Correct for Vital Drops
window.open(`https://testnet.algoexplorer.io/asset/${assetId}`);
```

### 3. Not Waiting for Confirmation
```javascript
// ❌ Opening AlgoExplorer immediately
const result = await mintBloodPacket(data);
window.open(`https://testnet.algoexplorer.io/asset/${result.assetId}`);

// ✅ Waiting for confirmation first
const result = await mintBloodPacket(data);
console.log("Transaction confirmed. Asset ID:", result.assetId);
// Wait 30-60 seconds before checking on AlgoExplorer
```

## Advanced Troubleshooting

### If the ASA Still Doesn't Appear

1. **Check Account Balance:**
   - Go to: `https://testnet.algoexplorer.io/address/{ACCOUNT_ADDRESS}`
   - Verify the ASA appears in the account's asset holdings

2. **Check Block Explorer:**
   - Search for the transaction ID
   - Verify it shows as successful
   - Check the asset-index value in transaction details

3. **Verify Network:**
   - Confirm you're using TestNet URLs
   - Check your environment variables:
     ```
     ALGOD_SERVER=https://testnet-api.algonode.cloud
     INDEXER_SERVER=https://testnet-idx.algonode.cloud
     ```

### Debugging Code Example

```javascript
async function debugMinting() {
  try {
    const bloodPacketData = {
      bloodUnitId: "BLD-TEST-001",
      bloodType: "O+",
      collectionDate: new Date().toISOString(),
      imageUrl: "https://example.com/blood-packet.png"
    };

    console.log("Minting blood packet NFT...");
    const result = await blockchainService.mintBloodPacket(bloodPacketData);
    
    console.log("✅ Minting successful!");
    console.log("📄 Transaction ID:", result.transactionId);
    console.log("🔢 Asset ID:", result.assetId);
    console.log("🕒 Confirmed round:", result.confirmedRound);
    
    // Wait for confirmation before checking
    console.log("⏳ Waiting 60 seconds for blockchain confirmation...");
    await new Promise(resolve => setTimeout(resolve, 60000));
    
    console.log("🔗 You can now view your ASA at:");
    console.log(`https://testnet.algoexplorer.io/asset/${result.assetId}`);
    
    return result;
  } catch (error) {
    console.error("❌ Minting failed:", error);
    throw error;
  }
}
```

## Contact Support

If you've tried all the above steps and still can't find your ASA:

1. Double-check all IDs and URLs
2. Verify your environment variables are correct
3. Check that your account has sufficient ALGO for transactions
4. Contact the development team with:
   - The exact error message
   - Your transaction ID
   - Your Asset ID
   - Timestamp of the transaction

## Summary Checklist

Before searching for an ASA on AlgoExplorer:

- [ ] I'm using the numeric Asset ID, not the NFT ID
- [ ] I'm using the TestNet URL (`testnet.algoexplorer.io`)
- [ ] I waited 30-60 seconds after the transaction
- [ ] I verified the transaction was successful
- [ ] I'm using the correct URL format: `https://testnet.algoexplorer.io/asset/{ASSET_ID}`

Following these steps should resolve most issues with viewing ASAs on AlgoExplorer.