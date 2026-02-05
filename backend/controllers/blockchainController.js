// Blockchain Controller
class BlockchainController {
  // Create a new blood packet ASA
  static async createASA(req, res) {
    try {
      const blockchainService = req.app.locals.blockchainService;
      
      if (!blockchainService) {
        return res.status(500).json({
          success: false,
          error: 'Blockchain service not initialized'
        });
      }
      
      const result = await blockchainService.createBloodPacketASA();
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error in createASA controller:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // Mint a new blood packet
  static async mintBloodPacket(req, res) {
    try {
      const blockchainService = req.app.locals.blockchainService;
      
      if (!blockchainService) {
        return res.status(500).json({
          success: false,
          error: 'Blockchain service not initialized'
        });
      }
      
      const { bloodPacketData } = req.body;
      
      if (!bloodPacketData) {
        return res.status(400).json({
          success: false,
          error: 'Blood packet data is required'
        });
      }
      
      const result = await blockchainService.mintBloodPacket(bloodPacketData);
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error in mintBloodPacket controller:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // Update blood packet telemetry
  static async updateTelemetry(req, res) {
    try {
      const blockchainService = req.app.locals.blockchainService;
      
      if (!blockchainService) {
        return res.status(500).json({
          success: false,
          error: 'Blockchain service not initialized'
        });
      }
      
      const { nftId, telemetryData } = req.body;
      
      if (!nftId || !telemetryData) {
        return res.status(400).json({
          success: false,
          error: 'NFT ID and telemetry data are required'
        });
      }
      
      const result = await blockchainService.updateNFTTelemetry(nftId, telemetryData);
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error in updateTelemetry controller:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // Burn a blood packet
  static async burnBloodPacket(req, res) {
    try {
      const blockchainService = req.app.locals.blockchainService;
      
      if (!blockchainService) {
        return res.status(500).json({
          success: false,
          error: 'Blockchain service not initialized'
        });
      }
      
      const { nftId } = req.body;
      
      if (!nftId) {
        return res.status(400).json({
          success: false,
          error: 'NFT ID is required'
        });
      }
      
      const result = await blockchainService.burnBloodPacketNFT(nftId);
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error in burnBloodPacket controller:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // Get blood packet history
  static async getHistory(req, res) {
    try {
      const blockchainService = req.app.locals.blockchainService;
      
      if (!blockchainService) {
        return res.status(500).json({
          success: false,
          error: 'Blockchain service not initialized'
        });
      }
      
      const { nftId } = req.params;
      
      const result = await blockchainService.getBloodPacketHistory(nftId);
      
      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      console.error('Error in getHistory controller:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = BlockchainController;