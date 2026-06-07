const { toScore, getTotals, stripRemovedPlayer } = window.Flip7Scorekeeper;

const STORAGE_KEY = 'flip7-simple-scorekeeper-v1';

const defaultState = {
  players: [
    { id: crypto.randomUUID(), name: 'Player 1' },
    { id: crypto.randomUUID(), name: 'Player 2' },
  ],
  rounds: [],
};

let state = loadState();

const playerForm = document.querySelector('#player-form');
const playerName = document.querySelector('#player-name');
const playersEl = document.querySelector('#players');
const roundForm = document.querySelector('#round-form');
const totalsEl = document.querySelector('#totals');
const historyEl = document.querySelector('#history');

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.players) && Array.isArray(saved.rounds)) return saved;
  } catch (_) {}
  return structuredClone(defaultState);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
  }[char]));
}

function render() {
  saveState();
  renderPlayers();
  renderRoundForm();
  renderTotals();
  renderHistory();
}

function renderPlayers() {
  playersEl.innerHTML = '';
  state.players.forEach((player) => {
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.innerHTML = `<span>${escapeHtml(player.name)}</span>`;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = '×';
    remove.ariaLabel = `Remove ${player.name}`;
    remove.addEventListener('click', () => {
      state.players = state.players.filter((p) => p.id !== player.id);
      state.rounds = stripRemovedPlayer(state.rounds, player.id);
      render();
    });

    chip.append(remove);
    playersEl.append(chip);
  });
}

function renderRoundForm() {
  roundForm.innerHTML = '';
  if (!state.players.length) {
    roundForm.innerHTML = '<p class="empty">Add a player first.</p>';
    return;
  }

  const fields = document.createElement('div');
  fields.className = 'score-fields';

  state.players.forEach((player) => {
    const label = document.createElement('label');
    label.innerHTML = `<span>${escapeHtml(player.name)}</span>`;
    const input = document.createElement('input');
    input.type = 'number';
    input.inputMode = 'numeric';
    input.placeholder = '0';
    input.dataset.playerId = player.id;
    label.append(input);
    fields.append(label);
  });

  const save = document.createElement('button');
  save.type = 'submit';
  save.className = 'save-round';
  save.textContent = `Save round ${state.rounds.length + 1}`;

  roundForm.append(fields, save);
}

function renderTotals() {
  const rows = getTotals(state.players, state.rounds);

  totalsEl.innerHTML = rows.length ? '' : '<li class="empty">No players yet.</li>';
  rows.forEach((player, index) => {
    const row = document.createElement('li');
    row.className = index === 0 ? 'leader' : '';
    row.innerHTML = `
      <span class="rank">${index + 1}</span>
      <span class="name">${escapeHtml(player.name)}</span>
      <strong>${player.total}</strong>
    `;
    totalsEl.append(row);
  });
}

function renderHistory() {
  historyEl.innerHTML = '';
  if (!state.rounds.length) {
    historyEl.innerHTML = '<p class="empty">No rounds yet.</p>';
    return;
  }

  [...state.rounds].reverse().forEach((round, reverseIndex) => {
    const roundNumber = state.rounds.length - reverseIndex;
    const article = document.createElement('article');
    article.className = 'round';
    const items = state.players.map((player) => {
      const score = toScore(round.scores[player.id]);
      return `<li><span>${escapeHtml(player.name)}</span><strong>${score}</strong></li>`;
    }).join('');
    article.innerHTML = `<h3>Round ${roundNumber}</h3><ul>${items}</ul>`;
    historyEl.append(article);
  });
}

playerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = playerName.value.trim();
  if (!name) return;
  state.players.push({ id: crypto.randomUUID(), name });
  playerName.value = '';
  render();
});

roundForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!state.players.length) return;
  const scores = {};
  roundForm.querySelectorAll('input[data-player-id]').forEach((input) => {
    scores[input.dataset.playerId] = toScore(input.value);
  });
  state.rounds.push({ scores });
  render();
});

document.querySelector('#undo').addEventListener('click', () => {
  state.rounds.pop();
  render();
});

document.querySelector('#reset').addEventListener('click', () => {
  if (!confirm('Reset all players, rounds and totals?')) return;
  state = structuredClone(defaultState);
  render();
});

render();
