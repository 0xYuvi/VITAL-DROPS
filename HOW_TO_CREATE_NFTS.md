# How to Create NFTs in Vital Drops

## 🎨 Creating Blood Packet NFTs - Step by Step Guide

### Accessing the NFT Creation Interface

You can create new blood packet NFTs from multiple locations in the application:

1. **Hospital Dashboard** - Click the "Create NFT" button in the top right corner
2. **NFT Gallery** - Click "Create New Blood Packet NFT" button
3. **Blockchain Page** - Click "Create New Blood Packet NFT" button  
4. **Sidebar Navigation** - Click "Create NFT" menu item

### Creating Your First Blood Packet NFT

#### Step 1: Navigate to Creation Page
Go to `/dashboard/hospital/create-nft` or use any of the access points mentioned above.

#### Step 2: Fill in Required Information
Complete the form with the following details:

**Required Fields:**
- **Donor ID**: Unique identifier for the blood donor
- **Blood Type**: Select from A+, A-, B+, B-, AB+, AB-, O+, O-
- **Hospital ID**: Your hospital's unique identifier

**Optional Fields:**
- **Collection Date**: Defaults to today's date
- **Expiry Date**: Defaults to 42 days from collection
- **Collection Center**: Name of the collection facility
- **Volume**: Select blood volume (250ml, 350ml, 450ml, 500ml)
- **Status**: Available, In Transit, Allocated, Used, Expired
- **Image URL**: Link to visual representation of the blood packet

#### Step 3: Preview Your NFT
The right sidebar shows a live preview of how your NFT will appear in the gallery.

#### Step 4: Create the NFT
Click the "Create Blood Packet NFT" button. The system will:
1. Validate your input data
2. Submit the ASA creation transaction to Algorand
3. Wait for blockchain confirmation (~4.5 seconds)
4. Display the results with NFT details

### What Happens During NFT Creation

#### Backend Process:
1. **Data Validation**: Ensures all required fields are provided
2. **Metadata Generation**: Creates JSON metadata with blood packet details
3. **ASA Creation**: Submits asset creation transaction to Algorand TestNet
4. **IPFS Integration**: (Simulated) Uploads metadata to IPFS
5. **Confirmation**: Waits for blockchain confirmation

#### Blockchain Details:
- **Network**: Algorand TestNet
- **Asset Type**: ASA (Algorand Standard Asset) - NFT compliant
- **Transaction Fee**: 0.001 ALGO
- **Confirmation Time**: ~4.5 seconds
- **Total Supply**: 1 (making it non-fungible)
- **Decimals**: 0 (non-divisible)

### After Creation - What You Get

#### Success Response Includes:
- **NFT ID**: Unique identifier (format: BP_assetId)
- **Asset ID**: Numeric Algorand Asset ID
- **Transaction ID**: Blockchain transaction hash
- **Metadata URL**: Link to NFT metadata
- **Image URL**: Visual representation link

#### Viewing Your NFT:
1. **In Gallery**: Visit `/dashboard/hospital/nft-gallery`
2. **On Blockchain**: Click "View on AlgoExplorer" button
3. **Detailed View**: Click on the NFT in gallery for full details

### Example NFT Data Structure

```json
{
  "nftId": "BP_123456789",
  "assetId": 123456789,
  "transactionId": "XYZ123ABC456...",
  "confirmedRound": 60030596,
  "metadata": {
    "donorId": "DONOR_001",
    "bloodType": "O+",
    "collectionDate": "2025-01-30T10:00:00Z",
    "expiryDate": "2025-03-12T10:00:00Z",
    "hospitalId": "HOSPITAL_001",
    "status": "available",
    "volume": "450ml"
  },
  "imageUrl": "https://example.com/blood-packet.png",
  "metadataUrl": "https://ipfs.io/ipfs/Qm..."
}
```

### Best Practices

#### For Optimal NFT Creation:
1. **Use Real Data**: Enter accurate donor and hospital information
2. **Add Images**: Include relevant blood packet imagery when possible
3. **Set Correct Dates**: Ensure collection and expiry dates are realistic
4. **Choose Appropriate Status**: Reflect the actual state of the blood packet

#### For Image URLs:
- Use high-quality medical/healthcare related images
- Recommended size: 512x512 pixels minimum
- Supported formats: PNG, JPEG
- Example sources: Unsplash, medical illustration repositories

### Troubleshooting

#### Common Issues:
1. **"Please fill in all required fields"**: Make sure Donor ID, Blood Type, and Hospital ID are provided
2. **"Failed to create NFT"**: Check your internet connection and Algorand network status
3. **Image not loading**: Verify the image URL is accessible and returns an image

#### If NFT Doesn't Appear:
1. Check the NFT Gallery page
2. Verify the creation was successful in the result display
3. Try refreshing the page
4. Check browser console for any errors

### Advanced Features

#### NFT Lifecycle Management:
- **Update**: Add telemetry data through blockchain transactions
- **Transfer**: Move NFTs between authorized accounts
- **Burn**: Mark blood packets as used/expired
- **History**: View complete transaction history

#### Integration Points:
- **AlgoExplorer**: Direct links to view ASAs on blockchain
- **IPFS**: Decentralized storage for metadata and images
- **API**: RESTful endpoints for programmatic access

This NFT creation system provides a complete solution for tracking blood packets through their entire lifecycle on the Algorand blockchain, ensuring transparency, traceability, and immutability of medical records.