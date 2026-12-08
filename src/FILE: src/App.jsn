import React, { useEffect, useMemo, useState } from ‘react’;

const API = ‘https://api.sleeper.app/v1’;

const money = (n) => Number(n || 0).toLocaleString(‘en-US’);
const pct = (n) => ${(Number(n || 0) * 100).toFixed(1)}%;

async function getJSON(url) {
const response = await fetch(url);
if (!response.ok) throw new Error(Sleeper API error: ${response.status});
return response.json();
}

function Card({ title, value, detail }) {
return (
{title}
{value}
{detail && {detail}}
);
}

function Empty({ children }) {
return <div className=“card” style={{ textAlign: ‘center’, padding: 32 }}>{children};
}

export default function App() {
const [username, setUsername] = useState(’’);
const [season, setSeason] = useState(‘2026’);
const [leagues, setLeagues] = useState([]);
const [selectedId, setSelectedId] = useState(’’);
const [leagueData, setLeagueData] = useState(null);
const [page, setPage] = useState(‘Dashboard’);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(’’);
const [connectedUser, setConnectedUser] = useState(null);
const [jarvisQuestion, setJarvisQuestion] = useState(’’);
const [jarvisAnswer, setJarvisAnswer] = useState(’’);

const selectedLeague = leagues.find(l => l.league_id === selectedId);

async function connectSleeper(e) {
e?.preventDefault();
if (!username.trim()) return setError(‘Enter your Sleeper username first.’);

setLoading(true);
setError('');
setLeagues([]);
setLeagueData(null);
try {
  const user = await getJSON(`${API}/user/${encodeURIComponent(username.trim())}`);
  if (!user?.user_id) throw new Error('Sleeper username not found.');
  setConnectedUser(user);
  const results = await getJSON(
    `${API}/user/${user.user_id}/leagues/nfl/${season}`
  );
  setLeagues(results || []);
  if (results?.length) setSelectedId(results[0].league_id);
  else setError(`No NFL leagues found for ${season}. Try another season.`);
} catch (err) {
  setError(err.message || 'Could not connect to Sleeper.');
} finally {
  setLoading(false);
}

}

useEffect(() => {
if (!selectedId) return;

let active = true;
async function loadLeague() {
  setLoading(true);
  setError('');
  setLeagueData(null);
  try {
    const league = leagues.find(l => l.league_id === selectedId);
    if (!league) return;
    const [rosters, users, matchups, winnersBracket] = await Promise.all([
      getJSON(`${API}/league/${selectedId}/rosters`),
      getJSON(`${API}/league/${selectedId}/users`),
      getJSON(`${API}/league/${selectedId}/matchups/${league.settings?.leg || 1}`),
      getJSON(`${API}/league/${selectedId}/winners_bracket`).catch(() => [])
    ]);
    if (active) {
      setLeagueData({ league, rosters, users, matchups, winnersBracket });
    }
  } catch (err) {
    if (active) setError(err.message || 'Could not load league data.');
  } finally {
    if (active) setLoading(false);
  }
}
loadLeague();
return () => { active = false; };

}, [selectedId, leagues]);

const teams = useMemo(() => {
if (!leagueData) return [];

return (leagueData.rosters || []).map(roster => {
  const owner = leagueData.users.find(u => u.user_id === roster.owner_id);
  const settings = roster.settings || {};
  return {
    id: roster.roster_id,
    owner: owner?.display_name || owner?.username || 'Unknown manager',
    avatar: owner?.avatar,
    wins: settings.wins || 0,
    losses: settings.losses || 0,
    ties: settings.ties || 0,
    points: settings.fpts || 0,
    pointsAgainst: settings.fpts_against || 0,
    players: roster.players || [],
    starters: roster.starters || [],
    reserve: roster.reserve || [],
    settings
  };
}).sort((a, b) => {
  if (b.wins !== a.wins) return b.wins - a.wins;
  return b.points - a.points;
});

}, [leagueData]);

const totalTeams = teams.length;
const totalPlayers = teams.reduce((sum, team) => sum + team.players.length, 0);
const userTeam = teams.find(t =>
leagueData?.rosters?.find(r => r.roster_id === t.id)?.owner_id === connectedUser?.user_id
);

function askJarvis(e) {
e.preventDefault();

if (!jarvisQuestion.trim()) return;
const q = jarvisQuestion.toLowerCase();
let answer = '';
if (!leagueData) {
  answer = 'Connect your Sleeper account and select a league first. Then I can analyze its standings, teams and matchups.';
} else if (q.includes('standings') || q.includes('rank') || q.includes('best team')) {
  const leader = teams[0];
  answer = leader
    ? `${leader.owner} currently leads ${leagueData.league.name} with a ${leader.wins}-${leader.losses}${leader.ties ? `-${leader.ties}` : ''} record and ${leader.points.toFixed(2)} points scored.`
    : 'There are no standings available yet.';
} else if (q.includes('team') || q.includes('roster')) {
  answer = `This league has ${totalTeams} teams and ${totalPlayers} rostered players. The league is ${leagueData.league.name}.`;
} else if (q.includes('my record') || q.includes('my team')) {
  answer = userTeam
    ? `Your record is ${userTeam.wins}-${userTeam.losses}${userTeam.ties ? `-${userTeam.ties}` : ''}, with ${userTeam.points.toFixed(2)} points scored.`
    : 'I could not match your Sleeper account to a team in this league.';
} else {
  answer = `I have loaded ${leagueData.league.name}, including ${totalTeams} teams and ${totalPlayers} rostered players. Ask me about standings, your team or league size. Full AI analysis will be enabled when the Jarvis AI backend is connected.`;
}
setJarvisAnswer(answer);

}

const navItems = [‘Dashboard’, ‘My Leagues’, ‘Standings’, ‘Matchups’, ‘Jarvis’];

return (
WISEFANTASY
{navItems.map(item => (
<a
href=”#”
key={item}
className={page === item ? ‘active’ : ‘’}
onClick={e => { e.preventDefault(); setPage(item); }}
>
{item}
))}
{connectedUser ? ‘CONNECTED’ : ‘NOT CONNECTED’}
  <main className="container">
    <div className="section-header">
      <div>
        <div className="badge">FANTASY INTELLIGENCE PLATFORM</div>
        <h1 style={{ marginTop: 14 }}>Your fantasy command center.</h1>
        <p>One platform. Every league. Smarter decisions.</p>
      </div>
    </div>
    <section className="card" style={{ marginBottom: 22 }}>
      <div className="section-header" style={{ marginTop: 0 }}>
        <div>
          <h2>Connect Sleeper</h2>
          <p>Load your NFL leagues using your public Sleeper username.</p>
        </div>
        <span className="badge">SLEEPER API</span>
      </div>
      <form onSubmit={connectSleeper} style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 2fr) minmax(100px, 1fr) auto',
        gap: 12
      }}>
        <input
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Your Sleeper username"
          aria-label="Sleeper username"
        />
        <input
          value={season}
          onChange={e => setSeason(e.target.value)}
          placeholder="Season"
          aria-label="Season"
          inputMode="numeric"
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>
          {loading ? 'Loading...' : 'Connect'}
        </button>
      </form>
      {connectedUser && (
        <p style={{ marginTop: 14 }}>
          Connected as <strong>{connectedUser.display_name || connectedUser.username}</strong>
        </p>
      )}
      {error && <p style={{ color: 'var(--red)', marginTop: 14 }}>{error}</p>}
    </section>
    {leagues.length > 0 && (
      <section className="card" style={{ marginBottom: 22 }}>
        <div className="section-header" style={{ marginTop: 0 }}>
          <div>
            <h2>Your leagues</h2>
            <p>{leagues.length} league{leagues.length === 1 ? '' : 's'} connected</p>
          </div>
          <span className="badge">MULTI-LEAGUE</span>
        </div>
        <select
          value={selectedId}
          onChange={e => setSelectedId(e.target.value)}
          aria-label="Select league"
        >
          {leagues.map(league => (
            <option key={league.league_id} value={league.league_id}>
              {league.name} · {league.total_rosters} teams
            </option>
          ))}
        </select>
      </section>
    )}
    {loading && <div className="loading">Loading league intelligence...</div>}
    {!loading && leagueData && (
      <>
        <div className="section-header">
          <div>
            <h2>{leagueData.league.name}</h2>
            <p>{leagueData.league.season} season · {leagueData.league.status}</p>
          </div>
          <span className="badge">{leagueData.league.total_rosters} TEAMS</span>
        </div>
        {page === 'Dashboard' && (
          <>
            <section className="dashboard-grid">
              <Card title="Teams" value={totalTeams} detail="In selected league" />
              <Card title="Rostered players" value={totalPlayers} detail="Across all teams" />
              <Card title="Your record" value={userTeam ? `${userTeam.wins}-${userTeam.losses}` : 'N/A'} detail="Current season" />
              <Card title="Your points" value={userTeam ? userTeam.points.toFixed(1) : 'N/A'} detail="Points scored" />
            </section>
            <div className="section-header">
              <h2>League leaders</h2>
              <button className="btn" onClick={() => setPage('Standings')}>Full standings →</button>
            </div>
            <div className="table-container">
              <table>
                <thead><tr><th>Rank</th><th>Manager</th><th>Record</th><th>PF</th><th>PA</th></tr></thead>
                <tbody>
                  {teams.slice(0, 5).map((team, i) => (
                    <tr key={team.id}>
                      <td>#{i + 1}</td>
                      <td>{team.owner}</td>
                      <td>{team.wins}-{team.losses}-{team.ties}</td>
                      <td>{team.points.toFixed(2)}</td>
                      <td>{team.pointsAgainst.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        {page === 'My Leagues' && (
          <>
            <h2>League portfolio</h2>
            <div className="dashboard-grid">
              {leagues.map(league => (
                <button
                  key={league.league_id}
                  className="league-card"
                  style={{ color: 'white', textAlign: 'left' }}
                  onClick={() => { setSelectedId(league.league_id); setPage('Dashboard'); }}
                >
                  <div className="league-name">{league.name}</div>
                  <p>{league.season} · {league.total_rosters} teams</p>
                  <span className="badge">{league.status}</span>
                </button>
              ))}
            </div>
          </>
        )}
        {page === 'Standings' && (
          <>
            <h2>League standings</h2>
            <div className="table-container">
              <table>
                <thead><tr><th>Rank</th><th>Manager</th><th>W</th><th>L</th><th>T</th><th>PF</th><th>PA</th></tr></thead>
                <tbody>
                  {teams.map((team, i) => (
                    <tr key={team.id}>
                      <td>#{i + 1}</td>
                      <td>{team.owner}</td>
                      <td>{team.wins}</td>
                      <td>{team.losses}</td>
                      <td>{team.ties}</td>
                      <td>{team.points.toFixed(2)}</td>
                      <td>{team.pointsAgainst.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
        {page === 'Matchups' && (
          <>
            <h2>Weekly matchups</h2>
            <p>Showing the current league matchup period.</p>
            <div className="dashboard-grid">
              {(leagueData.matchups || []).map((match, i) => {
                const team = teams.find(t => t.id === match.roster_id);
                const opponent = (leagueData.matchups || []).find(
                  m => m.matchup_id === match.matchup_id && m.roster_id !== match.roster_id
                );
                if (opponent && match.roster_id > opponent.roster_id) return null;
                const otherTeam = teams.find(t => t.id === opponent?.roster_id);
                return (
                  <div className="card" key={`${match.roster_id}-${i}`}>
                    <div className="card-title">MATCHUP {match.matchup_id ?? '-'}</div>
                    <h3>{team?.owner || `Team ${match.roster_id}`}</h3>
                    <div className="stat-value">{Number(match.points || 0).toFixed(2)}</div>
                    <p>VS</p>
                    <h3>{otherTeam?.owner || (opponent ? `Team ${opponent.roster_id}` : 'Bye / unmatched')}</h3>
                    <div className="stat-value">{Number(opponent?.points || 0).toFixed(2)}</div>
                  </div>
                );
              })}
            </div>
          </>
        )}
        {page === 'Jarvis' && (
          <section className="jarvis-card">
            <div className="jarvis-title"><span className="jarvis-indicator" /> JARVIS AI</div>
            <p>Your fantasy football intelligence assistant.</p>
            <form onSubmit={askJarvis}>
              <input
                value={jarvisQuestion}
                onChange={e => setJarvisQuestion(e.target.value)}
                placeholder="Ask Jarvis about your league..."
                aria-label="Ask Jarvis"
              />
              <button className="btn btn-primary" style={{ marginTop: 12 }} type="submit">
                Ask Jarvis
              </button>
            </form>
            {jarvisAnswer && (
              <div className="card" style={{ marginTop: 18 }}>
                <strong>Jarvis</strong>
                <p style={{ marginBottom: 0 }}>{jarvisAnswer}</p>
              </div>
            )}
            <p style={{ marginTop: 16, fontSize: 12 }}>
              Current version: league-data assistant. Full AI analysis requires a secure AI backend.
            </p>
          </section>
        )}
      </>
    )}
    {!loading && !leagueData && (
      <section className="jarvis-card">
        <div className="jarvis-title"><span className="jarvis-indicator" /> JARVIS IS READY</div>
        <p>Connect your Sleeper account to unlock your league dashboard, standings and matchup data.</p>
        <button className="btn btn-primary" onClick={() => setPage('Jarvis')}>Meet Jarvis</button>
      </section>
    )}
    <footer style={{ textAlign: 'center', padding: '35px 0', color: 'var(--muted)', fontSize: 12 }}>
      WISEFANTASY · BUILT FOR THE COMPETITIVE
    </footer>
  </main>
</div>

);
}
