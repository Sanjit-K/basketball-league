import DoubleElimTable from "@/components/DoubleElimTable";
import Leaderboard from "@/components/Leaderboard";

type Team = {
  id: string;
  name: string;
  lives: number;
};

type MatchResult = {
  opponent: string | null;
  result: "win" | "loss" | null;
};

type Round = {
  [teamId: string]: MatchResult;
};

export default function LeaderboardPage() {
  return (
    <main className="min-h-screen text-white pt-24">
      <div className="max-w-6xl mx-auto px-4 pt-16 pb-16">
        <div className="text-center mb-10">
          <p className="eyebrow mb-4">Tournament</p>
          <h2 className="section-title text-3xl sm:text-4xl mb-3">
            Double Elimination Bracket
          </h2>
          <p className="section-subtitle">
            Follow the road to the championship in real time.
          </p>
        </div>
        <div className="surface-card rounded-xl px-4 py-8 md:px-8">
          <DoubleElimTable/>
        </div>

        
      </div>
    </main>
  );
}
