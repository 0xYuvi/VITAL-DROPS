"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Copy, 
  ExternalLink, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  QrCode,
  Scan
} from "lucide-react";
import { mintBloodPacket, updateBloodPacketTelemetry, burnBloodPacket } from "@/lib/blockchain";

interface BloodPacketData {
  donorId: string;
  bloodType: string;
  collectionDate: string;
  expiryDate: string;
  hospitalId: string;
  status: string;
}

export default function AlgorandTracker() {
  const [bloodPacketId, setBloodPacketId] = useState<string>("");
  const [transactionId, setTransactionId] = useState<string>("");
  const [status, setStatus] = useState<string>("idle");
  const [error, setError] = useState<string>("");
  const [copied, setCopied] = useState<boolean>(false);

  const handleMintBloodPacket = async () => {
    try {
      setStatus("minting");
      setError("");
      
      // Sample blood packet data
      const bloodPacketData: BloodPacketData = {
        donorId: "DONOR_001",
        bloodType: "O+",
        collectionDate: new Date().toISOString(),
        expiryDate: new Date(Date.now() + 42 * 24 * 60 * 60 * 1000).toISOString(),
        hospitalId: "",
        status: "available"
      };
      
      const result = await mintBloodPacket(bloodPacketData);
      setBloodPacketId(result.data.nftId);
      setTransactionId(result.data.transactionId);
      setStatus("minted");
    } catch (err) {
      setError("Failed to mint blood packet: " + (err as Error).message);
      setStatus("error");
    }
  };

  const handleUpdateTelemetry = async () => {
    try {
      if (!bloodPacketId) {
        setError("Please mint a blood packet first");
        return;
      }
      
      setStatus("updating");
      setError("");
      
      const telemetryData = {
        temperature: 4.2,
        humidity: 45,
        location: "Storage Unit A",
        timestamp: new Date().toISOString()
      };
      
      const result = await updateBloodPacketTelemetry(bloodPacketId, telemetryData);
      setTransactionId(result.data.transactionId);
      setStatus("updated");
    } catch (err) {
      setError("Failed to update telemetry: " + (err as Error).message);
      setStatus("error");
    }
  };

  const handleBurnBloodPacket = async () => {
    try {
      if (!bloodPacketId) {
        setError("Please mint a blood packet first");
        return;
      }
      
      setStatus("burning");
      setError("");
      
      const result = await burnBloodPacket(bloodPacketId);
      setTransactionId(result.data.transactionId);
      setStatus("burned");
    } catch (err) {
      setError("Failed to burn blood packet: " + (err as Error).message);
      setStatus("error");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const viewOnAlgoExplorer = () => {
    if (transactionId) {
      window.open(`https://testnet.algoexplorer.io/tx/${transactionId}`, '_blank');
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5 text-blue-600" />
          Algorand Blood Packet Tracker
        </CardTitle>
        <CardDescription>
          Track blood packets on the Algorand blockchain
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Button 
            onClick={handleMintBloodPacket}
            disabled={status === "minting"}
            className="gap-2"
          >
            <Scan className="h-4 w-4" />
            Mint Blood Packet
          </Button>
          <Button 
            onClick={handleUpdateTelemetry}
            disabled={status === "updating" || !bloodPacketId}
            variant="secondary"
            className="gap-2"
          >
            <Clock className="h-4 w-4" />
            Update Telemetry
          </Button>
          <Button 
            onClick={handleBurnBloodPacket}
            disabled={status === "burning" || !bloodPacketId}
            variant="destructive"
            className="gap-2"
          >
            <AlertCircle className="h-4 w-4" />
            Burn Blood Packet
          </Button>
        </div>

        {status !== "idle" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Blood Packet ID</p>
                <p className="text-sm text-gray-500 font-mono">{bloodPacketId || "Not minted yet"}</p>
              </div>
              {bloodPacketId && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => copyToClipboard(bloodPacketId)}
                >
                  <Copy className="h-4 w-4" />
                </Button>
              )}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Transaction ID</p>
                <p className="text-sm text-gray-500 font-mono">{transactionId || "No transaction yet"}</p>
              </div>
              {transactionId && (
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => copyToClipboard(transactionId)}
                  >
                    <Copy className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={viewOnAlgoExplorer}
                  >
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <p className="text-sm font-medium">Status</p>
                <div className="flex items-center gap-2">
                  {status === "minting" && (
                    <Badge variant="secondary">Minting...</Badge>
                  )}
                  {status === "minted" && (
                    <Badge variant="default">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Minted
                    </Badge>
                  )}
                  {status === "updating" && (
                    <Badge variant="secondary">Updating...</Badge>
                  )}
                  {status === "updated" && (
                    <Badge variant="default">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Updated
                    </Badge>
                  )}
                  {status === "burning" && (
                    <Badge variant="secondary">Burning...</Badge>
                  )}
                  {status === "burned" && (
                    <Badge variant="destructive">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Burned
                    </Badge>
                  )}
                  {status === "error" && (
                    <Badge variant="destructive">Error</Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 text-red-700 rounded-lg text-sm">
            {error}
          </div>
        )}

        {copied && (
          <div className="p-2 bg-green-100 text-green-800 rounded text-sm text-center">
            Copied to clipboard!
          </div>
        )}

        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h4 className="font-medium text-blue-800 mb-2">About Algorand Integration</h4>
          <p className="text-sm text-blue-700">
            This demo shows how blood packets are tracked on the Algorand blockchain. 
            Each action creates an immutable record on the Algorand TestNet that can be 
            verified by anyone using a block explorer.
          </p>
          <Button 
            variant="outline" 
            size="sm" 
            className="mt-3 text-blue-700 border-blue-300 hover:bg-blue-100"
            onClick={() => window.open('https://algorand.com', '_blank')}
          >
            Learn More About Algorand
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}