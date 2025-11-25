export const formatStarCount = (count: number): string => {
  if (count >= 1000) {
    const k = count / 1000;
    return `${k.toFixed(1)}k`;
  }
  return count.toString();
};
