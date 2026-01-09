import { Nav } from "@/components/common";
import { SwapWidget } from "@/features/swap/components";

export default function Home() {
  return (
    <>
      <Nav />
      <div className="flex flex-col items-center justify-center h-screen -mt-22">
        <h1 className="text-5xl font-bold mb-10">What The Swap!</h1>
        <SwapWidget />

      </div>
    </>
  );
}
