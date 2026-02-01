"use client";

import Image from "next/image";

export default function HallOfFame() {
  return (
    <div className="min-h-screen flex flex-col text-gray-100">
      <main className="flex-1 pt-32 pb-20 px-4 md:px-6 max-w-6xl mx-auto w-full">
        {/* Header */}
        <header className="text-center mb-16">
          <p className="eyebrow mb-4">Legacy Season</p>
          <h1 className="section-title mb-3">
            Hall of Fame
          </h1>
          <p className="section-subtitle">
            Celebrating champions, unforgettable runs, and legendary teams.
          </p>
        </header>

        {/* Champion Info Section */}
        <section className="mb-16">
          <div className="surface-card rounded-xl p-8 md:p-10">
            <h2 className="text-xl font-semibold text-white/80 mb-6 text-center md:text-left">
              Champion
            </h2>
            <div className="md:flex md:items-center md:justify-between">
              <div className="mb-6 md:mb-0">
                <h3 className="text-3xl font-semibold text-white mb-2">
                  Pipe My Tip
                </h3>
                <p className="text-base text-white/70 mb-2">
                  Prize:{" "}
                  <span className="font-semibold text-blue-300">$159</span>
                </p>
                <p className="text-sm text-white/60">
                  Winners of DIH Volleyball Summer ’25
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Tournament Details */}
        <section className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Bracket */}
          <div>
            <h2 className="text-lg font-semibold text-white/80 mb-4">
              Tournament Bracket
            </h2>
            <div className="surface-panel rounded-lg p-4 flex justify-center">
              <Image
                src="/Gradient Black Green Pixel Art Bracket Tournament Cover Page A4.png"
                alt="Tournament Bracket"
                width={500}
                height={500}
                className="object-contain max-h-80 rounded-md"
                priority
              />
            </div>
          </div>

          {/* Team Photo */}
          <div>
            <h2 className="text-lg font-semibold text-white/80 mb-4">
              Team Photo
            </h2>
            <div className="surface-panel rounded-lg overflow-hidden">
              <Image
                src="/pipemytipteampic.jpeg"
                alt="Pipe My Tip Team Photo"
                width={500}
                height={500}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
