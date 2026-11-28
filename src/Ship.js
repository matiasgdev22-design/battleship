const Ship = (length) => {
  if (!Number.isInteger(length) || length < 1) {
    throw new Error('Ship length must be a positive integer');
  }

  let hits = 0;

  const hit = () => {
    if (hits < length) {
      hits++;
    }
  };

  const isSunk = () => hits >= length;

  return {
    length,

    get hits() {
      return hits;
    },

    hit,
    isSunk,
  };
};

export { Ship };
