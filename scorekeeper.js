(function (root) {
  'use strict';

  function toScore(value) {
    const number = Number.parseInt(value, 10);
    return Number.isFinite(number) ? number : 0;
  }

  function totalFor(playerId, rounds) {
    return rounds.reduce((sum, round) => sum + toScore(round.scores[playerId]), 0);
  }

  function getTotals(players, rounds) {
    return players
      .map((player) => ({ ...player, total: totalFor(player.id, rounds) }))
      .sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  }

  function stripRemovedPlayer(rounds, playerId) {
    return rounds.map((round) => {
      const scores = { ...round.scores };
      delete scores[playerId];
      return { ...round, scores };
    });
  }

  const api = { toScore, totalFor, getTotals, stripRemovedPlayer };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Flip7Scorekeeper = api;
})(typeof globalThis !== 'undefined' ? globalThis : window);
