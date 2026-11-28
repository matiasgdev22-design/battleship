const Gameboard = () => {
  const ships = [];
  const missedAttacks = [];
  const attackedCoordinates = [];

  const isValidCoordinate = (coordinate) => {
    return (
      Array.isArray(coordinate) &&
      coordinate.length === 2 &&
      Number.isInteger(coordinate[0]) &&
      Number.isInteger(coordinate[1]) &&
      coordinate[0] >= 0 &&
      coordinate[0] < 10 &&
      coordinate[1] >= 0 &&
      coordinate[1] < 10
    );
  };

  const placeShip = (ship, coordinates) => {
    if (!ship || !Number.isInteger(ship.length)) {
      throw new Error('Invalid ship');
    }

    if (
      !Array.isArray(coordinates) ||
      coordinates.length !== ship.length ||
      !coordinates.every(isValidCoordinate)
    ) {
      throw new Error('Invalid ship coordinates');
    }

    const uniqueCoordinates = new Set(
      coordinates.map((coordinate) => JSON.stringify(coordinate)),
    );

    if (uniqueCoordinates.size !== coordinates.length) {
      throw new Error('Ship coordinates cannot repeat');
    }

    const sameRow = coordinates.every(
      (coordinate) => coordinate[0] === coordinates[0][0],
    );

    const sameColumn = coordinates.every(
      (coordinate) => coordinate[1] === coordinates[0][1],
    );

    if (!sameRow && !sameColumn) {
      throw new Error('Ship must be placed in a straight line');
    }

    const values = coordinates.map((coordinate) =>
      sameRow ? coordinate[1] : coordinate[0],
    );

    values.sort((a, b) => a - b);

    for (let i = 1; i < values.length; i++) {
      if (values[i] !== values[i - 1] + 1) {
        throw new Error('Ship coordinates must be consecutive');
      }
    }

    const overlaps = ships.some((entry) =>
      entry.coordinates.some((position) =>
        coordinates.some(
          (coordinate) =>
            position[0] === coordinate[0] && position[1] === coordinate[1],
        ),
      ),
    );

    if (overlaps) {
      throw new Error('Ship positions overlap');
    }

    ships.push({ ship, coordinates });
  };

  const receiveAttack = (coordinate) => {
    if (!isValidCoordinate(coordinate)) {
      throw new Error('Invalid attack coordinate');
    }

    const alreadyAttacked = attackedCoordinates.some(
      (position) =>
        position[0] === coordinate[0] && position[1] === coordinate[1],
    );

    if (alreadyAttacked) return false;

    attackedCoordinates.push([...coordinate]);

    const target = ships.find((entry) =>
      entry.coordinates.some(
        (position) =>
          position[0] === coordinate[0] && position[1] === coordinate[1],
      ),
    );

    if (target) {
      target.ship.hit();
    } else {
      missedAttacks.push([...coordinate]);
    }

    return true;
  };

  const areAllShipsSunk = () => {
    return ships.every((entry) => entry.ship.isSunk());
  };

  return {
    ships,
    missedAttacks,
    attackedCoordinates,
    placeShip,
    receiveAttack,
    areAllShipsSunk,
  };
};

export { Gameboard };
