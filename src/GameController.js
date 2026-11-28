import { Player } from './Player.js';

const GameController = () => {
  const player = Player();
  const computer = Player('computer');

  const isGameOver = () => {
    const playerLost =
      player.gameboard.ships.length > 0 && player.gameboard.areAllShipsSunk();

    const computerLost =
      computer.gameboard.ships.length > 0 &&
      computer.gameboard.areAllShipsSunk();

    return playerLost || computerLost;
  };

  const getWinner = () => {
    if (!isGameOver()) return null;

    if (computer.gameboard.areAllShipsSunk()) {
      return 'human';
    }

    if (player.gameboard.areAllShipsSunk()) {
      return 'computer';
    }

    return null;
  };

  const computerAttack = () => {
    const attacked = player.gameboard.attackedCoordinates;
    const availableCoordinates = [];

    for (let row = 0; row < 10; row++) {
      for (let column = 0; column < 10; column++) {
        const alreadyAttacked = attacked.some(
          (position) => position[0] === row && position[1] === column,
        );

        if (!alreadyAttacked) {
          availableCoordinates.push([row, column]);
        }
      }
    }

    if (availableCoordinates.length === 0) return;

    const randomIndex = Math.floor(Math.random() * availableCoordinates.length);

    player.gameboard.receiveAttack(availableCoordinates[randomIndex]);
  };

  const playTurn = (coordinate) => {
    if (isGameOver()) return false;

    const successfulAttack = computer.gameboard.receiveAttack(coordinate);

    if (!successfulAttack) return false;

    if (!isGameOver()) {
      computerAttack();
    }

    return true;
  };

  return {
    player,
    computer,
    playTurn,
    computerAttack,
    isGameOver,
    getWinner,
  };
};

export { GameController };
