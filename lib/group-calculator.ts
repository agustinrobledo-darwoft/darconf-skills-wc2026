import { Group } from '@/data/groups';
import { GroupPredictions } from '@/lib/predictions-store';

export type TeamStanding = {
  teamId: string;
  pts: number;
  pj: number;
  pg: number;
  pe: number;
  pp: number;
  gf: number;
  gc: number;
  dg: number;
};

export function calculateStandings(group: Group, predictions: GroupPredictions): TeamStanding[] {
  const statsMap: Record<string, TeamStanding> = {};

  for (const teamId of group.teamIds) {
    statsMap[teamId] = { teamId, pts: 0, pj: 0, pg: 0, pe: 0, pp: 0, gf: 0, gc: 0, dg: 0 };
  }

  for (const match of group.matches) {
    const score = predictions[match.id];
    if (score?.home == null || score?.away == null) continue;

    const home = statsMap[match.homeTeamId];
    const away = statsMap[match.awayTeamId];

    home.pj++;
    away.pj++;
    home.gf += score.home;
    home.gc += score.away;
    away.gf += score.away;
    away.gc += score.home;
    home.dg = home.gf - home.gc;
    away.dg = away.gf - away.gc;

    if (score.home > score.away) {
      home.pg++; home.pts += 3;
      away.pp++;
    } else if (score.home < score.away) {
      away.pg++; away.pts += 3;
      home.pp++;
    } else {
      home.pe++; home.pts++;
      away.pe++; away.pts++;
    }
  }

  return Object.values(statsMap).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.dg !== a.dg) return b.dg - a.dg;
    return b.gf - a.gf;
  });
}
