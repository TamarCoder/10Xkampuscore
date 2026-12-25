# hw05-delivery

A program that calculates the delivery fee for an order and prints it in one sentence.

## Rules

- Delivery is free for members.
- Delivery is free for orders of 50 GEL and more.
- Otherwise the fee is 3 GEL + 0.5 GEL per km.

## How to run

```
node delivery.js
```

## Terminal output

```
Your order is 42 GEL, the distance is 6 km: delivery costs 6 GEL.
```

## Tests

| Case | orderTotal | distanceKm | isMember | What the program printed |
|------|------------|------------|----------|--------------------------|
| Member | 20 | 4 | true | Your order is 20 GEL, the distance is 4 km: delivery is free. |
| Big order | 80 | 10 | false | Your order is 80 GEL, the distance is 10 km: delivery is free. |
| Small order, far away | 15 | 20 | false | Your order is 15 GEL, the distance is 20 km: delivery costs 13 GEL. |

## Error I met

**ReferenceError**: `mesage is not defined`

- What happened: the variable name in `console.log` was misspelled on purpose, `mesage` instead of `message`, to see the error. No variable with that name exists, so the program stopped.
- How it was fixed: the name was corrected to `message`, and the program printed the right sentence again.
