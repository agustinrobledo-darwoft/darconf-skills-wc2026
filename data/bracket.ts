export type GroupSlot = {
  type: 'group';
  groupId: string;
  position: 1 | 2;
};

export type WinnerSlot = {
  type: 'winner';
  matchId: string;
};

export type BracketSlot = GroupSlot | WinnerSlot;

export type BracketMatch = {
  id: string;
  round: 'R32' | 'R16' | 'QF' | 'SF' | 'Final';
  home: BracketSlot;
  away: BracketSlot;
};

const g = (groupId: string, position: 1 | 2): GroupSlot => ({
  type: 'group',
  groupId,
  position,
});

const w = (matchId: string): WinnerSlot => ({
  type: 'winner',
  matchId,
});

export const bracketMatches: BracketMatch[] = [
  // ── Round of 32 (24 equipos: 1° y 2° de cada grupo) ──
  { id: 'R32-1',  round: 'R32', home: g('A', 1), away: g('B', 2) },
  { id: 'R32-2',  round: 'R32', home: g('C', 1), away: g('D', 2) },
  { id: 'R32-3',  round: 'R32', home: g('E', 1), away: g('F', 2) },
  { id: 'R32-4',  round: 'R32', home: g('G', 1), away: g('H', 2) },
  { id: 'R32-5',  round: 'R32', home: g('I', 1), away: g('J', 2) },
  { id: 'R32-6',  round: 'R32', home: g('K', 1), away: g('L', 2) },
  { id: 'R32-7',  round: 'R32', home: g('B', 1), away: g('A', 2) },
  { id: 'R32-8',  round: 'R32', home: g('D', 1), away: g('C', 2) },
  { id: 'R32-9',  round: 'R32', home: g('F', 1), away: g('E', 2) },
  { id: 'R32-10', round: 'R32', home: g('H', 1), away: g('G', 2) },
  { id: 'R32-11', round: 'R32', home: g('J', 1), away: g('I', 2) },
  { id: 'R32-12', round: 'R32', home: g('L', 1), away: g('K', 2) },

  // ── Round of 16 ────────────────────────────────────────
  { id: 'R16-1', round: 'R16', home: w('R32-1'),  away: w('R32-2')  },
  { id: 'R16-2', round: 'R16', home: w('R32-3'),  away: w('R32-4')  },
  { id: 'R16-3', round: 'R16', home: w('R32-5'),  away: w('R32-6')  },
  { id: 'R16-4', round: 'R16', home: w('R32-7'),  away: w('R32-8')  },
  { id: 'R16-5', round: 'R16', home: w('R32-9'),  away: w('R32-10') },
  { id: 'R16-6', round: 'R16', home: w('R32-11'), away: w('R32-12') },

  // ── Cuartos de Final ────────────────────────────────────
  { id: 'QF-1', round: 'QF', home: w('R16-1'), away: w('R16-2') },
  { id: 'QF-2', round: 'QF', home: w('R16-3'), away: w('R16-4') },
  { id: 'QF-3', round: 'QF', home: w('R16-5'), away: w('R16-6') },

  // ── Semifinales ─────────────────────────────────────────
  { id: 'SF-1', round: 'SF', home: w('QF-1'), away: w('QF-2') },
  { id: 'SF-2', round: 'SF', home: w('QF-2'), away: w('QF-3') },

  // ── Final ───────────────────────────────────────────────
  { id: 'Final', round: 'Final', home: w('SF-1'), away: w('SF-2') },
];
