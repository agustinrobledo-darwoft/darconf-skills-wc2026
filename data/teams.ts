export type Team = {
  id: string;
  name: string;
  flag: string; // ISO code for flag-icons (e.g. 'ar', 'gb-eng')
  code: string;
};

export const teams: Team[] = [
  // CONMEBOL
  { id: 'ARG', name: 'Argentina',            flag: 'ar', code: 'ARG' },
  { id: 'BRA', name: 'Brasil',               flag: 'br', code: 'BRA' },
  { id: 'COL', name: 'Colombia',             flag: 'co', code: 'COL' },
  { id: 'URU', name: 'Uruguay',              flag: 'uy', code: 'URU' },
  { id: 'ECU', name: 'Ecuador',              flag: 'ec', code: 'ECU' },
  { id: 'PAR', name: 'Paraguay',             flag: 'py', code: 'PAR' },
  // UEFA
  { id: 'GER', name: 'Alemania',             flag: 'de', code: 'GER' },
  { id: 'FRA', name: 'Francia',              flag: 'fr', code: 'FRA' },
  { id: 'ESP', name: 'España',               flag: 'es', code: 'ESP' },
  { id: 'POR', name: 'Portugal',             flag: 'pt', code: 'POR' },
  { id: 'ENG', name: 'Inglaterra',           flag: 'gb-eng', code: 'ENG' },
  { id: 'NED', name: 'Países Bajos',         flag: 'nl', code: 'NED' },
  { id: 'BEL', name: 'Bélgica',              flag: 'be', code: 'BEL' },
  { id: 'AUT', name: 'Austria',              flag: 'at', code: 'AUT' },
  { id: 'SUI', name: 'Suiza',                flag: 'ch', code: 'SUI' },
  { id: 'CRO', name: 'Croacia',              flag: 'hr', code: 'CRO' },
  { id: 'TUR', name: 'Turquía',              flag: 'tr', code: 'TUR' },
  { id: 'SCO', name: 'Escocia',              flag: 'gb-sct', code: 'SCO' },
  { id: 'CZE', name: 'Chequia',              flag: 'cz', code: 'CZE' },
  { id: 'BIH', name: 'Bosnia y Herzegovina', flag: 'ba', code: 'BIH' },
  { id: 'SWE', name: 'Suecia',               flag: 'se', code: 'SWE' },
  { id: 'NOR', name: 'Noruega',              flag: 'no', code: 'NOR' },
  // CONCACAF
  { id: 'USA', name: 'Estados Unidos',       flag: 'us', code: 'USA' },
  { id: 'MEX', name: 'México',               flag: 'mx', code: 'MEX' },
  { id: 'CAN', name: 'Canadá',               flag: 'ca', code: 'CAN' },
  { id: 'PAN', name: 'Panamá',               flag: 'pa', code: 'PAN' },
  { id: 'HAI', name: 'Haití',                flag: 'ht', code: 'HAI' },
  { id: 'CUW', name: 'Curazao',              flag: 'cw', code: 'CUW' },
  // CAF
  { id: 'MAR', name: 'Marruecos',            flag: 'ma', code: 'MAR' },
  { id: 'SEN', name: 'Senegal',              flag: 'sn', code: 'SEN' },
  { id: 'EGY', name: 'Egipto',               flag: 'eg', code: 'EGY' },
  { id: 'CIV', name: 'Costa de Marfil',      flag: 'ci', code: 'CIV' },
  { id: 'GHA', name: 'Ghana',                flag: 'gh', code: 'GHA' },
  { id: 'RSA', name: 'Sudáfrica',            flag: 'za', code: 'RSA' },
  { id: 'ALG', name: 'Argelia',              flag: 'dz', code: 'ALG' },
  { id: 'CPV', name: 'Cabo Verde',           flag: 'cv', code: 'CPV' },
  { id: 'COD', name: 'RD Congo',             flag: 'cd', code: 'COD' },
  // AFC
  { id: 'JPN', name: 'Japón',                flag: 'jp', code: 'JPN' },
  { id: 'KOR', name: 'Corea del Sur',        flag: 'kr', code: 'KOR' },
  { id: 'KSA', name: 'Arabia Saudita',       flag: 'sa', code: 'KSA' },
  { id: 'IRN', name: 'Irán',                 flag: 'ir', code: 'IRN' },
  { id: 'AUS', name: 'Australia',            flag: 'au', code: 'AUS' },
  { id: 'JOR', name: 'Jordania',             flag: 'jo', code: 'JOR' },
  { id: 'UZB', name: 'Uzbekistán',           flag: 'uz', code: 'UZB' },
  { id: 'IRQ', name: 'Irak',                 flag: 'iq', code: 'IRQ' },
  { id: 'QAT', name: 'Qatar',                flag: 'qa', code: 'QAT' },
  // CAF / OFC
  { id: 'TUN', name: 'Túnez',                flag: 'tn', code: 'TUN' },
  { id: 'NZL', name: 'Nueva Zelanda',        flag: 'nz', code: 'NZL' },
];

export const teamsById: Record<string, Team> = Object.fromEntries(
  teams.map((t) => [t.id, t])
);
