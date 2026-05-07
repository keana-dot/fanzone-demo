// ── MOCK DATA ─────────────────────────────────────────────────────────────────

const GAMES = [
  {
    id: 0, status: 'live', sport: 'nfl',
    home: { name: 'Kansas City Chiefs', abbr: 'KC', color: '#E31837' },
    away: { name: 'Buffalo Bills',      abbr: 'BUF', color: '#00338D' },
    homeScore: 24, awayScore: 17,
    time: 'Q3 · 8:42', channel: 'ESPN · Monday Night Football',
    gradient: 'linear-gradient(140deg, #1c040a 0%, #08091f 100%)',
    description: 'A high-stakes AFC showdown between two Super Bowl contenders. Patrick Mahomes leads the Chiefs as Josh Allen rallies the Bills in a must-watch primetime matchup.',
    tags: ['AFC', 'Primetime', 'Playoff Implications', 'QB Duel']
  },
  {
    id: 1, status: 'live', sport: 'nba',
    home: { name: 'Los Angeles Lakers', abbr: 'LAL', color: '#552583' },
    away: { name: 'Boston Celtics',     abbr: 'BOS', color: '#007A33' },
    homeScore: 98, awayScore: 101,
    time: 'Q4 · 3:21', channel: 'TNT · Max',
    gradient: 'linear-gradient(140deg, #15082a 0%, #061a0e 100%)',
    description: 'The NBA\'s greatest rivalry. The Celtics lead late in the fourth as LeBron fights to keep the Lakers alive in this nationally televised showdown.',
    tags: ['NBA Greatest Rivalry', 'Max Exclusive', 'Late Drama']
  },
  {
    id: 2, status: 'live', sport: 'mlb',
    home: { name: 'New York Yankees',     abbr: 'NYY', color: '#003087' },
    away: { name: 'Los Angeles Dodgers', abbr: 'LAD', color: '#005A9C' },
    homeScore: 3, awayScore: 5,
    time: 'Bot 7th · 2 Outs', channel: 'Fox Sports',
    gradient: 'linear-gradient(140deg, #04071a 0%, #04071a 100%)',
    description: 'Two historic franchises colliding on the national stage. The Dodgers lead late as the Yankees look for a comeback in the Bronx.',
    tags: ['Classic Rivalry', 'National Broadcast', 'Fox Sports']
  },
  {
    id: 3, status: 'live', sport: 'nhl',
    home: { name: 'Toronto Maple Leafs', abbr: 'TOR', color: '#003E7E' },
    away: { name: 'Tampa Bay Lightning', abbr: 'TBL', color: '#002868' },
    homeScore: 2, awayScore: 2,
    time: 'P2 · 14:33', channel: 'ESPN+',
    gradient: 'linear-gradient(140deg, #030318 0%, #030318 100%)',
    description: 'A tight playoff-style matchup. Both teams locked at 2–2 heading into a critical second period on ESPN+.',
    tags: ['Original Six', 'ESPN+ Exclusive', 'Tied Game']
  },
  {
    id: 4, status: 'upcoming', sport: 'nfl',
    home: { name: 'San Francisco 49ers', abbr: 'SF',  color: '#AA0000' },
    away: { name: 'Philadelphia Eagles', abbr: 'PHI', color: '#004C54' },
    homeScore: null, awayScore: null,
    time: 'Tonight · 8:20 PM ET', channel: 'NBC · Sunday Night Football',
    gradient: 'linear-gradient(140deg, #1a0404 0%, #051a0a 100%)',
    description: 'Sunday Night Football. Two NFC powerhouses fighting for playoff seeding in a primetime clash at Levi\'s Stadium.',
    tags: ['NFC', 'Sunday Night', 'NBC / Peacock', 'Division Race']
  },
  {
    id: 5, status: 'upcoming', sport: 'nba',
    home: { name: 'Golden State Warriors', abbr: 'GSW', color: '#1D428A' },
    away: { name: 'OKC Thunder',           abbr: 'OKC', color: '#007AC1' },
    homeScore: null, awayScore: null,
    time: 'Tonight · 10:00 PM ET', channel: 'ESPN',
    gradient: 'linear-gradient(140deg, #080818 0%, #150e04 100%)',
    description: 'A generational meeting. Steph Curry and the Warriors host the young-gun Thunder in a nationally televised late-night showdown.',
    tags: ['Western Conference', 'Late Night', 'ESPN']
  },
  {
    id: 6, status: 'upcoming', sport: 'mlb',
    home: { name: 'Atlanta Braves', abbr: 'ATL', color: '#CE1141' },
    away: { name: 'Houston Astros', abbr: 'HOU', color: '#002D62' },
    homeScore: null, awayScore: null,
    time: 'Tomorrow · 7:20 PM ET', channel: 'Apple TV+ · Friday Night Baseball',
    gradient: 'linear-gradient(140deg, #1a0406 0%, #04091a 100%)',
    description: 'Friday Night Baseball exclusively on Apple TV+. A rematch of last season\'s ALCS in a sold-out Truist Park.',
    tags: ['Friday Night Baseball', 'Apple TV+ Exclusive', 'ALCS Preview']
  },
  {
    id: 7, status: 'upcoming', sport: 'mls',
    home: { name: 'Inter Miami CF', abbr: 'MIA', color: '#F7B5CD' },
    away: { name: 'LA Galaxy',      abbr: 'LA',  color: '#00245D' },
    homeScore: null, awayScore: null,
    time: 'Saturday · 7:30 PM ET', channel: 'Apple TV+ · MLS Season Pass',
    gradient: 'linear-gradient(140deg, #180510 0%, #04081a 100%)',
    description: 'Marquee MLS matchup exclusively on Apple TV+ MLS Season Pass. Inter Miami hosts LA Galaxy in a battle for Eastern Conference positioning.',
    tags: ['MLS Season Pass', 'Apple TV+', 'Eastern Conf']
  },
  {
    id: 8, status: 'upcoming', sport: 'college',
    home: { name: 'Ohio State Buckeyes', abbr: 'OSU',  color: '#BB0000' },
    away: { name: 'Michigan Wolverines', abbr: 'MICH', color: '#00274C' },
    homeScore: null, awayScore: null,
    time: 'Saturday · 12:00 PM ET', channel: 'ABC',
    gradient: 'linear-gradient(140deg, #1a0404 0%, #04061a 100%)',
    description: 'The Game. The biggest rivalry in college football comes to Columbus. A win here could decide the Big Ten title.',
    tags: ['The Game', 'Big Ten', 'Rivalry Week', 'CFP Implications']
  },
  {
    id: 9, status: 'replay', sport: 'nba',
    home: { name: 'Denver Nuggets',         abbr: 'DEN', color: '#0E2240' },
    away: { name: 'Minnesota Timberwolves', abbr: 'MIN', color: '#0C2340' },
    homeScore: 118, awayScore: 112,
    time: 'Final', channel: 'TNT · Max',
    gradient: 'linear-gradient(140deg, #05091a 0%, #0a0804 100%)',
    description: 'Nikola Jokić posted another triple-double as the Nuggets edged the Timberwolves. Full game replay available now.',
    tags: ['Final Score', 'Replay', 'Triple-Double', 'Max']
  },
  {
    id: 10, status: 'replay', sport: 'nfl',
    home: { name: 'Dallas Cowboys', abbr: 'DAL', color: '#003594' },
    away: { name: 'New York Giants', abbr: 'NYG', color: '#0B2265' },
    homeScore: 34, awayScore: 20,
    time: 'Final', channel: 'CBS · Paramount+',
    gradient: 'linear-gradient(140deg, #04061a 0%, #04061a 100%)',
    description: 'The Cowboys dominated the Giants in a complete team performance. Full game and highlights available to replay anytime.',
    tags: ['Final Score', 'Replay', 'NFC East', 'Paramount+']
  },
  {
    id: 11, status: 'replay', sport: 'nhl',
    home: { name: 'Vegas Golden Knights', abbr: 'VGK', color: '#B4975A' },
    away: { name: 'Colorado Avalanche',   abbr: 'COL', color: '#6F263D' },
    homeScore: 4, awayScore: 3,
    time: 'Final · OT', channel: 'ESPN+',
    gradient: 'linear-gradient(140deg, #120d04 0%, #0a040d 100%)',
    description: 'A thrilling overtime finish as Vegas edged Colorado in a tightly contested Western Conference battle. Full OT replay available.',
    tags: ['OT Thriller', 'Replay', 'Western Conf', 'ESPN+']
  }
];

