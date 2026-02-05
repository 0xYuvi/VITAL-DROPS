# How to View Blood Packet NFTs Visually

This guide explains how to view your blood packet NFTs visually, similar to how famous NFTs are displayed in galleries and marketplaces.

## Newly Created ASAs for Testing

From the test run, two ASAs were successfully created:

1. **First ASA:**
   - Asset ID: `749031391`
   - View at: https://testnet.algoexplorer.io/asset/749031391

2. **Second ASA:**
   - Asset ID: `749031392`
   - View at: https://testnet.algoexplorer.io/asset/749031392

## Viewing NFTs on AlgoExplorer

### Step 1: Visit AlgoExplorer
1. Open your browser and go to: https://testnet.algoexplorer.io/
2. This is the TestNet version of AlgoExplorer (Vital Drops uses TestNet)

### Step 2: Search for Your ASA
1. In the search bar, enter your Asset ID (e.g., `749031391`)
2. Click search or press Enter

### Step 3: View ASA Details
You should see details including:
- Asset Name (e.g., "BloodPacket_BLD-2025-04-001")
- Unit Name ("BP")
- Total Supply (1, indicating it's an NFT)
- Creator Address
- URL field (contains link to metadata/image)
- Manager, Reserve, Freeze, and Clawback addresses

### Step 4: View the Image
1. Click on the URL in the ASA details
2. This will take you to the metadata JSON file
3. Look for the "image" field in the JSON
4. Click on the image URL to view the NFT artwork

## Viewing NFTs in the Vital Drops Application

### NFT Gallery
1. Start the application:
   ```bash
   npm run dev
   ```
2. Visit http://localhost:3000
3. Log in as a hospital user
4. Click "NFT Gallery" in the sidebar
5. View your NFTs in a grid layout similar to NFT marketplaces

### Blockchain Verification Page
1. In the hospital dashboard, click "Blockchain"
2. View transactions in a table format
3. Each transaction shows:
   - NFT image
   - Blood unit details
   - Status
   - Actions to view on AlgoExplorer

## Understanding What Makes These Real NFTs

### Algorand Standard Assets (ASAs)
Your blood packet NFTs are implemented as ASAs with:
- Total supply of 1 (making them non-fungible)
- 0 decimals (non-divisible)
- Unique metadata in the URL field
- Proper ownership and transfer capabilities

### Visual Representation
Each NFT includes:
1. **Image**: Visual representation of the blood packet
2. **Metadata**: Detailed information in JSON format
3. **Attributes**: Properties like blood type, volume, collection date
4. **Ownership History**: Complete blockchain transaction history

## Comparing to Famous NFT Collections

### Similarities to Popular NFTs
1. **Unique Visual Identity**: Each NFT has a distinct image
2. **Metadata Standards**: Follows NFT metadata conventions
3. **Ownership Tracking**: Clear ownership history on blockchain
4. **Transferability**: Can be transferred between accounts
5. **Verifiable Authenticity**: Immutable record on blockchain

### Differences from Art NFTs
1. **Purpose**: Designed for medical tracking rather than art
2. **Metadata**: Contains medical/healthcare information
3. **Utility**: Provides real-world value in blood supply chain
4. **Compliance**: Follows healthcare data standards

## Troubleshooting Common Issues

### Issue 1: "Sorry, we couldn't find this ASA"
**Solution**: Make sure you're using the numeric Asset ID, not the NFT ID
- ❌ Wrong: BP_749031391
- ✅ Correct: 749031391

### Issue 2: Image Not Loading
**Solution**: 
1. Check the URL field in the ASA details
2. Verify the metadata JSON structure
3. Ensure the image URL is accessible

### Issue 3: Metadata Not Found
**Solution**:
1. Click the URL in the ASA details
2. Verify it leads to a valid JSON file
3. Check that the JSON contains an "image" field

## Best Practices for NFT Visualization

### For Developers
1. Always use Asset ID (number) for blockchain interactions
2. Store images and metadata on IPFS for permanence
3. Follow NFT metadata standards for compatibility
4. Provide fallback images for better user experience

### For Users
1. Use the NFT Gallery for visual browsing
2. Click "View ASA" to see blockchain details
3. Check metadata for complete information
4. Verify authenticity on AlgoExplorer

## Example of a Complete NFT View

When you view your ASA on AlgoExplorer, you'll see:

```
Asset Details:
┌─────────────────────────────────────────┐
│ Name:        BloodPacket_BLD-2025-04-001│
│ Unit Name:   BP                         │
│ Asset ID:    749031391                  │
│ Creator:     3NGRHLYSQY6SW7GSXC53TNMHLQ │
│ Total Supply:1                          │
│ Decimals:    0                          │
│ URL:         https://ipfs.io/ipfs/Qm... │
└─────────────────────────────────────────┘
```

Clicking the URL will show metadata like:
```json
{
  "name": "Blood Packet BLD-2025-04-001",
  "description": "O+ blood packet collected on November 2, 2025",
  "image": "https://ipfs.io/ipfs/QmwiN70TX0waEuDcmk5WDAGl38W3mDKFQXUoiLMOlCAmdA",
  "properties": {
    "bloodType": "O+",
    "collectionDate": "2025-11-02T20:35:43.086Z",
    "volume": "450ml"
  }
}
```

And clicking the image URL will show the visual representation of your NFT.

## Conclusion

Your blood packet NFTs are now fully functional and can be viewed both in the Vital Drops application and on AlgoExplorer. They follow the same standards as popular NFT collections, with the added benefit of real-world utility in healthcare tracking.

To view your new NFTs:
1. Visit https://testnet.algoexplorer.io/asset/749031391
2. Visit https://testnet.algoexplorer.io/asset/749031392
3. Or explore them visually in the NFT Gallery at http://localhost:3000/dashboard/hospital/nft-gallery