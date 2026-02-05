# NFT Image Guide for Vital Drops

This guide explains how to add images to blood packet NFTs in the Vital Drops system using Algorand Standard Assets (ASAs).

## How NFT Images Work on Algorand

On Algorand, NFTs are implemented as ASAs (Algorand Standard Assets) with the following characteristics:
- Total supply of 1 unit
- 0 decimals (non-divisible)
- Unique metadata stored in the `url` field or in transaction notes

## Adding Images to Blood Packet NFTs

### Method 1: Direct Image URL (Simplest)

The simplest way to add an image to a blood packet NFT is to store the image URL directly in the ASA's `url` field:

```javascript
const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
  from: account.addr.toString(),
  suggestedParams,
  assetName: "BloodPacket_12345",
  unitName: "BP",
  total: 1,
  decimals: 0,
  defaultFrozen: false,
  url: "https://example.com/blood-packet-image.png", // Image URL here
  manager: account.addr.toString(),
  reserve: account.addr.toString(),
  freeze: account.addr.toString(),
  clawback: account.addr.toString()
});
```

### Method 2: Metadata JSON with IPFS (Recommended for Production)

For production use, it's recommended to store metadata in JSON format on IPFS:

1. Create a metadata JSON file:
```json
{
  "name": "Blood Packet BLD-2025-04-001",
  "description": "O+ blood packet collected on April 1, 2025",
  "image": "https://ipfs.io/ipfs/QmImageHash/blood-packet.png",
  "properties": {
    "bloodType": "O+",
    "collectionDate": "2025-04-01T10:30:24Z",
    "expiryDate": "2025-05-13T10:30:24Z",
    "volume": "450ml"
  }
}
```

2. Upload the metadata JSON to IPFS and use the IPFS URL in the ASA:
```javascript
const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
  from: account.addr.toString(),
  suggestedParams,
  assetName: "BloodPacket_12345",
  unitName: "BP",
  total: 1,
  decimals: 0,
  defaultFrozen: false,
  url: "https://ipfs.io/ipfs/QmMetadataHash/metadata.json", // Metadata URL here
  manager: account.addr.toString(),
  reserve: account.addr.toString(),
  freeze: account.addr.toString(),
  clawback: account.addr.toString()
});
```

## Enhanced Image Support in Vital Drops v2.0

Vital Drops now includes enhanced image support with the following features:

### Automatic IPFS Integration
The system now automatically uploads images to IPFS when provided with standard URLs:

```javascript
// The system will automatically handle IPFS uploads
const bloodPacketData = {
  bloodUnitId: "BLD-2025-04-001",
  bloodType: "O+",
  collectionDate: new Date().toISOString(),
  imageUrl: "https://example.com/blood-packet-image.png" // Will be uploaded to IPFS automatically
};
```

### Rich Metadata Generation
Enhanced metadata includes more detailed information about the blood packet:

```json
{
  "name": "Blood Packet BLD-2025-04-001",
  "description": "O+ blood packet collected on April 1, 2025",
  "image": "https://ipfs.io/ipfs/QmImageHash/blood-packet.png",
  "properties": {
    "bloodType": "O+",
    "collectionDate": "2025-04-01T10:30:24Z",
    "expiryDate": "2025-05-13T10:30:24Z",
    "donorId": "DONOR_001",
    "hospitalId": "HOSPITAL_001",
    "status": "available",
    "volume": "450ml",
    "collectionCenter": "Pune Blood Bank",
    "temperature": "4°C",
    "storageLocation": "Refrigerator Unit 3"
  }
}
```

### Default Image Handling
If no image is provided, the system automatically uses a default placeholder:

```javascript
// No imageUrl provided - system will use default
const bloodPacketData = {
  bloodUnitId: "BLD-2025-04-002",
  bloodType: "A-",
  collectionDate: new Date().toISOString()
  // No imageUrl - will use default
};
```

## Image Requirements

For blood packet NFTs in Vital Drops, images should follow these guidelines:

- **Format**: PNG or JPEG
- **Size**: Minimum 300x300 pixels, recommended 512x512 pixels
- **Content**: Medical/blood-related imagery, blood bag illustrations, or abstract representations
- **File Size**: Under 10MB for easy storage and transfer

## Implementation in Vital Drops

### Backend Service

