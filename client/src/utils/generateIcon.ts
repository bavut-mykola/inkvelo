const avatarColors = [
  "#6366F1",
  "#8B5CF6",
  "#A855F7",
  "#9333EA",
  "#DB2777",
  "#E11D48",
  "#DC2626",
  "#EA580C",
  "#D97706",
  "#A16207",
  "#65A30D",
  "#16A34A",
  "#059669",
  "#0D9488",
  "#0891B2",
  "#0284C7",
  "#2563EB",
  "#4F46E5",
  "#475569",
  "#78716C",
];

export function generateIcon(email: string) {
  let sum = 0;
  for (const char of email) {
    sum += char.charCodeAt(0);
  }

  const firstLetter = email ? email[0].toUpperCase() : "?";

  const colorIndex = sum % avatarColors.length;
  const color = avatarColors[colorIndex];

  return {
    color: color,
    letter: firstLetter,
  };
}
