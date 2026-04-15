export type GroupMatch = {
  id: string;
  homeTeamId: string;
  awayTeamId: string;
};

export type Group = {
  id: string;
  name: string;
  teamIds: [string, string, string, string];
  matches: [GroupMatch, GroupMatch, GroupMatch, GroupMatch, GroupMatch, GroupMatch];
};

function makeGroup(
  id: string,
  t1: string,
  t2: string,
  t3: string,
  t4: string
): Group {
  return {
    id,
    name: `Grupo ${id}`,
    teamIds: [t1, t2, t3, t4],
    matches: [
      { id: `${id}-1`, homeTeamId: t1, awayTeamId: t2 },
      { id: `${id}-2`, homeTeamId: t3, awayTeamId: t4 },
      { id: `${id}-3`, homeTeamId: t1, awayTeamId: t3 },
      { id: `${id}-4`, homeTeamId: t2, awayTeamId: t4 },
      { id: `${id}-5`, homeTeamId: t1, awayTeamId: t4 },
      { id: `${id}-6`, homeTeamId: t2, awayTeamId: t3 },
    ],
  };
}

// 48 equipos — 12 grupos de 4
// Sede: Estados Unidos · Canadá · México
export const groups: Group[] = [
  makeGroup('A', 'MEX', 'RSA', 'KOR', 'CZE'),
  makeGroup('B', 'CAN', 'BIH', 'QAT', 'SUI'),
  makeGroup('C', 'BRA', 'MAR', 'HAI', 'SCO'),
  makeGroup('D', 'USA', 'PAR', 'AUS', 'TUR'),
  makeGroup('E', 'GER', 'CUW', 'CIV', 'ECU'),
  makeGroup('F', 'NED', 'JPN', 'SWE', 'TUN'),
  makeGroup('G', 'BEL', 'EGY', 'IRN', 'NZL'),
  makeGroup('H', 'ESP', 'CPV', 'KSA', 'URU'),
  makeGroup('I', 'FRA', 'SEN', 'IRQ', 'NOR'),
  makeGroup('J', 'ARG', 'ALG', 'AUT', 'JOR'),
  makeGroup('K', 'POR', 'COD', 'UZB', 'COL'),
  makeGroup('L', 'ENG', 'CRO', 'GHA', 'PAN'),
];
