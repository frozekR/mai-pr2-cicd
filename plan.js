// @api minutes(values) — сумма длительностей занятий в минутах.
exports.minutes = values => {
  if (!values.every(x => Number.isSafeInteger(x) && x >= 0))
    throw new RangeError('Нужны целые неотрицательные минуты');
  return values.reduce((a, b) => a + b, 0);
};
