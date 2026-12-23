// @api minutes(values) — сумма длительностей занятий в минутах.
exports.minutes = values => {
  if (!values.every(x => Number.isSafeInteger(x) && x >= 0))
    throw new RangeError('Нужны целые неотрицательные минуты');
  return values.reduce((a, b) => a + b, 0);
};

// @api withBreaks(values, pause) — сумма минут занятий и пауз только между соседними занятиями.
exports.withBreaks = (values, pause) => {
  exports.minutes([pause]);
  return exports.minutes(values) + Math.max(0, values.length - 1) * pause;
};
