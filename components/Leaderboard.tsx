"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Team {
  id: number;
  name: string;
  wins: number;
  losses: number;
  verified: boolean;
}

export default function Leaderboard() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function fetchTeams() {
      setLoading(true);
      try {
        const res = await fetch("/api/teams");
        if (!res.ok) throw new Error("Failed to fetch teams");

        const data: Team[] = await res.json();

        // Filter only verified teams
        const verifiedTeams = data.filter((team) => team.verified === true);

        setTeams(verifiedTeams);
      } catch (error) {
        console.error("Error fetching teams:", error);
        setTeams([]);
      } finally {
        setLoading(false);
      }
    }

    fetchTeams();
  }, []);

  const sortedTeams = useMemo(() => {
    // Just in case, filter again here too
    return [...teams]
      .filter((team) => team.verified === true)
      .sort((a, b) => b.wins - a.wins);
  }, [teams]);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 text-white">
      <div className="surface-card rounded-xl px-6 py-10 sm:px-10">
        <div className="text-center mb-8">
          <p className="eyebrow mb-3">Standings</p>
          <h2 className="section-title text-2xl sm:text-3xl">
            Team Leaderboard
          </h2>
        </div>

        {loading ? (
          <p className="text-center text-white/60 py-10 italic">Loading teams...</p>
        ) : sortedTeams.length === 0 ? (
          <p className="text-center text-white/60 py-10 italic">
            No verified teams registered yet
          </p>
        ) : (
          <div className="overflow-x-auto pt-2">
            <Table className="min-w-[320px] sm:min-w-full rounded-lg overflow-hidden border border-white/10">
              <TableCaption className="text-white/50 text-sm mt-3">
                Ranked by wins (losses shown for info only)
              </TableCaption>
              <TableHeader>
                <TableRow className="bg-white/5 uppercase text-white/50 text-xs sm:text-sm tracking-wider">
                  <TableHead className="w-10 text-center">#</TableHead>
                  <TableHead className="text-left pl-4">Team Name</TableHead>
                  <TableHead className="w-16 text-center">Wins</TableHead>
                  <TableHead className="w-16 text-center">Losses</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sortedTeams.map((team, index) => (
                  <TableRow
                    key={team.id}
                    className="border-b border-white/5 hover:bg-white/5 transition-colors duration-200"
                  >
                    <TableCell className="text-center font-semibold text-blue-300 text-sm sm:text-base">
                      {index + 1}
                    </TableCell>
                    <TableCell className="pl-4 font-medium text-white text-sm sm:text-base truncate max-w-[150px] sm:max-w-none">
                      {team.name}
                    </TableCell>
                    <TableCell className="text-center font-semibold text-green-300 text-sm sm:text-base">
                      {team.wins}
                    </TableCell>
                    <TableCell className="text-center font-semibold text-red-300 text-sm sm:text-base">
                      {team.losses}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </section>
  );
}
