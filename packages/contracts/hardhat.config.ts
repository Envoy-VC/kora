import type { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import "@nomicfoundation/hardhat-foundry";
import "@fhevm/hardhat-plugin";

const TEST_MNEMONIC: string =
  "test test test test test test test test test test test junk";

const config: HardhatUserConfig = {
  defaultNetwork: "hardhat",
  gasReporter: {
    currency: "USD",
    enabled: true,
    excludeContracts: [],
  },
  networks: {
    hardhat: {
      accounts: {
        mnemonic: TEST_MNEMONIC,
      },
      chainId: 31337,
    },
  },
  paths: {
    sources: "src",
    tests: "test",
  },
  solidity: {
    settings: {
      evmVersion: "cancun",
      metadata: {
        bytecodeHash: "none",
      },
      optimizer: {
        enabled: true,
        runs: 800,
      },
    },
    version: "0.8.28",
  },
  typechain: {
    outDir: "typechain",
    target: "ethers-v6",
  },
};

export default config;
