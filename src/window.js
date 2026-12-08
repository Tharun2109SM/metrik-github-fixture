// Count readings inside a closed window. Input is an array of finite numbers.
export function countInWindow(readings, lower, upper) {
  if (lower > upper) throw new RangeError("lower exceeds upper");
  return readings.filter(value => lower <= value && value <= upper).length;
}
