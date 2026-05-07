// ── MOCK DATA ─────────────────────────────────────────────────────────────────

const GAMES = [
  // LIVE
  {
    id: 0,
    status: 'live',
    sport: 'nfl',
    home: { name: 'Kansas City Chiefs', abbr: 'KC', color1: '#E31837', color2: '#FFB81C' },
    away: { name: 'Buffalo Bills', abbr: 'BUF', color1: '#00338D', color2: '#C60C30' },
    homeScore: 24, awayScore: 17,
    time: 'Q3 · 8:42',
    channel: 'ESPN / Monday Night',
    channelColor: '#CC0000',
    description: 'A high-stakes AFC showdown between two Super Bowl contenders. Patrick Mahomes leads the Chiefs as Josh Allen tries to rally the Bills in a must-watch primetime matchup.',
    tags: ['AFC', 'Primetime', 'Playoff Implications', 'QB Duel'],
    gradient: 'linear-gradient(135deg, #1a0510, #0a0a1f)'
  },
  {
    id: 1,
    status: 'live',
    sport: 'nba',
    home: { name: 'Los Angeles Lakers', abbr: 'LAL', color1: '#552583', color2: '#FDB927' },
    away: { name: 'Boston Celtics', abbr: 'BOS', color1: '#007A33', color2: '#BA9653' },
    homeScore: 98, awayScore: 101,
    time: 'Q4 · 3:21',
    channel: 'TNT / Max',
    channelColor: '#7B2DF8',
    description: 'The NBA\'s greatest rivalry is heating up. The Celtics lead late in the fourth as LeBron fights to keep the Lakers in contention.',
    tags: ['NBA Finals Rematch', 'Greatest Rivalry', 'Max Exclusive'],
    gradient: 'linear-gradient(135deg, #1a0a2e, #0a1f0a)'
  },
  {
    id: 2,
    status: 'live',
    sport: 'mlb',
    home: { name: 'New York Yankees', abbr: 'NYY', color1: '#003087', color2: '#E4002B' },
    away: { name: 'Los Angeles Dodgers', abbr: 'LAD', color1: '#005A9C', color2: '#EF3E42' },
    homeScore: 3, awayScore: 5,
    time: 'Bot 7th · 2 Outs',
    channel: 'Fox / FS1',
    channelColor: '#FF6600',
    description: 'Two historic franchises meeting on the national stage. The Dodgers lead late as the Yankees look for a comeback at the Stadium.',
    tags: ['Classic Rivalry', 'National Broadcast', 'Fox Sports'],
    gradient: 'linear-gradient(135deg, #050518, #0a0020)'
  },
  {
    id: 3,
    status: 'live',
    sport: 'nhl',
    home: { name: 'Toronto Maple Leafs', abbr: 'TOR', color1: '#003E7E', color2: '#FFFFFF' },
    away: { name: 'Tampa Bay Lightning', abbr: 'TBL', color1: '#002868', color2: '#FFFFFF' },
    homeScore: 2, awayScore: 2,
    time: 'P2 · 14:33',
    channel: 'ESPN+',
    channelColor: '#CC0000',
    description: 'A tight playoff-style matchup on ESPN+. Both teams are locked at 2-2 heading into a critical second period.',
    tags: ['Original Six', 'ESPN+ Exclusive', 'Tied Game'],
    gradient: 'linear-gradient(135deg, #050520, #050520)'
  },
  // UPCOMING
  {
    id: 4,
    status: 'upcoming',
    sport: 'nfl',
    home: { name: 'San Francisco 49ers', abbr: 'SF', color1: '#AA0000', color2: '#B3995D' },
    away: { name: 'Philadelphia Eagles', abbr: 'PHI', color1: '#004C54', color2: '#A5ACAF' },
    homeScore: null, awayScore: null,
    time: 'Today · 8:20 PM ET',
    channel: 'NBC / Peacock',
    channelColor: '#9B59B6',
    description: 'Sunday Night Football matchup between two NFC powerhouses. Both teams are fighting for playoff positioning in a critical divisional battle.',
    tags: ['NFC', 'Sunday Night', 'NBC / Peacock', 'Division Race'],
    gradient: 'linear-gradient(135deg, #1a0505, #051a0a)'
  },
  {
    id: 5,
    status: 'upcoming',
    sport: 'nba',
    home: { name: 'Golden State Warriors', abbr: 'GSW', color1: '#1D428A', color2: '#FFC72C' },
    away: { name: 'Oklahoma City Thunder', abbr: 'OKC', color1: '#007AC1', color2: '#EF3B24' },
    homeScore: null, awayScore: null,
    time: 'Tonight · 10:00 PM ET',
    channel: 'ESPN',
    channelColor: '#CC0000',
    description: 'A meeting of NBA generations: Steph Curry and the Warriors host the young-gun Thunder in a nationally televised showdown.',
    tags: ['Western Conference', 'Late Night', 'ESPN'],
    gradient: 'linear-gradient(135deg, #0a0a1f, #1a100a)'
  },
  {
    id: 6,
    status: 'upcoming',
    sport: 'mlb',
    home: { name: 'Atlanta Braves', abbr: 'ATL', color1: '#CE1141', color2: '#13274F' },
    away: { name: 'Houston Astros', abbr: 'HOU', color1: '#002D62', color2: '#EB6E1F' },
    homeScore: null, awayScore: null,
    time: 'Tomorrow · 7:20 PM ET',
    channel: 'Apple TV+',
    channelColor: '#555555',
    description: 'Friday Night Baseball on Apple TV+. A rematch of last season\'s ALCS as the Braves host Houston in a sold-out Truist Park.',
    tags: ['Friday Night Baseball', 'Apple TV+ Exclusive', 'ALCS Preview'],
    gradient: 'linear-gradient(135deg, #1a0508, #050a1a)'
  },
  {
    id: 7,
    status: 'upcoming',
    sport: 'mls',
    home: { name: 'Inter Miami CF', abbr: 'MIA', color1: '#F7B5CD', color2: '#231F20' },
    away: { name: 'LA Galaxy', abbr: 'LA', color1: '#00245D', color2: '#FFD200' },
    homeScore: null, awayScore: null,
    time: 'Saturday · 7:30 PM ET',
    channel: 'Apple TV+ / MLS Season Pass',
    channelColor: '#555555',
    description: 'A marquee MLS matchup exclusively on Apple TV+. Inter Miami hosts LA Galaxy in a battle for Eastern Conference positioning.',
    tags: ['MLS Season Pass', 'Apple TV+', 'Exclusive'],
    gradient: 'linear-gradient(135deg, #1a0510, #050a1a)'
  },
  {
    id: 8,
    status: 'upcoming',
    sport: 'college',
    home: { name: 'Ohio State Buckeyes', abbr: 'OSU', color1: '#BB0000', color2: '#666666' },
    away: { name: 'Michigan Wolverines', abbr: 'MICH', color1: '#00274C', color2: '#FFCB05' },
    homeScore: null, awayScore: null,
    time: 'Saturday · 12:00 PM ET',
    channel: 'ABC',
    channelColor: '#0068D9',
    description: 'The biggest rivalry in college football. The Game comes to Columbus as Ohio State hosts Michigan in a matchup that could decide the Big Ten title.',
    tags: ['The Game', 'Big Ten', 'Rivalry Week', 'College Playoff Implications'],
    gradient: 'linear-gradient(135deg, #1a0505, #050a1a)'
  },
  // REPLAY
  {
    id: 9,
    status: 'replay',
    sport: 'nba',
    home: { name: 'Denver Nuggets', abbr: 'DEN', color1: '#0E2240', color2: '#FEC524' },
    away: { name: 'Minnesota Timberwolves', abbr: 'MIN', color1: '#0C2340', color2: '#236192' },
    homeScore: 118, awayScore: 112,
    time: 'Final',
    channel: 'TNT / Max',
    channelColor: '#7B2DF8',
    description: 'Nikola Jokić put up another triple-double as the Nuggets edged out the Timberwolves in a physical Western Conference battle. Full game replay available now.',
    tags: ['Final Score', 'Replay', 'Triple-Double', 'Max'],
    gradient: 'linear-gradient(135deg, #050a20, #100a05)'
  },
  {
    id: 10,
    status: 'replay',
    sport: 'nfl',
    home: { name: 'Dallas Cowboys', abbr: 'DAL', color1: '#003594', color2: '#041E42' },
    away: { name: 'New York Giants', abbr: 'NYG', color1: '#0B2265', color2: '#A71930' },
    homeScore: 34, awayScore: 20,
    time: 'Final',
    channel: 'CBS / Paramount+',
    channelColor: '#0064FF',
    description: 'The Cowboys dominated the Giants in a complete team performance. Full game and highlights available to replay anytime.',
    tags: ['Final Score', 'Replay', 'NFC East', 'Paramount+'],
    gradient: 'linear-gradient(135deg, #050a20, #051520)'
  },
  {
    id: 11,
    status: 'replay',
    sport: 'nhl',
    home: { name: 'Vegas Golden Knights', abbr: 'VGK', color1: '#B4975A', color2: '#333F42' },
    away: { name: 'Colorado Avalanche', abbr: 'COL', color1: '#6F263D', color2: '#236192' },
    homeScore: 4, awayScore: 3,
    time: 'Final · OT',
    channel: 'ESPN+',
    channelColor: '#CC0000',
    description: 'A thrilling overtime finish as Vegas edged Colorado in a Western Conference clash. Watch the full OT winner whenever you want.',
    tags: ['OT Thriller', 'Replay', 'Western Conf', 'ESPN+'],
    gradient: 'linear-gradient(135deg, #15100a, #0a050f)'
  }
];

