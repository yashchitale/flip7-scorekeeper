const assert = require('node:assert/strict');
const { toScore, totalFor, getTotals, stripRemovedPlayer } = require('./scorekeeper.js');

const players = [
  { id: 'player-a', name: 'Player A' },
  { id: 'player-b', name: 'Player B' },
  { id: 'player-c', name: 'Player C' },
  { id: 'player-d', name: 'Player D' },
  { id: 'player-e', name: 'Player E' },
];

const rounds = [
  { scores: { 'player-a': 41, 'player-b': 0, 'player-c': 0, 'player-d': 0, 'player-e': 0 } },
  { scores: { 'player-a': 24, 'player-b': 26, 'player-c': 36, 'player-d': 0, 'player-e': 40 } },
  { scores: { 'player-a': 45, 'player-b': 34, 'player-c': 0, 'player-d': 0, 'player-e': 30 } },
  { scores: { 'player-a': 0, 'player-b': 0, 'player-c': 0, 'player-d': 27, 'player-e': 33 } },
  { scores: { 'player-a': 34, 'player-b': 0, 'player-c': 8, 'player-d': 73, 'player-e': 41 } },
  { scores: { 'player-a': 27, 'player-b': 49, 'player-c': 0, 'player-d': 35, 'player-e': 0 } },
  { scores: { 'player-a': 0, 'player-b': 0, 'player-c': 0, 'player-d': 0, 'player-e': 29 } },
  { scores: { 'player-a': 8, 'player-b': 0, 'player-c': 0, 'player-d': 0, 'player-e': 3 } },
  { scores: { 'player-a': 42, 'player-b': 0, 'player-c': 0, 'player-d': 0, 'player-e': 0 } },
];

assert.equal(toScore(''), 0);
assert.equal(toScore('42'), 42);
assert.equal(totalFor('player-a', rounds), 221);
assert.equal(totalFor('player-e', rounds), 176);
assert.deepEqual(
  getTotals(players, rounds).map((player) => [player.name, player.total]),
  [
    ['Player A', 221],
    ['Player E', 176],
    ['Player D', 135],
    ['Player B', 109],
    ['Player C', 44],
  ],
);
assert.equal(stripRemovedPlayer(rounds, 'player-a')[0].scores['player-a'], undefined);

console.log('Scorekeeper tests passed.');
