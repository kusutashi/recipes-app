const DIFFICULTY = {
  Easy: 'Легко',
  Medium: 'Середньо',
  Hard: 'Складно',
}

export function difficultyLabel(value) {
  return DIFFICULTY[value] ?? value
}
