# @plylang/numbers

JavaScript Number (Num) utilities: parsing, formatting, predicates, constants, rounding, math, and 32-bit bitwise operations.

### Words

#### `.fromString ( Str -- ( Maybe Num ) ) ::`

Parses a trimmed finite decimal or scientific-notation number string into a Num.
Returns Nothing for empty or whitespace-only strings, NaN, Infinity, or invalid formats.

```ply
"-3.14" fromString  ' => -3.14 Just
"" fromString       ' => Nothing
```

#### `.fromStringAs ( Num Str -- ( Maybe Num ) ) ::`

Parses an integer string in the given radix (2..36) into a safe integer Num.
Argument order: radix (lower) then string (upper). Returns Nothing for invalid radix, digits, or overflow.

```ply
16 "ff" fromStringAs   ' => 255 Just
2 "1010" fromStringAs  ' => 10 Just
```

#### `.toStringAs ( Num Num -- Str ) ::`

Formats a Num in the given radix (2..36; clamped to 2..36, non-finite defaults to 10).
Argument order: radix (lower) then number (upper).

```ply
16 255 toStringAs  ' => "ff"
2 10 toStringAs    ' => "1010"
```

#### `.toFixed ( Num Num -- Str ) ::`

Formats the lower number in fixed-point notation with the upper fraction digit count
(clamped to 0..100; non-finite defaults to 0).

```ply
3.14159 2 toFixed  ' => "3.14"
3.1 4 toFixed      ' => "3.1000"
```

#### `.toPrecision ( Num Num -- Str ) ::`

Formats the lower number to the upper number of significant digits (clamped to 1..100).

```ply
123.456 4 toPrecision  ' => "123.5"
123.456 2 toPrecision  ' => "1.2e+2"
```

#### `.toExponential ( Num Num -- Str ) ::`

Formats the lower number in exponential notation with the upper fraction digit count (clamped to 0..100).

```ply
1234 2 toExponential   ' => "1.23e+3"
0.005 1 toExponential  ' => "5.0e-3"
```

#### `.isNaN ( Num -- Bool ) ::`

True when the number is NaN.

```ply
nan isNaN  ' => true
0 isNaN    ' => false
```

#### `.isFinite ( Num -- Bool ) ::`

True when the number is neither NaN nor positive/negative Infinity.

```ply
42.5 isFinite      ' => true
infinity isFinite  ' => false
```

#### `.isInteger ( Num -- Bool ) ::`

True when the number is a finite integer value.

```ply
42 isInteger    ' => true
42.5 isInteger  ' => false
```

#### `.isSafeInteger ( Num -- Bool ) ::`

True when the number is an IEEE-754 safe integer (within +/- (2^53 - 1)).

```ply
42 isSafeInteger                ' => true
9007199254740992 isSafeInteger  ' => false
```

#### `.even ( Num -- Bool ) ::`

True when the number is an even integer (false for fractional or non-finite values).

```ply
4 even  ' => true
3 even  ' => false
```

#### `.odd ( Num -- Bool ) ::`

True when the number is an odd integer (false for fractional or non-finite values).

```ply
3 odd  ' => true
4 odd  ' => false
```

#### `.nan ( -- Num ) ::`

IEEE 754 Not-a-Number value.

```ply
nan isNaN  ' => true
```

#### `.infinity ( -- Num ) ::`

IEEE 754 positive infinity.

```ply
infinity isFinite  ' => false
```

#### `.maxSafeInteger ( -- Num ) ::`

Largest safe integer representable in IEEE-754 double precision (2^53 - 1).

```ply
maxSafeInteger isSafeInteger  ' => true
```

#### `.minSafeInteger ( -- Num ) ::`

Smallest safe integer representable in IEEE-754 double precision (-(2^53 - 1)).

```ply
minSafeInteger isSafeInteger  ' => true
```

#### `.maxValue ( -- Num ) ::`

Largest finite positive Num value (Number.MAX_VALUE).

```ply
maxValue isFinite  ' => true
```

