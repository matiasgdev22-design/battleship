import { Player } from '../src/Player';

describe('Player', () => {
  test('creates a player with a gameboard', () => {
    const player = Player();

    expect(player.gameboard).toBeDefined();
  });

  test('creates a computer player', () => {
    const computer = Player('computer');

    expect(computer.type).toBe('computer');
  });

  test('creates a human player by default', () => {
    const player = Player();

    expect(player.type).toBe('human');
  });
});
