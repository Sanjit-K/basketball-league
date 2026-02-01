"use client";

import { useEffect, Suspense } from "react";
import confetti from "canvas-confetti";
import { useSearchParams } from "next/navigation";

function PaymentContent() {
  const searchParams = useSearchParams();
  const amount = searchParams.get("amount") || "0";

  useEffect(() => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    const randomInRange = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }

      const particleCount = 10 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-2xl mx-auto p-6 text-white pt-32 relative z-10">
      <p className="eyebrow mb-4 text-center">Registration</p>
      <h1 className="section-title text-3xl sm:text-4xl mb-4 text-center">
        Payment Instructions
      </h1>
      <p className="section-subtitle text-center mb-8">
        Your total amount due is{" "}
        <span className="font-semibold text-green-400">${amount}</span>.
      </p>

      <div className="surface-card rounded-xl p-8 space-y-4">
        <p>Please send your payment via <strong>Zelle</strong> to:</p>
        <p className="font-mono text-lg text-primary">+1 (214) 830-5303</p>

        <p>
          <strong>Important:</strong> When making the payment, please set the
          payment title/memo to your <strong>team name</strong>.
        </p>

        <p>
          Teams will be verified within 1-2 days after payment is confirmed.
        </p>

        <p className="italic text-white/60 text-sm">
          If you have any questions, please contact us at
          dallasinternationalhoops@gmail.com.
        </p>
      </div>
    </div>
  );
}

export default function PaymentPage() {
  return (
    <>
      <Suspense fallback={<div className="text-white text-center pt-40">Loading...</div>}>
        <PaymentContent />
      </Suspense>
    </>
  );
}
