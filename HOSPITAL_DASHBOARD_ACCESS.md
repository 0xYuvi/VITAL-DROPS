# Accessing the Hospital Dashboard and NFT Creation Feature

## How to Access the Hospital Dashboard

1. **Visit the Application**: Open your browser and go to `http://localhost:3000`

2. **Navigate to Authentication**: Click on the "Hospital" button on the welcome screen, or go directly to `/auth/login/hospital`

3. **Login or Signup**: 
   - For testing purposes, you can use dummy credentials
   - After successful login, your user type will be saved as "hospital" in localStorage

4. **Automatic Redirect**: After login, you'll be automatically redirected to the hospital dashboard at `/dashboard/hospital`

## Accessing the NFT Creation Feature

Once logged in as a hospital user, you have multiple ways to access the NFT creation feature:

### Method 1: From Hospital Dashboard
- On the hospital dashboard page, you'll see a prominent "Create NFT" button in the header
- Click this button to go directly to the NFT creation page

### Method 2: From Sidebar Navigation
- In the left sidebar, you'll now see a "Create NFT" link under the hospital menu
- Click this link to access the NFT creation page

### Method 3: Direct URL Access
- You can directly access the NFT creation page at: `http://localhost:3000/dashboard/hospital/create-nft`

## NFT Creation Process

1. **Fill in Blood Packet Details**:
   - Donor ID
   - Blood Type (select from dropdown)
   - Collection and Expiry Dates
   - Hospital ID
   - Volume and Collection Center (optional)
   - Image URL (optional)

2. **Preview Your NFT**: See a live preview of how your NFT will appear

3. **Create NFT**: Click the "Create Blood Packet NFT" button to mint on the Algorand TestNet

4. **View Results**: After successful creation, you'll see:
   - NFT ID
   - Asset ID
   - Transaction ID
   - Option to view on AlgoExplorer
   - Option to view in the NFT Gallery

## NFT Gallery

After creating NFTs, you can view them in the gallery:
- Navigate to: `http://localhost:3000/dashboard/hospital/nft-gallery`
- Or click "NFT Gallery" in the sidebar

## Troubleshooting

If you're unable to see the "Create NFT" option in the sidebar:
1. Make sure you're logged in as a hospital user
2. Refresh the page to ensure the correct sidebar loads
3. Check that your browser's localStorage has the correct "userType" set to "hospital"

## Key Features Highlighted

- ✅ **Blockchain Integration**: Each blood packet becomes an NFT on Algorand TestNet
- ✅ **Real-time Tracking**: Complete history of each blood packet
- ✅ **Visual Representation**: Custom images for each NFT
- ✅ **Verification**: Direct links to AlgoExplorer for blockchain verification
- ✅ **Telemetry Updates**: Ability to update blood packet status and conditions