const MY_TEAMS = [
  { name: 'Kansas City Chiefs', abbr: 'KC', color: '#E31837', sport: 'nfl', live: true },
  { name: 'Los Angeles Lakers', abbr: 'LAL', color: '#552583', sport: 'nba', live: true },
  { name: 'New York Yankees', abbr: 'NYY', color: '#003087', sport: 'mlb', live: true },
  { name: 'Colorado Avalanche', abbr: 'COL', color: '#6F263D', sport: 'nhl', live: false },
];

// ── STATE ─────────────────────────────────────────────────────────────────────

let currentFilter = 'all';

// ── INIT ──────────────────────────────────────────────────────────────────────

function init() {
  renderSidebarTeams();
  renderHero();
  renderGames();
}

// ── SIDEBAR ───────────────────────────────────────────────────────────────────

function renderSidebarTeams() {
  const el = document.getElementById('my-teams');
  el.innerHTML = MY_TEAMS.map(t => `
    <div class="sidebar-team" onclick="setFilter('${t.sport}', null)">
      <div class="team-dot ${t.live ? 'live' : ''}" style="background:${t.color}"></div>
      <span>${t.abbr} ${t.live ? '<span style="font-size:0.65rem;color:#ff4444">●</span>' : ''}</span>
    </div>`).join('');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ── FILTER ────────────────────────────────────────────────────────────────────

function setFilter(filter, btn) {
  currentFilter = filter;
  if (btn) {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderHero();
  renderGames();
  document.getElementById('sidebar').classList.remove('open');
}

function filtered(status) {
  return GAMES.filter(g =>
    g.status === status && (currentFilter === 'all' || g.sport === currentFilter)
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────

function renderHero() {
  const live = filtered('live');
  if (live.length === 0) return;
  const g = live[0];
  document.getElementById('hero-bg').style.background = g.gradient;
  document.getElementById('hero-teams').textContent = `${g.away.abbr} @ ${g.home.abbr}`;
  document.getElementById('hero-score').textContent = `${g.away.abbr} ${g.awayScore}  –  ${g.homeScore} ${g.home.abbr}`;
  document.getElementById('hero-meta').textContent = `${g.time}  ·  ${g.channel}`;
  document.getElementById('hero-game').onclick = () => openPlayer(g.id);
}

// ── GAME CARDS ────────────────────────────────────────────────────────────────

function renderGames() {
  renderSection('games-live', filtered('live'), 'live');
  renderSection('games-upcoming', filtered('upcoming'), 'upcoming');
  renderSection('games-replay', filtered('replay'), 'replay');

  const liveCount = filtered('live').length;
  document.getElementById('live-count').textContent = liveCount;
}

function renderSection(id, games, status) {
  const el = document.getElementById(id);
  el.innerHTML = games.length === 0
    ? `<div style="color:var(--muted);font-size:0.85rem;padding:0.5rem 0">No ${status} games right now.</div>`
    : games.map(g => gameCard(g, status)).join('');
}

function gameCard(g, status) {
  const scoreHTML = g.homeScore !== null
    ? `<div class="card-score">${g.away.abbr} ${g.awayScore}–${g.homeScore} ${g.home.abbr}</div>`
    : '';
  return `
    <div class="game-card" onclick="openPlayer(${g.id})">
      <div class="card-thumb">
        <div class="card-thumb-bg" style="background:${g.gradient}"></div>
        <div class="card-badge ${status}">${status === 'live' ? '● LIVE' : status === 'upcoming' ? '⏱ UPCOMING' : '▶ REPLAY'}</div>
        <div class="card-teams-display">
          <span>${g.away.abbr}</span>
          <span class="card-vs">@</span>
          <span>${g.home.abbr}</span>
        </div>
        ${scoreHTML}
      </div>
      <div class="card-body">
        <div class="card-title">${g.away.name} @ ${g.home.name}</div>
        <div class="card-meta">
          <span>${g.time}</span>
          <span class="card-channel" style="color:${g.channelColor}">${g.channel.split('/')[0].trim()}</span>
        </div>
      </div>
    </div>`;
}

// ── PLAYER ────────────────────────────────────────────────────────────────────

function openPlayer(id) {
  const g = GAMES.find(x => x.id === id);
  if (!g) return;

  document.getElementById('player-bg').style.background = g.gradient;
  document.getElementById('player-teams-display').textContent = `${g.away.abbr} @ ${g.home.abbr}`;
  document.getElementById('player-score-display').textContent =
    g.homeScore !== null ? `${g.away.abbr} ${g.awayScore} – ${g.homeScore} ${g.home.abbr}  ·  ${g.time}` : `${g.time}`;
  document.getElementById('player-status').textContent =
    g.status === 'live' ? '🔴 Streaming Live' : g.status === 'upcoming' ? '⏱ Starts Soon' : '▶ Full Replay Available';

  const elapsed = g.status === 'replay' ? 92 : g.status === 'live' ? 35 : 0;
  document.getElementById('progress-fill').style.width = elapsed + '%';
  document.getElementById('time-display').textContent =
    g.status === 'live' ? g.time : g.status === 'replay' ? 'Full Game Available' : 'Not Started';

  document.getElementById('player-game-title').textContent = `${g.away.name} @ ${g.home.name}`;
  document.getElementById('player-game-meta').textContent = `${g.channel}  ·  ${g.time}`;
  document.getElementById('player-source').textContent = g.channel;
  document.getElementById('player-source').style.color = g.channelColor;
  document.getElementById('player-description').textContent = g.description;
  document.getElementById('player-tags').innerHTML = g.tags.map(t =>
    `<span class="player-tag">${t}</span>`).join('');

  document.getElementById('player-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePlayer(e) {
  if (e && e.target !== document.getElementById('player-overlay')) return;
  document.getElementById('player-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// ── SEARCH ────────────────────────────────────────────────────────────────────

function handleSearch(val) {
  const q = val.toLowerCase();
  if (!q) { renderGames(); return; }
  const results = GAMES.filter(g =>
    g.home.name.toLowerCase().includes(q) ||
    g.away.name.toLowerCase().includes(q) ||
    g.sport.includes(q) ||
    g.channel.toLowerCase().includes(q)
  );
  document.getElementById('games-live').innerHTML = results.filter(g => g.status === 'live').map(g => gameCard(g, 'live')).join('') || `<div style="color:var(--muted);font-size:0.85rem">No results</div>`;
  document.getElementById('games-upcoming').innerHTML = results.filter(g => g.status === 'upcoming').map(g => gameCard(g, 'upcoming')).join('') || '';
  document.getElementById('games-replay').innerHTML = results.filter(g => g.status === 'replay').map(g => gameCard(g, 'replay')).join('') || '';
}

// ── START ─────────────────────────────────────────────────────────────────────
init();
