import { NextResponse } from 'next/server';

// This would typically fetch from your blockchain service
// For now, we'll use mock data
const mockNFTs = [
  {
    id: "BP_748924705",
    assetId: 748924705,
    bloodUnitId: "BLD-2025-04-001",
    bloodType: "O+",
    donor: "John Doe",
    collectionDate: "2025-04-01",
    expiryDate: "2025-05-13",
    status: "Verified",
    transactionId: "PKAFQ2T7I3SNCYDJDG7UXIY3JPCHJLSH5LVSBM5JDAU5BS5RZMWA",
    imageUrl: "https://images.unsplash.com/photo-1589411745462-1d8d2c0f0eaf?w=512&h=512&fit=crop&crop=entropy",
    metadataUrl: "https://ipfs.io/ipfs/QmNHPzALY7fx6dg2HFnElC7kI1gWy8kNr3ZZICo51aySz5",
    attributes: [
      { trait_type: "Blood Type", value: "O+" },
      { trait_type: "Volume", value: "450ml" },
      { trait_type: "Collection Center", value: "Pune Blood Bank" },
      { trait_type: "Status", value: "Verified" },
      { trait_type: "Temperature", value: "4°C" },
      { trait_type: "Storage", value: "Refrigerator Unit 3" }
    ],
    history: [
      {
        action: "mint",
        timestamp: "2025-04-01T10:30:24Z",
        transactionId: "PKAFQ2T7I3SNCYDJDG7UXIY3JPCHJLSH5LVSBM5JDAU5BS5RZMWA",
        details: "Blood packet minted as NFT"
      },
      {
        action: "transfer",
        timestamp: "2025-04-01T14:15:30Z",
        transactionId: "XYZ789JKL456MNOPQRS123TUVW789",
        details: "Transferred to testing facility"
      },
      {
        action: "telemetry_update",
        timestamp: "2025-04-02T09:45:12Z",
        transactionId: "ABC123DEF456GHI789JKL012MNO",
        details: "Temperature updated to 4°C"
      }
    ]
  },
  {
    id: "BP_748924716",
    assetId: 748924716,
    bloodUnitId: "BLD-2025-04-002",
    bloodType: "A-",
    donor: "Jane Smith",
    collectionDate: "2025-04-02",
    expiryDate: "2025-05-14",
    status: "Available",
    transactionId: "E43WB4WGTQQNSVWICES6KUI4SGCKGVEVJRVW4242DYX7YWQGTP2Q",
    imageUrl: "https://placehold.co/512x512?text=Blood+Packet",
    metadataUrl: "https://ipfs.io/ipfs/QmWGUgB029LQKX36DWJserDK5vx1yxLeVCtqDBHJx6cvkx",
    attributes: [
      { trait_type: "Blood Type", value: "A-" },
      { trait_type: "Volume", value: "450ml" },
      { trait_type: "Collection Center", value: "Mumbai Blood Bank" },
      { trait_type: "Status", value: "Available" }
    ],
    history: [
      {
        action: "mint",
        timestamp: "2025-04-02T11:20:15Z",
        transactionId: "E43WB4WGTQQNSVWICES6KUI4SGCKGVEVJRVW4242DYX7YWQGTP2Q",
        details: "Blood packet minted as NFT"
      }
    ]
  }
];

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    
    // Find the NFT by ID
    const nft = mockNFTs.find(nft => nft.id === id);
    
    if (!nft) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'NFT not found'
        },
        { status: 404 }
      );
    }
    
    // In a real implementation, you would:
    // 1. Connect to your blockchain service
    // 2. Fetch the specific NFT from the blockchain
    // 3. Return the data
    
    return NextResponse.json({
      success: true,
      data: nft
    });
  } catch (error) {
    console.error('Failed to fetch NFT:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch NFT'
      },
      { status: 500 }
    );
  }
}