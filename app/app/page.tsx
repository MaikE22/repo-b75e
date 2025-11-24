"use client";

import { useState } from "react";

export default function Home() {
  const [mintResult, setMintResult] = useState<{ rarity: string; tokenId: number } | null>(null);
  const [isMinting, setIsMinting] = useState(false);

  const handleMint = () => {
    setIsMinting(true);
    setMintResult(null);

    // Simulate the minting process
    setTimeout(() => {
      const random = Math.random() * 100;
      let rarity = "Base";
      if (random < 1) {
        rarity = "Cosmic";
      } else if (random < 5) {
        rarity = "Aura";
      } else if (random < 29) {
        rarity = "Neon";
      }

      const tokenId = Math.floor(Math.random() * 5001) + 1;
      setMintResult({ rarity, tokenId });
      setIsMinting(false);
    }, 2000);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <h1 className="text-5xl font-bold mb-8">FarcasterNFT</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">Cosmic</h2>
          <p className="text-gray-400">1% Rarity</p>
        </div>
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">Aura</h2>
          <p className="text-gray-400">4% Rarity</p>
        </div>
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">Neon</h2>
          <p className="text-gray-400">24% Rarity</p>
        </div>
        <div className="border border-gray-700 rounded-lg p-6">
          <h2 className="text-2xl font-semibold mb-2">Base</h2>
          <p className="text-gray-400">71% Rarity</p>
        </div>
      </div>
      <button
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg text-xl"
        onClick={handleMint}
        disabled={isMinting}
      >
        {isMinting ? "Minting..." : "Mint"}
      </button>
      {mintResult && (
        <div className="mt-8 text-center">
          <h2 className="text-3xl font-bold mb-2">Congratulations!</h2>
          <p className="text-xl">You minted a {mintResult.rarity} FarcasterNFT (Token ID: {mintResult.tokenId})</p>
        </div>
      )}
    </main>
  );
}
