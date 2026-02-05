const { spawn } = require('child_process');
const path = require('path');

// Function to compile PyTeal contracts
function compilePyTealContracts() {
  console.log('Compiling PyTeal contracts...');
  
  // Run the Python script to compile the contracts
  const compileProcess = spawn('python3', [
    path.join(__dirname, '../contracts/bloodPacketApproval.py')
  ], {
    cwd: path.join(__dirname, '..')
  });
  
  compileProcess.stdout.on('data', (data) => {
    console.log(`stdout: ${data}`);
  });
  
  compileProcess.stderr.on('data', (data) => {
    console.error(`stderr: ${data}`);
  });
  
  compileProcess.on('close', (code) => {
    if (code === 0) {
      console.log('PyTeal contracts compiled successfully!');
      console.log('Generated files:');
      console.log('- bloodPacketApproval.teal');
      console.log('- bloodPacketClearState.teal');
    } else {
      console.error(`PyTeal compilation failed with code ${code}`);
    }
  });
}

// Run the compilation
compilePyTealContracts();