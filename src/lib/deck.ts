// Deals the numbers 0 to size-1 like a shuffled deck of cards: nothing repeats until
// all have been dealt. What's left is saved, so it carries on after a refresh.
export const deck = (name: string, size: number) => {
  const key = `deck-${name}`;
  let left: number[] = [];
  let last = -1;

  // Storage can be blocked, or hold something old. Either way, start a new deck.
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (saved?.size === size) ({ left, last } = saved);
  } catch {}

  return () => {
    if (!left.length) {
      left = Array.from({ length: size }, (_, i) => [Math.random(), i])
        .sort(([a], [b]) => a - b)
        .map(([, i]) => i);
      // The next one is taken from the end; don't let it repeat the one just shown.
      if (size > 1 && left[size - 1] === last) left.reverse();
    }
    last = left.pop()!;
    try {
      localStorage.setItem(key, JSON.stringify({ size, left, last }));
    } catch {}
    return last;
  };
};
