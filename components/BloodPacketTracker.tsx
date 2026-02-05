'use client';

import { useState, useEffect } from 'react';
import { getBloodPackets } from '@/lib/api';

interface BloodPacket {
  id: number;
  bloodType: string;
  donorId: string;
  collectionTime: string;
  expiryTime: string;
  status: string;
  location: string;
  temperature: number | null;
  nftId: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function BloodPacketTracker() {
  const [bloodPackets, setBloodPackets] = useState<BloodPacket[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch blood packets from backend
  useEffect(() => {
    const fetchPackets = async () => {
      try {
        setLoading(true);
        const packets = await getBloodPackets();
        setBloodPackets(packets);
        setError(null);
      } catch (err) {
        console.error('Error fetching blood packets:', err);
        // Set a friendly error message but also provide mock data as fallback
        setError('Using demo data - unable to connect to server');
        
        // Set mock data for demo purposes
        setBloodPackets([
          {
            id: 1,
            bloodType: 'O+',
            donorId: 'DONOR-001',
            collectionTime: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
            expiryTime: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'available',
            location: 'General Collection Center',
            temperature: 4,
            nftId: 'BP_123456789',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          },
          {
            id: 2,
            bloodType: 'A-',
            donorId: 'DONOR-002',
            collectionTime: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
            expiryTime: new Date(Date.now() + 40 * 24 * 60 * 60 * 1000).toISOString(),
            status: 'allocated',
            location: 'Emergency Room',
            temperature: 4,
            nftId: 'BP_123456790',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchPackets();
  }, []);

  if (loading) {
    return <div className="p-4">Loading blood packets...</div>;
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Blood Packet Tracker</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      
      {/* Display blood packets */}
      <div>
        <h3 className="text-xl font-semibold mb-3">Recent Blood Packets</h3>
        {bloodPackets.length === 0 ? (
          <p>No blood packets found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {bloodPackets.map((packet) => (
              <div key={packet.id} className="border rounded p-4">
                <h4 className="font-bold text-lg">Packet #{packet.id}</h4>
                <p><span className="font-medium">Blood Type:</span> {packet.bloodType}</p>
                <p><span className="font-medium">Donor ID:</span> {packet.donorId}</p>
                <p><span className="font-medium">Status:</span> {packet.status}</p>
                <p><span className="font-medium">Location:</span> {packet.location}</p>
                <p><span className="font-medium">Collection:</span> {new Date(packet.collectionTime).toLocaleString()}</p>
                <p><span className="font-medium">Expiry:</span> {new Date(packet.expiryTime).toLocaleString()}</p>
                {packet.temperature && (
                  <p><span className="font-medium">Temperature:</span> {packet.temperature}°C</p>
                )}
                {packet.nftId && (
                  <p><span className="font-medium">NFT ID:</span> {packet.nftId}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}