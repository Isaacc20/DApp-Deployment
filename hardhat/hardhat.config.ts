import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";
import * as dotenv from "dotenv";

dotenv.config();

const { PRIVATE_KEY, LISK_RPC_URL, ARC_PRC_URL } = process.env;

const config: HardhatUserConfig = {
  solidity: "0.8.28",
  networks: {
    liskSepolia: {
      url: `${LISK_RPC_URL}` || "",
      accounts: [`0x${PRIVATE_KEY}`],
      chainId: 4202,
    },
    arc: {
      url: `${ARC_PRC_URL}`,
      accounts: [`0x${PRIVATE_KEY}`],
      chainId: 5042002,
    }
  },
};

export default config;