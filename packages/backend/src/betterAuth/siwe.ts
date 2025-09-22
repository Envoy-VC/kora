import { generateRandomString } from "better-auth/crypto";
import { siwe } from "better-auth/plugins";
import { createPublicClient, type Hex, http, verifyMessage } from "viem";
import { mainnet } from "viem/chains";

export const siwePlugin = siwe({
  anonymous: false,
  domain: "localhost:3000",
  ensLookup: async ({ walletAddress }) => {
    try {
      const client = createPublicClient({
        chain: mainnet,
        transport: http(),
      });
      const ensName = await client.getEnsName({
        address: walletAddress as `0x${string}`,
      });
      const ensAvatar = ensName
        ? await client.getEnsAvatar({
            name: ensName,
          })
        : null;
      return {
        avatar: ensAvatar || "",
        name: ensName || walletAddress,
      };
    } catch {
      return {
        avatar: "",
        name: walletAddress,
      };
    }
  },
  getNonce: () => {
    return Promise.resolve(generateRandomString(32));
  },
  verifyMessage: async ({ message, signature, address }) => {
    try {
      const isValid = await verifyMessage({
        address: address as Hex,
        message,
        signature: signature as Hex,
      });
      return isValid;
    } catch (error) {
      console.error("SIWE verification failed:", error);
      return false;
    }
  },
});
