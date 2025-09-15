import { Button } from "@kora/ui/components/button";

import { CustomCursor } from "@/components/custom-cursor";

const Home = () => {
  return (
    <div className="bg-[#81ECA6] text-[#02594C]">
      <Button variant="default">Hello World</Button>
      <CustomCursor />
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
