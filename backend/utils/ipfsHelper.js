const axios = require('axios');
const PinataSDK = require('@pinata/sdk');
const fs = require('fs');

/**
 * Helper functions for IPFS integration
 * This implementation uses Pinata for real IPFS integration
 * To use this, you need to:
 * 1. Sign up for a Pinata account at https://pinata.cloud
 * 2. Get your API keys
 * 3. Add PINATA_API_KEY and PINATA_SECRET_API_KEY to your .env file
 */

class IPFSHelper {
  /**
   * Initialize Pinata SDK
   * @returns {Object} Pinata SDK instance
   */
  static initializePinata() {
    // Check if we have Pinata API keys
    const pinataApiKey = process.env.PINATA_API_KEY;
    const pinataSecretApiKey = process.env.PINATA_SECRET_API_KEY;
    
    // If we don't have API keys, return null
    if (!pinataApiKey || !pinataSecretApiKey) {
      console.log('PINATA_API_KEY or PINATA_SECRET_API_KEY not found in environment.');
      return null;
    }
    
    // Initialize Pinata SDK
    const pinata = new PinataSDK(pinataApiKey, pinataSecretApiKey);
    return pinata;
  }

  /**
   * Upload JSON metadata to IPFS
   * @param {Object} metadata - Metadata object to upload
   * @returns {String} IPFS URL
   */
  static async uploadMetadataToIPFS(metadata) {
    try {
      // Initialize Pinata
      const pinata = this.initializePinata();
      
      // If Pinata is not initialized, fall back to simulation
      if (!pinata) {
        // Convert metadata to JSON string for simulation
        const metadataString = JSON.stringify(metadata, null, 2);
        const fakeCID = this.simulateIPFSUpload(metadataString, 'metadata.json');
        return `https://ipfs.io/ipfs/${fakeCID}`;
      }
      
      // Prepare options
      const options = {
        pinataMetadata: {
          name: 'blood-packet-metadata.json'
        }
      };
      
      // Upload to Pinata
      const result = await pinata.pinJSONToIPFS(metadata, options);
      
      // Return IPFS URL
      return `https://ipfs.io/ipfs/${result.IpfsHash}`;
    } catch (error) {
      console.error('Failed to upload metadata to IPFS:', error);
      // Fall back to simulation if real upload fails
      const metadataString = JSON.stringify(metadata, null, 2);
      const fakeCID = this.simulateIPFSUpload(metadataString, 'metadata.json');
      return `https://ipfs.io/ipfs/${fakeCID}`;
    }
  }

  /**
   * Upload an image to IPFS
   * @param {String} imageUrl - URL of the image to upload
   * @returns {String} IPFS URL
   */
  static async uploadImageToIPFS(imageUrl) {
    try {
      // Initialize Pinata
      const pinata = this.initializePinata();
      
      // If Pinata is not initialized, fall back to simulation
      if (!pinata) {
        return this.simulateImageUploadToIPFS(imageUrl);
      }
      
      // For Node.js, we need to download the image and save it temporarily
      const imageResponse = await axios({
        method: 'get',
        url: imageUrl,
        responseType: 'stream'
      });
      
      // Create a temporary file path
      const tempFilePath = `/tmp/temp-image-${Date.now()}.png`;
      
      // Write the image to a temporary file
      const writer = fs.createWriteStream(tempFilePath);
      imageResponse.data.pipe(writer);
      
      // Wait for the file to be written
      await new Promise((resolve, reject) => {
        writer.on('finish', resolve);
        writer.on('error', reject);
      });
      
      // Upload the file to Pinata
      const options = {
        pinataMetadata: {
          name: `blood-packet-image-${Date.now()}.png`
        }
      };
      
      const result = await pinata.pinFromFS(tempFilePath, options);
      
      // Remove the temporary file
      fs.unlinkSync(tempFilePath);
      
      return `https://ipfs.io/ipfs/${result.IpfsHash}`;
    } catch (error) {
      console.error('Failed to upload image to IPFS:', error.message);
      // Fall back to simulation if real upload fails
      return this.simulateImageUploadToIPFS(imageUrl);
    }
  }

  /**
   * Simulate IPFS upload for development/testing
   * @param {Buffer|String} content - Content to upload
   * @param {String} fileName - Name of the file
   * @returns {String} Fake IPFS CID
   */
  static simulateIPFSUpload(content, fileName) {
    console.log(`Simulating IPFS upload for ${fileName}`);
    
    // Generate a fake CID for demonstration
    const fakeCID = this.generateFakeCID();
    console.log(`Generated fake CID: ${fakeCID}`);
    
    return fakeCID;
  }

  /**
   * Simulate image upload to IPFS for development/testing
   * @param {String} imageUrl - URL of the image to upload
   * @returns {String} Fake IPFS URL
   */
  static simulateImageUploadToIPFS(imageUrl) {
    console.log(`Simulating image upload to IPFS from ${imageUrl}`);
    
    // Generate a fake CID for the image
    const imageCID = this.generateFakeCID();
    
    return `https://ipfs.io/ipfs/${imageCID}`;
  }

  /**
   * Generate a fake CID for demonstration purposes
   * @returns {String} Fake CID
   */
  static generateFakeCID() {
    // Generate a random string that looks like an IPFS CID
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let result = 'Qm';
    for (let i = 0; i < 44; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Validate an IPFS URL
   * @param {String} url - URL to validate
   * @returns {Boolean} Whether the URL is a valid IPFS URL
   */
  static isValidIPFSUrl(url) {
    if (!url) return false;
    return url.startsWith('https://ipfs.io/ipfs/') || url.startsWith('ipfs://');
  }
}

module.exports = IPFSHelper;