import { Ship } from '../src/Ship';

describe('Ship', () => {
  test('creates a ship with a given length', () => {
    const ship = Ship(3);

    expect(ship.length).toBe(3);
  });

  test('records a hit', () => {
    const ship = Ship(3);

    ship.hit();

    expect(ship.hits).toBe(1);
  });

  test('determines if a ship is sunk', () => {
    const ship = Ship(2);

    ship.hit();
    ship.hit();

    expect(ship.isSunk()).toBe(true);
  });

  test('determines if a ship is not sunk', () => {
    const ship = Ship(3);

    ship.hit();

    expect(ship.isSunk()).toBe(false);
  });
});
