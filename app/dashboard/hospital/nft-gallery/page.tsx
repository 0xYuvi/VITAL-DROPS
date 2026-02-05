"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Eye, ExternalLink, Image as ImageIcon, Download, Share2, Loader2, Plus } from "lucide-react";
import Link from "next/link";

type NFT = {
  id: string;
  assetId: number;
  bloodUnitId: string;
  bloodType: string;
  donor: string;
  collectionDate: string;
  expiryDate: string;
  status: string;
  transactionId: string;
  imageUrl: string;
  metadataUrl: string;
  attributes: Array<{ trait_type: string; value: string }>;
  history?: Array<{ action: string; timestamp: string; transactionId: string; details: string }>;
};

export default function NFTGallery() {
  const [nfts, setNfts] = useState<NFT[]>([]);
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch NFTs from API
  useEffect(() => {
    const fetchNFTs = async () => {
      try {
        setLoading(true);
        const response = await fetch('/api/nfts');
        const data = await response.json();
        
        if (data.success) {
          setNfts(data.data);
        } else {
          setError(data.error || 'Failed to fetch NFTs');
        }
      } catch (err) {
        setError('Failed to fetch NFTs');
        console.error('Error fetching NFTs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNFTs();
  }, []);

  const openNFTModal = async (nft: NFT) => {
    try {
      // Fetch detailed NFT data
      const response = await fetch(`/api/nfts/${nft.id}`);
      const data = await response.json();
      
      if (data.success) {
        setSelectedNFT(data.data);
      } else {
        setSelectedNFT(nft); // Fallback to basic data
      }
    } catch (err) {
      console.error('Error fetching NFT details:', err);
      setSelectedNFT(nft); // Fallback to basic data
    }
    setIsModalOpen(true);
  };

  const closeNFTModal = () => {
    setIsModalOpen(false);
    setSelectedNFT(null);
  };

  const viewOnAlgoExplorer = (assetId: number) => {
    window.open(`https://testnet.algoexplorer.io/asset/${assetId}`, '_blank');
  };

  const downloadMetadata = (metadataUrl: string) => {
    window.open(metadataUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-red-600 font-medium">Error: {error}</p>
          <Button 
            className="mt-4" 
            onClick={() => window.location.reload()}
          >
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Blood Packet NFT Gallery</h1>
          <p className="text-gray-500">View and manage your blood packet NFT collection</p>
        </div>
        <Link href="/dashboard/hospital/create-nft">
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Create New Blood Packet NFT
          </Button>
        </Link>
      </div>

      {/* Collection Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total NFTs</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-gray-900">{nfts.length}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Verified</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {nfts.filter(nft => nft.status === "Verified").length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">
              {nfts.filter(nft => nft.status === "Available").length}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-500">Total Volume</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-purple-600">
              {nfts.length * 0.45}L
            </p>
          </CardContent>
        </Card>
      </div>

      {/* NFT Grid */}
      <Card>
        <CardHeader>
          <CardTitle>Your Blood Packet NFTs</CardTitle>
          <CardDescription>Collection of blood packet NFTs on the Algorand blockchain</CardDescription>
        </CardHeader>
        <CardContent>
          {nfts.length === 0 ? (
            <div className="text-center py-12">
              <ImageIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No NFTs found</h3>
              <p className="mt-1 text-sm text-gray-500">
                Get started by creating a new blood packet NFT.
              </p>
              <div className="mt-6">
                <Link href="/dashboard/hospital/create-nft">
                  <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create New Blood Packet NFT
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {nfts.map((nft) => (
                <div 
                  key={nft.id} 
                  className="border rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => openNFTModal(nft)}
                >
                  <div className="aspect-square bg-gray-100 relative">
                    {nft.imageUrl ? (
                      <img 
                        src={nft.imageUrl} 
                        alt={`Blood Packet ${nft.bloodUnitId}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://placehold.co/400x400?text=NFT+Image";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <ImageIcon className="h-12 w-12 text-gray-400" />
                      </div>
                    )}
                    <Badge className="absolute top-2 right-2" variant="secondary">
                      {nft.bloodType}
                    </Badge>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 truncate">{nft.bloodUnitId}</h3>
                    <p className="text-sm text-gray-500">Collected: {nft.collectionDate}</p>
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant={nft.status === "Verified" ? "default" : "secondary"}>
                        {nft.status}
                      </Badge>
                      <span className="text-xs text-gray-500">#{nft.assetId}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* NFT Detail Modal */}
      {isModalOpen && selectedNFT && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedNFT.bloodUnitId}</h2>
                  <p className="text-gray-500">Blood Packet NFT on Algorand</p>
                </div>
                <Button variant="ghost" onClick={closeNFTModal}>×</Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                {/* NFT Image */}
                <div>
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    {selectedNFT.imageUrl ? (
                      <img 
                        src={selectedNFT.imageUrl} 
                        alt={`Blood Packet ${selectedNFT.bloodUnitId}`}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "https://placehold.co/512x512?text=NFT+Image";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <ImageIcon className="h-16 w-16 text-gray-400" />
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2 mt-4">
                    <Button 
                      className="flex-1 gap-2"
                      onClick={() => viewOnAlgoExplorer(selectedNFT.assetId)}
                    >
                      <ExternalLink className="h-4 w-4" />
                      View on AlgoExplorer
                    </Button>
                    <Button 
                      variant="outline" 
                      className="gap-2"
                      onClick={() => downloadMetadata(selectedNFT.metadataUrl)}
                    >
                      <Download className="h-4 w-4" />
                      Metadata
                    </Button>
                  </div>
                </div>

                {/* NFT Details */}
                <div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Details</h3>
                      <div className="mt-3 space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Asset ID</span>
                          <span className="font-medium">#{selectedNFT.assetId}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Blood Type</span>
                          <span className="font-medium">{selectedNFT.bloodType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Collection Date</span>
                          <span className="font-medium">{selectedNFT.collectionDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Expiry Date</span>
                          <span className="font-medium">{selectedNFT.expiryDate}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Donor</span>
                          <span className="font-medium">{selectedNFT.donor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Status</span>
                          <Badge variant={selectedNFT.status === "Verified" ? "default" : "secondary"}>
                            {selectedNFT.status}
                          </Badge>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Attributes</h3>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        {selectedNFT.attributes.map((attr: any, index: number) => (
                          <div key={index} className="border rounded-lg p-3">
                            <p className="text-xs text-gray-500">{attr.trait_type}</p>
                            <p className="font-medium">{attr.value}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {selectedNFT.history && selectedNFT.history.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">History</h3>
                        <div className="mt-3 space-y-3">
                          {selectedNFT.history.map((event, index) => (
                            <div key={index} className="border-l-2 border-indigo-200 pl-4 py-1">
                              <div className="flex justify-between">
                                <span className="font-medium capitalize">{event.action.replace('_', ' ')}</span>
                                <span className="text-sm text-gray-500">
                                  {new Date(event.timestamp).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-sm text-gray-600">{event.details}</p>
                              <p className="text-xs text-gray-500 mt-1 font-mono truncate">
                                {event.transactionId}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">Blockchain Info</h3>
                      <div className="mt-3 space-y-3">
                        <div className="flex justify-between">
                          <span className="text-gray-500">Network</span>
                          <span className="font-medium">Algorand TestNet</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Transaction ID</span>
                          <p className="font-mono text-sm mt-1 truncate">{selectedNFT.transactionId}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Metadata URL</span>
                          <p className="font-mono text-sm mt-1 truncate text-blue-600 hover:underline cursor-pointer" onClick={() => window.open(selectedNFT.metadataUrl, '_blank')}>
                            {selectedNFT.metadataUrl}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info Section */}
      <Card>
        <CardHeader>
          <CardTitle>Understanding Blood Packet NFTs</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border rounded-lg p-4">
              <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                <ImageIcon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Visual Representation</h3>
              <p className="text-sm text-gray-500 mt-2">
                Each blood packet NFT has a unique visual representation that can include medical imagery, 
                abstract designs, or custom artwork related to blood donation.
              </p>
            </div>
            
            <div className="border rounded-lg p-4">
              <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                <Eye className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Immutable Record</h3>
              <p className="text-sm text-gray-500 mt-2">
                The NFT contains immutable records of the blood packet's journey, from collection to transfusion, 
                stored permanently on the Algorand blockchain.
              </p>
            </div>
            
            <div className="border rounded-lg p-4">
              <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-3">
                <Share2 className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Transferable Asset</h3>
              <p className="text-sm text-gray-500 mt-2">
                Blood packet NFTs can be transferred between authorized entities in the blood supply chain, 
                maintaining a complete audit trail of ownership.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}