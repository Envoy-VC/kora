import { siwe } from "better-auth/plugins";
import { createPublicClient, type Hex, http } from "viem";
import { mainnet } from "viem/chains";
import { generateSiweNonce } from "viem/siwe";

export const siwePlugin = siwe({
  anonymous: true,
  domain: "localhost:3000",
  getNonce: () => {
    return Promise.resolve(generateSiweNonce());
  },
  verifyMessage: async ({ message, signature, address }) => {
    const client = createPublicClient({
      chain: mainnet,
      transport: http(),
    });
    const res = await client.verifySiweMessage({
      address: address as Hex,
      message,
      signature: signature as Hex,
    });
    console.log("Verification Result: ", res);
    return res;
  },
});
