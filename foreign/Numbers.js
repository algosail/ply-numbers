const FINITE_DECIMAL = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/

export function num_from_string(text, just, nothing) {
  const trimmed = text.trim()
  if (!FINITE_DECIMAL.test(trimmed)) return nothing
  const value = Number(trimmed)
  if (!Number.isFinite(value)) return nothing
  return just(value)
}

export function num_is_nan(x) {
  return Number.isNaN(x)
}

export function num_is_finite(x) {
  return Number.isFinite(x)
}

export function num_is_integer(x) {
  return Number.isInteger(x)
}

export function num_is_safe_integer(x) {
  return Number.isSafeInteger(x)
}

export function num_nan() {
  return NaN
}

export function num_infinity() {
  return Infinity
}

export function num_pi() {
  return Math.PI
}

export function num_e() {
  return Math.E
}

export function num_pow(base, exp) {
  return Math.pow(base, exp)
}

export function num_sqrt(x) {
  return Math.sqrt(x)
}

export function num_exp(x) {
  return Math.exp(x)
}

export function num_log(x) {
  return Math.log(x)
}

export function num_sin(x) {
  return Math.sin(x)
}

export function num_cos(x) {
  return Math.cos(x)
}

export function num_tan(x) {
  return Math.tan(x)
}

export function num_atan2(y, x) {
  return Math.atan2(y, x)
}

export function num_to_fixed(n, digits) {
  const d = Number.isFinite(digits) ? Math.min(100, Math.max(0, Math.trunc(digits))) : 0
  return n.toFixed(d)
}
