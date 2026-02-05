const algosdk = require('algosdk');
const IPFSHelper = require('./ipfsHelper');

/**
 * Helper functions for handling NFT images in the Vital Drops system
 */

class NFTImageHelper {
  /**
   * Upload an image to IPFS
   * @param {String} imageUrl - URL to the image
   * @param {String} fileName - Name for the file
   * @returns {String} IPFS URL
   */
  static async uploadImageToIPFS(imageUrl, fileName) {
    try {
      // In a production implementation, you would:
      // 1. Download the image from imageUrl
      // 2. Upload it to IPFS
      // 3. Return the IPFS URL
      
      // For now, we'll use our IPFS helper to simulate the process
      return await IPFSHelper.uploadImageToIPFS(imageUrl);
    } catch (error) {
      console.error('Failed to upload image to IPFS:', error);
      // Fallback to the original URL if IPFS upload fails
      return imageUrl;
    }
  }

  /**
   * Create metadata JSON for the NFT
   * @param {Object} bloodPacketData - Blood packet data
   * @param {String} imageUrl - URL to the image
   * @returns {Object} Metadata object
   */
  static createNFTMetadata(bloodPacketData, imageUrl) {
    return {
      name: `Blood Packet ${bloodPacketData.bloodUnitId || 'Unknown'}`,
      description: `Blood packet of type ${bloodPacketData.bloodType || 'Unknown'} collected on ${bloodPacketData.collectionDate ? new Date(bloodPacketData.collectionDate).toLocaleDateString() : 'Unknown Date'}`,
      image: imageUrl,
      properties: {
        bloodType: bloodPacketData.bloodType || 'Unknown',
        collectionDate: bloodPacketData.collectionDate || null,
        expiryDate: bloodPacketData.expiryDate || null,
        donorId: bloodPacketData.donorId || null,
        hospitalId: bloodPacketData.hospitalId || null,
        status: bloodPacketData.status || 'Unknown',
        volume: bloodPacketData.volume || "450ml",
        collectionCenter: bloodPacketData.collectionCenter || "Unknown",
        ...(bloodPacketData.additionalMetadata || {})
      }
    };
  }

  /**
   * Upload metadata to IPFS and return the URL
   * @param {Object} metadata - Metadata to upload
   * @returns {String} URL to the metadata
   */
  static async uploadMetadataToIPFS(metadata) {
    try {
      // Upload the metadata to IPFS
      return await IPFSHelper.uploadMetadataToIPFS(metadata);
    } catch (error) {
      console.error('Failed to upload metadata to IPFS:', error);
      throw error;
    }
  }

  /**
   * Create an ASA with image metadata
   * @param {Object} algodClient - Algod client
   * @param {Object} account - Account object with addr and sk
   * @param {Object} bloodPacketData - Blood packet data
   * @param {String} imageUrl - URL to the image
   * @returns {Object} Transaction object
   */
  static async createBloodPacketASAWithImage(algodClient, account, bloodPacketData, imageUrl) {
    try {
      const suggestedParams = await algodClient.getTransactionParams().do();
      
      // Upload image to IPFS if it's not already an IPFS URL
      let finalImageUrl = imageUrl;
      if (imageUrl && !IPFSHelper.isValidIPFSUrl(imageUrl)) {
        finalImageUrl = await this.uploadImageToIPFS(imageUrl, `blood-packet-${bloodPacketData.bloodUnitId || Date.now()}.png`);
      }
      
      // Create metadata
      const metadata = this.createNFTMetadata(bloodPacketData, finalImageUrl);
      
      // Upload metadata to IPFS
      const metadataUrl = await this.uploadMetadataToIPFS(metadata);
      
      // Create a unique asset name using a timestamp
      const timestamp = Date.now();
      const assetName = `BloodPacket_${bloodPacketData.bloodUnitId || timestamp}`;
      
      // Create ASA transaction
      const txn = algosdk.makeAssetCreateTxnWithSuggestedParamsFromObject({
        from: account.addr.toString(),
        suggestedParams,
        assetName: assetName,
        unitName: "BP",
        total: 1, // Only one unit per blood packet
        decimals: 0,
        defaultFrozen: false,
        url: metadataUrl, // URL to metadata (which contains the image URL)
        manager: account.addr.toString(),
        reserve: account.addr.toString(),
        freeze: account.addr.toString(),
        clawback: account.addr.toString(),
        note: new TextEncoder().encode(JSON.stringify(bloodPacketData))
      });
      
      return { txn, metadataUrl, imageUrl: finalImageUrl };
    } catch (error) {
      console.error('Failed to create blood packet ASA with image:', error);
      throw error;
    }
  }
  
  /**
   * Validate image URL
   * @param {String} url - URL to validate
   * @returns {Boolean} Whether the URL is valid
   */
  static isValidImageUrl(url) {
    if (!url) return false;
    
    try {
      new URL(url);
      return true;
    } catch (error) {
      return false;
    }
  }
}

module.exports = NFTImageHelper;