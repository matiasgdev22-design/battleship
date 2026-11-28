import { Gameboard } from '../src/Gameboard';
import { Ship } from '../src/Ship';

describe('Gameboard', () => {
  test('places a ship at specific coordinates', () => {
    const board = Gameboard();
    const ship = Ship(3);

    board.placeShip(ship, [
      [0, 0],
      [0, 1],
      [0, 2],
    ]);

    expect(board.ships.length).toBe(1);
  });

  test('receives an attack and registers a hit', () => {
    const board = Gameboard();
    const ship = Ship(2);

    board.placeShip(ship, [
      [0, 0],
      [0, 1],
    ]);
    board.receiveAttack([0, 0]);

    expect(ship.hits).toBe(1);
  });

  test('records missed attacks', () => {
    const board = Gameboard();

    board.receiveAttack([3, 3]);

    expect(board.missedAttacks).toContainEqual([3, 3]);
  });

  test('determines if all ships are sunk', () => {
    const board = Gameboard();
    const ship = Ship(1);

    board.placeShip(ship, [[0, 0]]);
    board.receiveAttack([0, 0]);

    expect(board.areAllShipsSunk()).toBe(true);
  });

  test('does not allow repeated attacks', () => {
    const board = Gameboard();
    const ship = Ship(2);

    board.placeShip(ship, [
      [0, 0],
      [0, 1],
    ]);

    board.receiveAttack([0, 0]);
    board.receiveAttack([0, 0]);

    expect(ship.hits).toBe(1);
  });

  test('does not allow overlapping ships', () => {
    const board = Gameboard();

    board.placeShip(Ship(2), [
      [0, 0],
      [0, 1],
    ]);

    expect(() => {
      board.placeShip(Ship(2), [
        [0, 1],
        [0, 2],
      ]);
    }).toThrow();
  });

  test('records successful attacks', () => {
    const board = Gameboard();
    const ship = Ship(2);

    board.placeShip(ship, [
      [0, 0],
      [0, 1],
    ]);
    board.receiveAttack([0, 0]);

    expect(board.attackedCoordinates).toContainEqual([0, 0]);
  });
});
