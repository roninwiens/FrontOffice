
import React, { useState } from 'react';

export default function App() {
  const [id, setId] = useState('');
  const [league, setLeague] = useState(null);
  const [teams, setTeams] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function connect() {
    setLoading(true);
    setError('');
    setLeague(null);

    try {
      if (!id.trim()) throw new Error('Enter a league ID');

      const base = `https://api.sleeper.app/v1/league/${id.trim()}`;

      const [l, u, r] = await Promise.all([
        fetch(base).then(x => x.json()),
        fetch(base + '/users').then(x => x.json()),
        fetch(base + '/rosters').then(x => x.json())
      ]);

      if (!l.league_id) throw new Error('League not found');

      setLeague(l);
      setTeams(r.map(roster => ({
        id: roster.roster_id,
        name: u.find(x => x.user_id === roster.owner_id)?.display_name || 'Unknown',
        wins: roster.settings?.wins || 0,
        losses: roster.settings?.losses || 0,
        players: roster.players?.length || 0
      })));
    } catch (e) {
      setError(e.message);
    }

    setLoading(false);
  }

  return (
    <div style={{background:'#080d18',color:'white',minHeight:'100vh',padding:24,fontFamily:'Arial'}}>
      <h1>🏈 SLEEPER LEAGUE SCOUT</h1>
      <p>YOUR FANTASY FOOTBALL COMMAND CENTER</p>

      <h2>Connect Your League</h2>
      <input
        value={id}
        onChange={e => setId(e.target.value)}
        placeholder="Sleeper League ID"
        style={{padding:14,width:'100%',boxSizing:'border-box'}}
      />
      <button onClick={connect} disabled={loading}
        style={{padding:14,marginTop:12,background:'#168cff',color:'white',border:0,borderRadius:8}}>
        {loading ? 'Connecting...' : 'Connect League'}
      </button>

      {error && <p style={{color:'#ff7777'}}>{error}</p>}

      {league && <>
        <h2>{league.name}</h2>
        <p>Season: {league.season} | Teams: {teams.length}</p>
        <h2>League Teams</h2>
        {teams.map(t => (
          <div key={t.id} style={{background:'#151e30',padding:16,marginBottom:10,borderRadius:10}}>
            <h3>{t.name}</h3>
            <p>Record: {t.wins}-{t.losses}</p>
            <p>Roster size: {t.players}</p>
          </div>
        ))}
      </>}

      <h2>Scouting Tools</h2>
      {['Trade Analyzer','Player Rankings','Team Evaluations','Matchup Analyzer','Waiver Wire','Playoff Predictor'].map(x => (
        <div key={x} style={{background:'#151e30',padding:16,marginBottom:8,borderRadius:10}}>
          {x}
        </div>
      ))}
    </div>
  );
}


