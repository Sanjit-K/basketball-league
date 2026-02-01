"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

type FormState = {
  teamName: string;
  player1Instagram: string;
  player2Instagram: string;
  needsRackets: boolean;
};

const initialState: FormState = {
  teamName: "",
  player1Instagram: "",
  player2Instagram: "",
  needsRackets: false,
};

export default function VolleyballSignupPage() {
  const [formState, setFormState] = useState<FormState>(initialState);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (field: keyof FormState) => (event: ChangeEvent<HTMLInputElement>) => {
    setFormState((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/pickleball-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          team_name: formState.teamName.trim(),
          player1_instagram: formState.player1Instagram.trim(),
          player2_instagram: formState.player2Instagram.trim(),
          needs_rackets: formState.needsRackets,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Unable to submit signup.");
      }

      setSuccess(true);
      setFormState(initialState);
    } catch (err: any) {
      setError(err.message || "Unable to submit signup.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-white">
      <main className="flex-1 pt-28 pb-16 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <p className="eyebrow mb-4">2026 Volleyball</p>
            <h1 className="section-title text-3xl sm:text-4xl mb-3">
              Team Sign Up
            </h1>
            <p className="section-subtitle">
              Enter your team details below. After submitting, continue to payment.
            </p>
          </div>

          <div className="surface-card rounded-xl p-6 sm:p-8">
            {success ? (
              <div className="text-center space-y-4">
                <p className="text-lg font-medium">Signup submitted successfully.</p>
                <p className="text-sm text-white/60">
                  Use the button below to complete payment.
                </p>
                <Button asChild className="px-8">
                  <Link href="/payment">Continue to Payment</Link>
                </Button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="space-y-2">
                  <label className="text-sm text-white/70">Team name</label>
                  <Input
                    value={formState.teamName}
                    onChange={handleChange("teamName")}
                    placeholder="Enter team name"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-white/70">Player 1 Instagram</label>
                  <Input
                    value={formState.player1Instagram}
                    onChange={handleChange("player1Instagram")}
                    placeholder="@playerone"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm text-white/70">Player 2 Instagram</label>
                  <Input
                    value={formState.player2Instagram}
                    onChange={handleChange("player2Instagram")}
                    placeholder="@playertwo"
                    required
                  />
                </div>

                <div className="flex items-center gap-3">
                  <Checkbox
                    checked={formState.needsRackets}
                    onCheckedChange={(checked) =>
                      setFormState((prev) => ({
                        ...prev,
                        needsRackets: Boolean(checked),
                      }))
                    }
                  />
                  <span className="text-sm text-white/70">
                    We need volleyballs.
                  </span>
                </div>

                {error ? (
                  <p className="text-sm text-red-400">{error}</p>
                ) : null}

                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting ? "Submitting..." : "Submit Sign Up"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
