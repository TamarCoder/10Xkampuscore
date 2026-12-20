# hw04-grade

A program that takes a score from 0 to 100 and prints the grade, whether the student passed, and a short message.

## How to run

```
node grade.js
```

## Terminal output

```
Your score is: 0, You received: F, Result: not passed, Try again.
Your score is: 50, You received: F, Result: not passed, Try again.
Your score is: 51, You received: E, Result: passed, You passed, but just barely.
Your score is: 91, You received: A, Result: passed, Excellent!
Your score is: 100, You received: A, Result: passed, Excellent!
```

## Tests

| Score | Expected grade | What the program printed |
|-------|----------------|--------------------------|
| 0 | F, not passed | Your score is: 0, You received: F, Result: not passed, Try again. |
| 50 | F, not passed | Your score is: 50, You received: F, Result: not passed, Try again. |
| 51 | E, passed | Your score is: 51, You received: E, Result: passed, You passed, but just barely. |
| 91 | A, passed | Your score is: 91, You received: A, Result: passed, Excellent! |
| 100 | A, passed | Your score is: 100, You received: A, Result: passed, Excellent! |