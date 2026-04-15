'use client';

import { Group } from '@/data/groups';
import { teamsById } from '@/data/teams';
import { GroupPredictions } from '@/lib/predictions-store';
import { calculateStandings } from '@/lib/group-calculator';

interface GroupCardProps {
  group: Group;
  index: number;
  predictions: GroupPredictions;
  onScoreChange: (matchId: string, side: 'home' | 'away', value: number | null) => void;
}

export function GroupCard({ group, index, predictions, onScoreChange }: GroupCardProps) {
  const teams = group.teamIds.map((id) => teamsById[id]);
  const standings = calculateStandings(group, predictions);

  return (
    <div
      className="group-card"
      style={{ '--card-index': index } as React.CSSProperties}
    >
      <div className="group-card-inner rounded-lg overflow-hidden">
        {/* Header */}
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-start justify-between">
            <div>
              <p
                className="text-xs tracking-[0.18em] uppercase"
                style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-barlow-condensed)' }}
              >
                Grupo
              </p>
              <h2
                className="leading-none"
                style={{
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 900,
                  fontSize: '2.8rem',
                  color: 'var(--gold)',
                  lineHeight: 1,
                  letterSpacing: '-0.01em',
                }}
              >
                {group.id}
              </h2>
            </div>
            {/* Seat count badge */}
            <span
              className="text-xs px-2 py-0.5 rounded-full mt-1"
              style={{
                background: 'rgba(200,168,75,0.12)',
                color: 'var(--gold)',
                fontFamily: 'var(--font-barlow-condensed)',
                fontWeight: 600,
                letterSpacing: '0.06em',
              }}
            >
              4 equipos
            </span>
          </div>
          <span className="gold-line mt-2" />
        </div>

        {/* Teams list */}
        <div className="px-4 pb-3 flex flex-col gap-2">
          {teams.map((team) => (
            <div key={team.id} className="flex items-center gap-3">
              <span
                className={`fi fi-${team.flag} text-xl leading-none select-none`}
                aria-label={team.name}
              />
              <span
                style={{
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 600,
                  fontSize: '0.95rem',
                  color: 'var(--text)',
                  letterSpacing: '0.02em',
                }}
              >
                {team.name}
              </span>
              <span
                className="ml-auto text-xs"
                style={{
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                }}
              >
                {team.code}
              </span>
            </div>
          ))}
        </div>

        {/* Matches */}
        <hr className="divider mx-4" />
        <div className="px-4 pt-3 pb-4 flex flex-col gap-2">
          <p
            className="text-xs tracking-[0.14em] uppercase mb-1"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-barlow-condensed)' }}
          >
            Partidos
          </p>
          {group.matches.map((match) => {
            const home = teamsById[match.homeTeamId];
            const away = teamsById[match.awayTeamId];
            const score = predictions[match.id];
            const homeVal = score?.home !== null && score?.home !== undefined ? String(score.home) : '';
            const awayVal = score?.away !== null && score?.away !== undefined ? String(score.away) : '';

            return (
              <div
                key={match.id}
                className="flex items-center gap-2 rounded-md px-3 py-1.5"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                }}
              >
                {/* Home team */}
                <span className="flex items-center gap-1.5 flex-1 min-w-0">
                  <span className={`fi fi-${home.flag} text-sm leading-none`} />
                  <span
                    className="truncate"
                    style={{
                      fontFamily: 'var(--font-barlow-condensed)',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      letterSpacing: '0.06em',
                      color: 'var(--text)',
                    }}
                  >
                    {home.code}
                  </span>
                </span>

                {/* Score inputs */}
                <div className="flex items-center gap-1 shrink-0">
                  <input
                    type="number"
                    min="0"
                    className="score-input"
                    value={homeVal}
                    aria-label={`Goles ${home.name}`}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (raw === '') {
                        onScoreChange(match.id, 'home', null);
                      } else {
                        const parsed = parseInt(raw, 10);
                        if (!isNaN(parsed) && parsed >= 0) {
                          onScoreChange(match.id, 'home', parsed);
                        }
                      }
                    }}
                  />
                  <span
                    style={{
                      fontFamily: 'var(--font-barlow-condensed)',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    –
                  </span>
                  <input
                    type="number"
                    min="0"
                    className="score-input"
                    value={awayVal}
                    aria-label={`Goles ${away.name}`}
                    onChange={(e) => {
                      const raw = e.target.value;
                      if (raw === '') {
                        onScoreChange(match.id, 'away', null);
                      } else {
                        const parsed = parseInt(raw, 10);
                        if (!isNaN(parsed) && parsed >= 0) {
                          onScoreChange(match.id, 'away', parsed);
                        }
                      }
                    }}
                  />
                </div>

                {/* Away team */}
                <span className="flex items-center gap-1.5 flex-1 min-w-0 justify-end">
                  <span
                    className="truncate"
                    style={{
                      fontFamily: 'var(--font-barlow-condensed)',
                      fontWeight: 700,
                      fontSize: '0.78rem',
                      letterSpacing: '0.06em',
                      color: 'var(--text)',
                    }}
                  >
                    {away.code}
                  </span>
                  <span className={`fi fi-${away.flag} text-sm leading-none`} />
                </span>
              </div>
            );
          })}
        </div>

        {/* Standings table */}
        <hr className="divider mx-4" />
        <div className="px-4 pt-3 pb-4">
          <p
            className="text-xs tracking-[0.14em] uppercase mb-2"
            style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-barlow-condensed)' }}
          >
            Posiciones
          </p>
          <table className="w-full" style={{ borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                <th
                  className="text-left pb-1"
                  style={{
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 700,
                    fontSize: '0.65rem',
                    letterSpacing: '0.1em',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    width: '100%',
                  }}
                >
                  Equipo
                </th>
                {(['PTS', 'PJ', 'PG', 'PE', 'PP', 'GF', 'GC', 'DG'] as const).map((col) => (
                  <th
                    key={col}
                    className="pb-1 text-right"
                    style={{
                      fontFamily: 'var(--font-barlow-condensed)',
                      fontWeight: 700,
                      fontSize: '0.65rem',
                      letterSpacing: '0.08em',
                      color: col === 'PTS' ? 'var(--gold)' : 'var(--text-muted)',
                      textTransform: 'uppercase',
                      paddingLeft: '0.4rem',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {standings.map((row, pos) => {
                const team = teamsById[row.teamId];
                const qualified = pos < 2;
                return (
                  <tr
                    key={row.teamId}
                    style={{
                      background: qualified ? 'rgba(200,168,75,0.07)' : 'transparent',
                      borderRadius: '4px',
                    }}
                  >
                    <td
                      className="py-1 pr-1"
                      style={{ whiteSpace: 'nowrap' }}
                    >
                      <span className="flex items-center gap-1.5">
                        <span
                          style={{
                            fontFamily: 'var(--font-barlow-condensed)',
                            fontWeight: 700,
                            fontSize: '0.65rem',
                            color: qualified ? 'var(--gold)' : 'var(--text-muted)',
                            minWidth: '0.8rem',
                          }}
                        >
                          {pos + 1}
                        </span>
                        <span className={`fi fi-${team.flag} text-xs leading-none`} />
                        <span
                          style={{
                            fontFamily: 'var(--font-barlow-condensed)',
                            fontWeight: qualified ? 700 : 500,
                            fontSize: '0.72rem',
                            letterSpacing: '0.04em',
                            color: qualified ? 'var(--text)' : 'var(--text-muted)',
                          }}
                        >
                          {team.code}
                        </span>
                        {qualified && (
                          <span
                            style={{
                              display: 'inline-block',
                              width: '5px',
                              height: '5px',
                              borderRadius: '50%',
                              background: 'var(--gold)',
                              marginLeft: '2px',
                              flexShrink: 0,
                            }}
                          />
                        )}
                      </span>
                    </td>
                    {([row.pts, row.pj, row.pg, row.pe, row.pp, row.gf, row.gc, row.dg] as const).map((val, i) => (
                      <td
                        key={i}
                        className="py-1 text-right"
                        style={{
                          fontFamily: 'var(--font-barlow-condensed)',
                          fontWeight: i === 0 ? 800 : 500,
                          fontSize: '0.72rem',
                          color: i === 0 ? (qualified ? 'var(--gold)' : 'var(--text)') : 'var(--text-muted)',
                          paddingLeft: '0.4rem',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {i === 7 && val > 0 ? `+${val}` : val}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