const MY_TEAMS = [
  { abbr: 'KC',  name: 'Kansas City Chiefs',    color: '#E31837', sport: 'nfl', live: true  },
  { abbr: 'LAL', name: 'Los Angeles Lakers',    color: '#552583', sport: 'nba', live: true  },
  { abbr: 'NYY', name: 'New York Yankees',      color: '#003087', sport: 'mlb', live: true  },
  { abbr: 'COL', name: 'Colorado Avalanche',    color: '#6F263D', sport: 'nhl', live: false },
  { abbr: 'MIA', name: 'Inter Miami CF',        color: '#F7B5CD', sport: 'mls', live: false },
];

// ── STATE ─────────────────────────────────────────────────────────────────────
let currentFilter = 'all';

// ── INIT ──────────────────────────────────────────────────────────────────────
function init() {
  renderSidebarTeams();
  renderHero();
  renderRails();
}

// ── SIDEBAR ───────────────────────────────────────────────────────────────────
function renderSidebarTeams() {
  document.getElementById('my-teams').innerHTML = MY_TEAMS.map(t => `
    <div class="sidebar-team" onclick="setFilter('${t.sport}', null)">
      <div class="team-swatch ${t.live ? 'is-live' : ''}" style="background:${t.color}"></div>
      <span>${t.name}</span>
    </div>`).join('');
}

