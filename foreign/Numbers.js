const FINITE_DECIMAL = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/
const DIGITS = "0123456789abcdefghijklmnopqrstuvwxyz"

export function num_from_string(text, just, nothing) {
  const trimmed = text.trim()
  if (!FINITE_DECIMAL.test(trimmed)) return nothing
  const value = Number(trimmed)
  if (!Number.isFinite(value)) return nothing
  return just(value)
}

export function num_from_string_as(radix, text, just, nothing) {
  if (!Number.isInteger(radix) || radix < 2 || radix > 36) return nothing
  const trimmed = text.trim()
  if (trimmed.length === 0) return nothing
  let i = 0
  let sign = 1
  if (trimmed[0] === "+" || trimmed[0] === "-") {
    if (trimmed[0] === "-") sign = -1
    i = 1
  }
  if (i >= trimmed.length) return nothing
  let acc = 0
  for (; i < trimmed.length; i++) {
    const ch = trimmed[i].toLowerCase()
    const digit = DIGITS.indexOf(ch)
    if (digit < 0 || digit >= radix) return nothing
    acc = acc * radix + digit
    if (!Number.isSafeInteger(acc)) return nothing
  }
  const value = sign === -1 && acc !== 0 ? -acc : acc
  if (!Number.isSafeInteger(value)) return nothing
  return just(value)
}

export function num_to_string_as(radix, n) {
  const r = Number.isFinite(radix) ? Math.min(36, Math.max(2, Math.trunc(radix))) : 10
  return n.toString(r)
}

export function num_to_fixed(n, digits) {
  const d = Number.isFinite(digits) ? Math.min(100, Math.max(0, Math.trunc(digits))) : 0
  return n.toFixed(d)
}

export function num_to_precision(n, digits) {
  const d = Number.isFinite(digits) ? Math.min(100, Math.max(1, Math.trunc(digits))) : 1
  return n.toPrecision(d)
}

export function num_to_exponential(n, digits) {
  const d = Number.isFinite(digits) ? Math.min(100, Math.max(0, Math.trunc(digits))) : 0
  return n.toExponential(d)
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

export function num_max_safe_integer() {
  return Number.MAX_SAFE_INTEGER
}

export function num_min_safe_integer() {
  return Number.MIN_SAFE_INTEGER
}

export function num_max_value() {
  return Number.MAX_VALUE
}

export function num_min_value() {
  return Number.MIN_VALUE
}

export function num_epsilon() {
  return Number.EPSILON
}

export function num_pi() {
  return Math.PI
}

export function num_e() {
  return Math.E
}

export function num_ln2() {
  return Math.LN2
}

export function num_ln10() {
  return Math.LN10
}

export function num_sqrt2() {
  return Math.SQRT2
}

export function num_pow(base, exp) {
  return Math.pow(base, exp)
}

export function num_sqrt(x) {
  return Math.sqrt(x)
}

export function num_cbrt(x) {
  return Math.cbrt(x)
}

export function num_hypot(a, b) {
  return Math.hypot(a, b)
}

export function num_exp(x) {
  return Math.exp(x)
}

export function num_expm1(x) {
  return Math.expm1(x)
}

export function num_log(x) {
  return Math.log(x)
}

export function num_log2(x) {
  return Math.log2(x)
}

export function num_log10(x) {
  return Math.log10(x)
}

export function num_log1p(x) {
  return Math.log1p(x)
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

export function num_asin(x) {
  return Math.asin(x)
}

export function num_acos(x) {
  return Math.acos(x)
}

export function num_atan(x) {
  return Math.atan(x)
}

export function num_atan2(y, x) {
  return Math.atan2(y, x)
}

export function num_sinh(x) {
  return Math.sinh(x)
}

export function num_cosh(x) {
  return Math.cosh(x)
}

export function num_tanh(x) {
  return Math.tanh(x)
}

export function num_asinh(x) {
  return Math.asinh(x)
}

export function num_acosh(x) {
  return Math.acosh(x)
}

export function num_atanh(x) {
  return Math.atanh(x)
}

export function num_bit_and(a, b) {
  return a & b
}

export function num_bit_or(a, b) {
  return a | b
}

export function num_bit_xor(a, b) {
  return a ^ b
}

export function num_bit_not(a) {
  return ~a
}

export function num_shl(a, b) {
  return a << b
}

export function num_shr(a, b) {
  return a >> b
}

export function num_zshr(a, b) {
  return a >>> b
}

export function num_clz32(a) {
  return Math.clz32(a)
}

export function num_imul(a, b) {
  return Math.imul(a, b)
}