#### `.minValue ( -- Num ) ::`

Smallest positive non-zero Num value (Number.MIN_VALUE).

```ply
minValue 0 notEqual  ' => true
```

#### `.epsilon ( -- Num ) ::`

Difference between 1 and the smallest Num greater than 1 (Number.EPSILON).

```ply
epsilon isFinite  ' => true
```

#### `.pi ( -- Num ) ::`

The ratio of a circle's circumference to its diameter (Math.PI).

```ply
pi 4 toFixed  ' => "3.1416"
```

#### `.e ( -- Num ) ::`

Euler's number, the base of natural logarithms (Math.E).

```ply
e 4 toFixed  ' => "2.7183"
```

#### `.ln2 ( -- Num ) ::`

Natural logarithm of 2 (Math.LN2).

```ply
ln2 4 toFixed  ' => "0.6931"
```

#### `.ln10 ( -- Num ) ::`

Natural logarithm of 10 (Math.LN10).

```ply
ln10 4 toFixed  ' => "2.3026"
```

#### `.sqrt2 ( -- Num ) ::`

Square root of 2 (Math.SQRT2).

```ply
sqrt2 4 toFixed  ' => "1.4142"
```

#### `.floor ( Num -- Num ) ::`

Largest integer less than or equal to the number.

```ply
3.7 floor   ' => 3
-3.2 floor  ' => -4
```

#### `.ceil ( Num -- Num ) ::`

Smallest integer greater than or equal to the number.

```ply
3.2 ceil   ' => 4
-3.7 ceil  ' => -3
```

#### `.round ( Num -- Num ) ::`

Nearest integer value (ties toward +Infinity, matching Math.round).

```ply
3.5 round  ' => 4
3.4 round  ' => 3
```

#### `.trunc ( Num -- Num ) ::`

Integer part obtained by discarding the fractional digits (toward zero).

```ply
3.9 trunc   ' => 3
-3.9 trunc  ' => -3
```

#### `.gcd ( Num Num -- Num ) ::`

Non-negative greatest common divisor of two integer Nums (returns NaN if either is non-integer).

```ply
54 24 gcd   ' => 6
-54 24 gcd  ' => 6
```

#### `.lcm ( Num Num -- Num ) ::`

Non-negative least common multiple of two integer Nums (0 if either is 0; NaN if non-integer).

```ply
4 6 lcm  ' => 12
0 5 lcm  ' => 0
```

#### `.pow ( Num Num -- Num ) ::`

Raises the lower Num to the upper Num power.

```ply
2 10 pow   ' => 1024
9 0.5 pow  ' => 3
```

#### `.sqrt ( Num -- Num ) ::`

Square root of a number (returns NaN for negative inputs).

```ply
9 sqrt  ' => 3
```

#### `.cbrt ( Num -- Num ) ::`

Cube root of a number (Math.cbrt).

```ply
27 cbrt  ' => 3
-8 cbrt  ' => -2
```

#### `.hypot ( Num Num -- Num ) ::`

Euclidean hypotenuse sqrt(a^2 + b^2) without intermediate overflow (Math.hypot).

```ply
3 4 hypot  ' => 5
```

#### `.exp ( Num -- Num ) ::`

Exponential function e^x.

```ply
0 exp          ' => 1
1 exp e equal  ' => true
```

#### `.expm1 ( Num -- Num ) ::`

Returns e^x - 1 with high precision for small x (Math.expm1).

```ply
0 expm1  ' => 0
```

#### `.log ( Num -- Num ) ::`

Natural logarithm (base e) of a number.

```ply
1 log  ' => 0
e log  ' => 1
```

#### `.log2 ( Num -- Num ) ::`

Base-2 logarithm of a number (Math.log2).

```ply
8 log2  ' => 3
```

#### `.log10 ( Num -- Num ) ::`

Base-10 logarithm of a number (Math.log10).

```ply
1000 log10  ' => 3
```

#### `.log1p ( Num -- Num ) ::`

Natural logarithm of 1 + x with high precision for small x (Math.log1p).

