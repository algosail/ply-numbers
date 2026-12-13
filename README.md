# @plylang/numbers

IEEE-754 floating-point (Num) strict string parsing, special-value predicates, constants, and math functions.

### Words

#### `.fromString ( Str -- ( Maybe Num ) ) ::`

Parses a trimmed finite decimal or scientific-notation number string into a Num.
Returns Nothing for empty or whitespace-only strings, NaN, Infinity, or invalid formats.

```ply
"-3.14" fromString  ' => -3.14 Just
"" fromString       ' => Nothing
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

#### `.exp ( Num -- Num ) ::`

Exponential function e^x.

```ply
0 exp          ' => 1
1 exp e equal  ' => true
```

#### `.log ( Num -- Num ) ::`

Natural logarithm (base e) of a number.

```ply
1 log  ' => 0
e log  ' => 1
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

#### `.atan2 ( Num Num -- Num ) ::`

Two-argument arctangent in radians in [-pi, pi].
Argument order: y (lower) then x (upper), matching Math.atan2(y, x).

```ply
0 1 atan2            ' => 0
1 1 atan2 4 toFixed  ' => "0.7854"
```

#### `.toFixed ( Num Num -- Str ) ::`

Formats the lower number in fixed-point notation with the upper fraction digit count
(clamped to 0..100; non-finite defaults to 0).

```ply
3.14159 2 toFixed  ' => "3.14"
3.1 4 toFixed      ' => "3.1000"
```