function toggleSidebar() {
  const s = document.getElementById('sidebar');
  const o = document.getElementById('sidebar-overlay');
  s.classList.toggle('open');
  o.classList.toggle('visible');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebar-overlay').classList.remove('visible');
}

// ── FILTER ────────────────────────────────────────────────────────────────────
function setFilter(filter, btn) {
  currentFilter = filter;
  if (btn) {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  renderHero();
  renderRails();
  closeSidebar();
}

function getGames(status) {
  return GAMES.filter(g =>
    g.status === status && (currentFilter === 'all' || g.sport === currentFilter)
  );
}

// ── HERO ──────────────────────────────────────────────────────────────────────
function renderHero() {
  const live = getGames('live');
  const g = live[0];
  if (!g) return;
  document.getElementById('hero-backdrop').style.background = g.gradient;
  document.getElementById('hero-channel').textContent = g.channel;
  document.getElementById('hero-title').textContent = `${g.away.name} vs. ${g.home.name}`;
  document.getElementById('hero-score').textContent = `${g.away.abbr} ${g.awayScore}  ·  ${g.homeScore} ${g.home.abbr}`;
  document.getElementById('hero-detail').textContent = g.time;
  document.getElementById('hero-section').onclick = () => openPlayer(g.id);
}

// ── RAILS ─────────────────────────────────────────────────────────────────────
function renderRails() {
  const live     = getGames('live');
  const upcoming = getGames('upcoming');
  const replay   = getGames('replay');

  document.getElementById('live-count').textContent = live.length;
  document.getElementById('games-live').innerHTML     = live.map(g => card(g)).join('') || emptyMsg('live');
  document.getElementById('games-upcoming').innerHTML = upcoming.map(g => card(g)).join('') || emptyMsg('upcoming');
  document.getElementById('games-replay').innerHTML   = replay.map(g => card(g)).join('') || emptyMsg('replay');
}

function emptyMsg(type) {
  return `<div style="color:var(--text3);font-size:0.82rem;padding:0.5rem 0">No ${type} games right now.</div>`;
}

function card(g) {
  const scoreBadge = g.homeScore !== null
    ? `<div class="card-score-badge">${g.away.abbr} ${g.awayScore}–${g.homeScore} ${g.home.abbr}</div>` : '';
  const badgeText = g.status === 'live' ? '● Live' : g.status === 'upcoming' ? 'Upcoming' : 'Replay';
  return `
    <div class="game-card" onclick="openPlayer(${g.id})">
      <div class="card-visual">
        <div class="card-visual-bg" style="background:${g.gradient}"></div>
        <div class="card-visual-overlay"></div>
        <div class="card-badge ${g.status}">${badgeText}</div>
        ${scoreBadge}
        <div class="card-abbrs">
          <span>${g.away.abbr}</span>
          <span class="card-abbr-sep">vs</span>
          <span>${g.home.abbr}</span>
        </div>
      </div>
      <div class="card-body">
        <div class="card-name">${g.away.name} vs. ${g.home.name}</div>
        <div class="card-foot">
          <span class="card-time">${g.time}</span>
          <span class="card-ch">${g.channel.split('·')[0].trim()}</span>
        </div>
      </div>
    </div>`;
}

// ── PLAYER ────────────────────────────────────────────────────────────────────
function openPlayer(id) {
  const g = GAMES.find(x => x.id === id);
  if (!g) return;

  document.getElementById('player-bg').style.background = g.gradient;
  document.getElementById('player-matchup').textContent = `${g.away.abbr} vs. ${g.home.abbr}`;
  document.getElementById('player-scoreline').textContent = g.homeScore !== null
    ? `${g.away.abbr} ${g.awayScore}  ·  ${g.homeScore} ${g.home.abbr}  ·  ${g.time}`
    : g.time;
  document.getElementById('player-state').textContent =
    g.status === 'live' ? '● Streaming Live' : g.status === 'upcoming' ? '⏱ Starts Soon' : '▶ Full Replay';

  const pct = g.status === 'replay' ? 88 : g.status === 'live' ? 38 : 0;
  document.getElementById('scrubber-fill').style.width = pct + '%';
  document.getElementById('scrubber-thumb').style.left  = pct + '%';
  document.getElementById('ctrl-time').textContent =
    g.status === 'live' ? g.time : g.status === 'replay' ? 'Full Game' : '–';

  document.getElementById('modal-title').textContent = `${g.away.name} vs. ${g.home.name}`;
  document.getElementById('modal-subtitle').textContent = `${g.channel}  ·  ${g.time}`;
  document.getElementById('modal-channel').textContent = g.channel;
  document.getElementById('modal-desc').textContent = g.description;
  document.getElementById('modal-tags').innerHTML = g.tags.map(t =>
    `<span class="modal-tag">${t}</span>`).join('');

  document.getElementById('player-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePlayer() {
  document.getElementById('player-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('player-overlay')) closePlayer();
}

// ── SEARCH ────────────────────────────────────────────────────────────────────
function handleSearch(val) {
  const q = val.toLowerCase().trim();
  if (!q) { renderRails(); return; }
  const match = GAMES.filter(g =>
    g.home.name.toLowerCase().includes(q) ||
    g.away.name.toLowerCase().includes(q) ||
    g.home.abbr.toLowerCase().includes(q) ||
    g.away.abbr.toLowerCase().includes(q) ||
    g.sport.includes(q) ||
    g.channel.toLowerCase().includes(q)
  );
  document.getElementById('games-live').innerHTML     = match.filter(g => g.status === 'live').map(card).join('')     || emptyMsg('live');
  document.getElementById('games-upcoming').innerHTML = match.filter(g => g.status === 'upcoming').map(card).join('') || emptyMsg('upcoming');
  document.getElementById('games-replay').innerHTML   = match.filter(g => g.status === 'replay').map(card).join('')   || emptyMsg('replay');
}

// ── START ─────────────────────────────────────────────────────────────────────
init();
