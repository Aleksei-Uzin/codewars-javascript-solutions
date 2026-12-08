/**
 * Cost of my ride
 * https://www.codewars.com/kata/586430a5b3a675296a000395/train/javascript
 *
 */

const insurance = (age, size, numofdays) => {
  if (numofdays < 1) return 0

  const car = { economy: 0, medium: 10 }
  const carCharge = car[size] ?? 15
  const ageCharge = age < 25 ? 10 : 0
  const dailyCharge = 50

  return (dailyCharge + carCharge + ageCharge) * numofdays
}
