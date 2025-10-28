"use client";

import Link from "next/link";

import { createPublicClient, type Hex, http } from "viem";
import { mainnet } from "viem/chains";
import { createSiweMessage, verifySiweMessage } from "viem/siwe";
import { type Connector, useAccount, useConnect, useSignMessage } from "wagmi";

import { SplashScreen } from "@/components";
import { auth } from "@/lib/auth/client";
import { revalidate } from "@/lib/utils";

const Home = () => {
  const { connectors, connectAsync } = useConnect();
  const { signMessageAsync } = useSignMessage();
  const { address } = useAccount();

  const onConnect = async (_connector: Connector) => {
    let addr: Hex | undefined = address;

    if (!address) {
      const r = await connectAsync({ connector: _connector });
      if (!r.accounts[0]) throw new Error("No address");
      addr = r.accounts[0];
    }

    if (!addr) return null;

    const { data: nonceData } = await auth.siwe.nonce({
      chainId: 1,
      walletAddress: addr,
    });

    if (!nonceData) throw new Error("No nonce data");
    const nonce = nonceData.nonce;

    console.log("Nonce: ", nonce);

    const message = createSiweMessage({
      address: addr,
      chainId: 1,
      domain: "localhost:3000",
      nonce,
      uri: "http://localhost:3000",
      version: "1",
    });

    console.log("Message: ", message);

    const signature = await signMessageAsync({
      message,
    });
    console.log("Signature: ", signature);

    const client = createPublicClient({
      chain: mainnet,
      transport: http(),
    });

    const localValid = await verifySiweMessage(client, { message, signature });
    console.log("Local Valid: ", localValid);

    const { data: verifyData } = await auth.siwe.verify({
      chainId: 1,
      message,
      signature,
      walletAddress: addr,
    });

    console.log("Verification Result: ", verifyData);

    await revalidate();
  };

  return (
    <div className="hide-scrollbar bg-[#81ECA6] text-[#02594C]">
      <SplashScreen />
      <div className="flex flex-col gap-2">
        {connectors.map((connector) => (
          <button
            className="w-fit rounded-lg border bg-foreground px-4 py-1 text-white"
            key={connector.uid}
            onClick={async () => await onConnect(connector)}
            type="button"
          >
            {connector.name}
          </button>
        ))}
      </div>
      <button
        className="w-fit rounded-lg border bg-foreground px-4 py-1 text-white"
        onClick={async () => await auth.signOut()}
        type="button"
      >
        SignOut
      </button>
      <Link href="/dashboard">Go To Dashboard</Link>
      <div className="flex h-screen w-screen items-end justify-center">
        <div className="w-full translate-x-12 text-center font-black font-code-pro text-[24rem] uppercase leading-[0.8] tracking-normal">
          Kora
        </div>
      </div>
      <div className="font-bold font-code-pro text-8xl">Hello</div>
      <div className="font-code-pro font-medium text-8xl">Hello</div>
      <div className="font-code-pro font-normal text-8xl">Hello</div>
      <div className="font-code-pro font-extralight text-8xl">Hello</div>
      <div className="font-black text-8xl">Hello</div>
      <div className="font-bold text-8xl">Hello</div>
      <div className="font-medium text-8xl">Hello</div>
      <div className="font-normal text-8xl">Hello</div>
      <div className="font-extralight text-8xl">Hello</div>
    </div>
  );
};

export default Home;
