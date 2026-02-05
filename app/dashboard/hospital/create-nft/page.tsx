"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  Image as ImageIcon,
  QrCode,
  ExternalLink
} from "lucide-react";
import { mintBloodPacket } from "@/lib/blockchain";

interface BloodPacketData {
  donorId: string;
  bloodType: string;
  collectionDate: string;
  expiryDate: string;
  hospitalId: string;
  status: string;
  volume?: string;
  imageUrl?: string;
  collectionCenter?: string;
  additionalMetadata?: Record<string, string>;
}

export default function CreateNFT() {
  const [bloodPacketData, setBloodPacketData] = useState<BloodPacketData>({
    donorId: "",
    bloodType: "",
    collectionDate: new Date().toISOString().split('T')[0],
    expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    hospitalId: "",
    status: "available",
    volume: "450ml",
    imageUrl: "",
    collectionCenter: "",
    additionalMetadata: {}
  });
  
  const [isCreating, setIsCreating] = useState(false);
  const [result, setResult] = useState<{
    success: boolean;
    message: string;
    data?: any;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleInputChange = (field: keyof BloodPacketData, value: string) => {
    setBloodPacketData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!bloodPacketData.donorId || !bloodPacketData.bloodType || !bloodPacketData.hospitalId) {
      setResult({
        success: false,
        message: "Please fill in all required fields"
      });
      return;
    }

    setIsCreating(true);
    setResult(null);

    try {
      const result = await mintBloodPacket(bloodPacketData);
      
      setResult({
        success: true,
        message: "Blood packet NFT created successfully!",
        data: result.data
      });
      
      // Reset form
      setBloodPacketData({
        donorId: "",
        bloodType: "",
        collectionDate: new Date().toISOString().split('T')[0],
        expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        hospitalId: "",
        status: "available",
        volume: "450ml",
        imageUrl: "",
        collectionCenter: "",
        additionalMetadata: {}
      });
    } catch (error) {
      setResult({
        success: false,
        message: `Failed to create NFT: ${(error as Error).message}`
      });
    } finally {
      setIsCreating(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const viewOnAlgoExplorer = (assetId: number) => {
    window.open(`https://testnet.algoexplorer.io/asset/${assetId}`, '_blank');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Create Blood Packet NFT</h1>
        <p className="text-gray-500">Mint a new blood packet as an NFT on the Algorand blockchain</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Blood Packet Information</CardTitle>
              <CardDescription>Enter the details for the new blood packet NFT</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="donorId">Donor ID *</Label>
                    <Input
                      id="donorId"
                      value={bloodPacketData.donorId}
                      onChange={(e) => handleInputChange('donorId', e.target.value)}
                      placeholder="Enter donor ID"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="bloodType">Blood Type *</Label>
                    <Select 
                      value={bloodPacketData.bloodType} 
                      onValueChange={(value) => handleInputChange('bloodType', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select blood type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="collectionDate">Collection Date</Label>
                    <Input
                      id="collectionDate"
                      type="date"
                      value={bloodPacketData.collectionDate}
                      onChange={(e) => handleInputChange('collectionDate', e.target.value)}
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="expiryDate">Expiry Date</Label>
                    <Input
                      id="expiryDate"
                      type="date"
                      value={bloodPacketData.expiryDate}
                      onChange={(e) => handleInputChange('expiryDate', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="hospitalId">Hospital ID *</Label>
                    <Input
                      id="hospitalId"
                      value={bloodPacketData.hospitalId}
                      onChange={(e) => handleInputChange('hospitalId', e.target.value)}
                      placeholder="Enter hospital ID"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="collectionCenter">Collection Center</Label>
                    <Input
                      id="collectionCenter"
                      value={bloodPacketData.collectionCenter || ''}
                      onChange={(e) => handleInputChange('collectionCenter', e.target.value)}
                      placeholder="Enter collection center"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="volume">Volume</Label>
                    <Select 
                      value={bloodPacketData.volume || '450ml'} 
                      onValueChange={(value) => handleInputChange('volume', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="250ml">250ml</SelectItem>
                        <SelectItem value="350ml">350ml</SelectItem>
                        <SelectItem value="450ml">450ml</SelectItem>
                        <SelectItem value="500ml">500ml</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="status">Status</Label>
                    <Select 
                      value={bloodPacketData.status} 
                      onValueChange={(value) => handleInputChange('status', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="available">Available</SelectItem>
                        <SelectItem value="in-transit">In Transit</SelectItem>
                        <SelectItem value="allocated">Allocated</SelectItem>
                        <SelectItem value="used">Used</SelectItem>
                        <SelectItem value="expired">Expired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="imageUrl">Image URL (Optional)</Label>
                  <Input
                    id="imageUrl"
                    value={bloodPacketData.imageUrl || ''}
                    onChange={(e) => handleInputChange('imageUrl', e.target.value)}
                    placeholder="https://example.com/image.png"
                  />
                  <p className="text-sm text-gray-500">Add an image URL for visual representation of the blood packet</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="additionalInfo">Additional Information</Label>
                  <Textarea
                    id="additionalInfo"
                    placeholder="Enter any additional information about this blood packet"
                    rows={3}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isCreating}
                >
                  {isCreating ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating NFT...
                    </>
                  ) : (
                    <>
                      <QrCode className="mr-2 h-4 w-4" />
                      Create Blood Packet NFT
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Preview and Info Section */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Preview</CardTitle>
              <CardDescription>How your NFT will appear</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border rounded-xl overflow-hidden">
                <div className="aspect-square bg-gray-100 relative">
                  {bloodPacketData.imageUrl ? (
                    <img 
                      src={bloodPacketData.imageUrl} 
                      alt="Blood Packet Preview" 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "https://placehold.co/400x400?text=NFT+Preview";
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-200">
                      <ImageIcon className="h-12 w-12 text-gray-400" />
                    </div>
                  )}
                  <Badge className="absolute top-2 right-2" variant="secondary">
                    {bloodPacketData.bloodType || 'Select Type'}
                  </Badge>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900">
                    {bloodPacketData.donorId || 'Enter Donor ID'}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Collected: {bloodPacketData.collectionDate || 'Today'}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant={bloodPacketData.status === "available" ? "default" : "secondary"}>
                      {bloodPacketData.status || 'Available'}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      {bloodPacketData.volume || '450ml'}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Blockchain Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Network</span>
                  <span className="font-medium">Algorand TestNet</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Asset Type</span>
                  <span className="font-medium">ASA (NFT)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Transaction Fee</span>
                  <span className="font-medium">0.001 ALGO</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Confirmation Time</span>
                  <span className="font-medium">~4.5 seconds</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Result Display */}
      {result && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {result.success ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <AlertCircle className="h-5 w-5 text-red-600" />
              )}
              {result.success ? 'Success!' : 'Error'}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className={`${result.success ? 'text-green-700' : 'text-red-700'}`}>
              {result.message}
            </p>
            
            {result.success && result.data && (
              <div className="mt-4 space-y-3 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium">NFT Details:</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-gray-500">NFT ID:</span>
                    <span className="ml-2 font-mono">{result.data.nftId}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-2 h-6 w-6 p-0"
                      onClick={() => copyToClipboard(result.data.nftId)}
                    >
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </Button>
                  </div>
                  <div>
                    <span className="text-gray-500">Asset ID:</span>
                    <span className="ml-2 font-mono">{result.data.assetId}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-2 h-6 w-6 p-0"
                      onClick={() => copyToClipboard(result.data.assetId.toString())}
                    >
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </Button>
                  </div>
                  <div className="md:col-span-2">
                    <span className="text-gray-500">Transaction ID:</span>
                    <span className="ml-2 font-mono text-xs">{result.data.transactionId}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="ml-2 h-6 w-6 p-0"
                      onClick={() => copyToClipboard(result.data.transactionId)}
                    >
                      <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </Button>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button
                    onClick={() => viewOnAlgoExplorer(result.data.assetId)}
                    className="gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View on AlgoExplorer
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.open('/dashboard/hospital/nft-gallery', '_blank')}
                  >
                    View in Gallery
                  </Button>
                </div>
                
                {copied && (
                  <div className="text-green-600 text-sm">✓ Copied to clipboard!</div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}