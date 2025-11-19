import {
  budgetHookAbi,
  encryptedErc20Abi,
  frequencyHookAbi,
  koraExecutorAbi,
  mockErc20Abi,
  purchaseAmountHookAbi,
  timeframeHookAbi,
} from "../abi";

const usdcAddress = "0x006fF8309C4384171EEA16a01d2fa3b63e1bD778";
const wethAddress = "0xD2eAA8Cfa269F66b7604c28fA0cfE1062a969ED0";
const eUSDCAddress = "0x89418DB22C3Cb32E3e33b1B83aC658fB0B8d6D34";
const eWETHAddress = "0xEE029e11343551d52fab4a6513D1637D28e43Dc1";
// const pairAddress = "0x9D8a0f0d9B4a377156C8005b2C123fD13547e401";
const budgetHookAddress = "0x90aB31A738f27994Fc911ccD55AeCDB630e75C0f";
const purchaseAmountHookAddress = "0x2e46532420c18f4e39B822995F300AF40419287f";
const timeframeHookAddress = "0x1d99E812B871111F21B4351cEbdd140573A6C93c";
const frequencyHookAddress = "0xBAc099d874fa5A66DD63ffeBb5e650bF85B216d3";
const koraExecutorAddress = "0xf699607145CEeE364EA7BD82B656B6E167518bF5";
// const deployerAddress = "0x9A36a8EDAF9605F7D4dDC72F4D81463fb6f841d8";
// const sepoliaUniswapV2RouterAddress =
//   "0xeE567Fe1712Faf6149d80dA1E6934E354124CfE3";

export const Contracts = {
  eUSDC: {
    abi: encryptedErc20Abi,
    address: eUSDCAddress,
  },
  eWETH: {
    abi: encryptedErc20Abi,
    address: eWETHAddress,
  },
  hooks: {
    budgetHook: {
      abi: budgetHookAbi,
      address: budgetHookAddress,
    },
    frequencyHook: {
      abi: frequencyHookAbi,
      address: frequencyHookAddress,
    },
    purchaseAmountHook: {
      abi: purchaseAmountHookAbi,
      address: purchaseAmountHookAddress,
    },
    timeframeHook: {
      abi: timeframeHookAbi,
      address: timeframeHookAddress,
    },
  },
  koraExecutor: {
    abi: koraExecutorAbi,
    address: koraExecutorAddress,
  },
  usdc: {
    abi: mockErc20Abi,
    address: usdcAddress,
  },
  weth: {
    abi: mockErc20Abi,
    address: wethAddress,
  },
} as const;