The [BlockchainService](file:///Users/yuvi/Downloads/vital-drops%203/backend/services/blockchainService.js) handles NFT creation with enhanced image support:

```javascript
// Mint a blood packet NFT with image
const bloodPacketData = {
  bloodUnitId: "BLD-2025-04-001",
  bloodType: "O+",
  collectionDate: new Date().toISOString(),
  expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(),
  donorId: "DONOR_001",
  hospitalId: "HOSPITAL_001",
  status: "available",
  imageUrl: "https://example.com/blood-packet-image.png",
  volume: "450ml",
  collectionCenter: "Pune Blood Bank",
  additionalMetadata: {
    temperature: "4°C",
    storageLocation: "Refrigerator Unit 3"
  }
};

const nftResult = await blockchainService.mintBloodPacket(bloodPacketData);
```

The enhanced service now returns additional information:
```javascript
{
  nftId: "BP_1234567",
  assetId: 1234567,
  transactionId: "XYZ...",
  confirmedRound: 123456,
  metadata: {...},
  imageUrl: "https://ipfs.io/ipfs/QmImageHash...",
  metadataUrl: "https://ipfs.io/ipfs/QmMetadataHash..."
}
```

### Frontend Display

The [blockchain page](file:///Users/yuvi/Downloads/vital-drops%203/app/dashboard/hospital/blockchain/page.tsx) displays NFT images in the transaction table:

```jsx
<td className="py-3 px-4">
  {transaction.imageUrl ? (
    <img 
      src={transaction.imageUrl} 
      alt="Blood Packet" 
      className="w-12 h-12 rounded-md object-cover border"
      onError={(e) => {
        // Handle broken images gracefully
        const target = e.target as HTMLImageElement;
        target.src = "https://placehold.co/48x48?text=NFT";
      }}
    />
  ) : (
    <div className="w-12 h-12 rounded-md bg-gray-200 flex items-center justify-center border">
      <ImageIcon className="h-6 w-6 text-gray-400" />
    </div>
  )}
</td>
```

## Testing NFT Images

To test NFT image functionality:

1. Run the enhanced test script:
```bash
cd backend
node testImageNFT.js
```

2. Check the ASA on AlgoExplorer:
   - Go to https://testnet.algoexplorer.io/
   - Search for the ASA ID returned by the mint function
   - Verify the metadata URL is correctly stored in the `url` field
   - Click on the metadata URL to view the JSON metadata with image information

## Best Practices

1. **Use IPFS for Production**: For production deployments, store images and metadata on IPFS for decentralization and permanence.

2. **Image Optimization**: Optimize images for web use to reduce storage costs and improve loading times.

3. **Fallback Images**: Always provide fallback images in case the primary image URL is unavailable.

4. **Metadata Standards**: Follow NFT metadata standards like the ones used by popular marketplaces for compatibility.

5. **Security**: Validate and sanitize all image URLs to prevent security issues.

6. **Default Images**: Provide meaningful default images that represent the type of blood packet.

## Example Image Sources

For development and testing, you can use:

1. **Placeholder Services**:
   - https://placehold.co/512x512?text=Blood+Packet
   - https://picsum.photos/512/512

2. **Unsplash** (with proper attribution):
   - https://unsplash.com/photos/medical-blood-bag-images

3. **Custom Illustrations**: Create simple blood bag illustrations for a consistent look.

## Troubleshooting

### Common Issues

1. **Image Not Displaying**: 
   - Check that the URL is accessible
   - Verify CORS settings if hosting images on your own server
   - Ensure the image format is supported

2. **ASA Creation Fails**:
   - Verify the account has sufficient ALGO for transaction fees
   - Check that the URL is properly formatted

3. **IPFS Issues**:
   - Ensure you're using a reliable IPFS pinning service
   - Verify the IPFS hash is correct

4. **Metadata Not Found**:
   - Check that the metadata URL is correctly formed
   - Verify the JSON structure follows NFT metadata standards

### Getting Help

If you encounter issues with NFT images:
1. Check the Algorand [developer documentation](https://developer.algorand.org/)
2. Review the [Algorand Discord](https://discord.com/invite/algorand)
3. Consult IPFS documentation if using decentralized storage

## API Reference

### NFTImageHelper Class

Utility functions for handling NFT images:

#### `uploadImageToIPFS(imageUrl, fileName)`
Uploads an image to IPFS
- `imageUrl`: URL of the image to upload
- `fileName`: Name for the file
- Returns: IPFS URL

#### `createNFTMetadata(bloodPacketData, imageUrl)`
Creates standardized NFT metadata
- `bloodPacketData`: Blood packet information
- `imageUrl`: URL to the image
- Returns: Metadata object

#### `uploadMetadataToIPFS(metadata)`
Uploads metadata JSON to IPFS
- `metadata`: Metadata object to upload
- Returns: IPFS URL

#### `isValidImageUrl(url)`
Validates an image URL
- `url`: URL to validate
- Returns: Boolean indicating validity

### BlockchainService Methods

#### `mintBloodPacket(bloodPacketData)`
Creates a new blood packet NFT with image support
- `bloodPacketData`: Object containing blood packet information
- Returns: Object with NFT details including image and metadata URLs