```ply
0 log1p  ' => 0
```

#### `.sin ( Num -- Num ) ::`

Sine of an angle in radians.

```ply
0 sin          ' => 0
pi 2 fdiv sin  ' => 1
```

#### `.cos ( Num -- Num ) ::`

Cosine of an angle in radians.

```ply
0 cos   ' => 1
pi cos  ' => -1
```

#### `.tan ( Num -- Num ) ::`

Tangent of an angle in radians.

```ply
0 tan                    ' => 0
pi 4 fdiv tan 4 toFixed  ' => "1.0000"
```

#### `.asin ( Num -- Num ) ::`

Arcsine in radians in [-pi/2, pi/2] (returns NaN outside [-1, 1]).

```ply
0 asin                  ' => 0
1 asin pi 2 fdiv equal  ' => true
```

#### `.acos ( Num -- Num ) ::`

Arccosine in radians in [0, pi] (returns NaN outside [-1, 1]).

```ply
1 acos            ' => 0
-1 acos pi equal  ' => true
```

#### `.atan ( Num -- Num ) ::`

Arctangent in radians in (-pi/2, pi/2).

```ply
0 atan            ' => 0
1 atan 4 toFixed  ' => "0.7854"
```

#### `.atan2 ( Num Num -- Num ) ::`

Two-argument arctangent in radians in [-pi, pi].
Argument order: y (lower) then x (upper), matching Math.atan2(y, x).

```ply
0 1 atan2            ' => 0
1 1 atan2 4 toFixed  ' => "0.7854"
```

#### `.sinh ( Num -- Num ) ::`

Hyperbolic sine (Math.sinh).

```ply
0 sinh  ' => 0
```

#### `.cosh ( Num -- Num ) ::`

Hyperbolic cosine (Math.cosh).

```ply
0 cosh  ' => 1
```

#### `.tanh ( Num -- Num ) ::`

Hyperbolic tangent (Math.tanh).

```ply
0 tanh  ' => 0
```

#### `.asinh ( Num -- Num ) ::`

Inverse hyperbolic sine (Math.asinh).

```ply
0 asinh  ' => 0
```

#### `.acosh ( Num -- Num ) ::`

Inverse hyperbolic cosine (Math.acosh).

```ply
1 acosh  ' => 0
```

#### `.atanh ( Num -- Num ) ::`

Inverse hyperbolic tangent (Math.atanh).

```ply
0 atanh  ' => 0
```

#### `.bitAnd ( Num Num -- Num ) ::`

32-bit bitwise AND (a & b).

```ply
6 5 bitAnd  ' => 4
```

#### `.bitOr ( Num Num -- Num ) ::`

32-bit bitwise OR (a | b).

```ply
6 5 bitOr  ' => 7
```

#### `.bitXor ( Num Num -- Num ) ::`

32-bit bitwise XOR (a ^ b).

```ply
6 5 bitXor  ' => 3
```

#### `.bitNot ( Num -- Num ) ::`

32-bit bitwise NOT (~a).

```ply
5 bitNot  ' => -6
```

#### `.shl ( Num Num -- Num ) ::`

32-bit bitwise left shift (a << b).

```ply
1 4 shl  ' => 16
```

#### `.shr ( Num Num -- Num ) ::`

32-bit arithmetic right shift, preserving sign (a >> b).

```ply
16 2 shr   ' => 4
-16 2 shr  ' => -4
```

#### `.zshr ( Num Num -- Num ) ::`

32-bit zero-fill (unsigned) right shift (a >>> b).

```ply
16 2 zshr  ' => 4
-1 1 zshr  ' => 2147483647
```

#### `.clz32 ( Num -- Num ) ::`

Number of leading zero bits in the 32-bit binary representation (Math.clz32).

```ply
1 clz32  ' => 31
0 clz32  ' => 32
```

#### `.imul ( Num Num -- Num ) ::`

C-like 32-bit signed integer multiplication (Math.imul).

```ply
-4 5 imul  ' => -20
```

