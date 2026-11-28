import { GameController } from '../src/GameController';
import { Ship } from '../src/Ship';

describe('GameController', () => {
  test('creates a human player and a computer', () => {
    const game = GameController();

    expect(game.player.type).toBe('human');
    expect(game.computer.type).toBe('computer');
  });

  test('allows the human player to attack the computer', () => {
    const game = GameController();
    const ship = Ship(1);

    game.computer.gameboard.placeShip(ship, [[0, 0]]);

    game.playTurn([0, 0]);

    expect(ship.hits).toBe(1);
  });

  test('detects when the game is over', () => {
    const game = GameController();
    const ship = Ship(1);

    game.computer.gameboard.placeShip(ship, [[0, 0]]);

    expect(game.isGameOver()).toBe(false);

    game.playTurn([0, 0]);

    expect(game.isGameOver()).toBe(true);
  });

  test('computer does not repeat an attack', () => {
    const game = GameController();

    game.computer.gameboard.placeShip(Ship(1), [[0, 0]]);

    for (let i = 0; i < 10; i++) {
      game.playTurn([9, 9]);
    }

    const attacks = game.player.gameboard.attackedCoordinates;

    expect(
      new Set(attacks.map((position) => JSON.stringify(position))).size,
    ).toBe(attacks.length);
  });
});
