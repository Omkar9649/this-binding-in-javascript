# `this` Binding: Arrow vs Regular Function

Express project showing how loyalty points awarding breaks when **`this` is used inside an arrow function**, and works with a **regular function expression**.

Arrow functions inherit lexical `this` (surrounding scope). On a service object that means `this.pointsPerRupee` is wrong/`undefined`, so a business-critical feature fails. A regular function binds `this` to `loyaltyService` when called as a method.

| Style | `this` when called as `loyaltyService.awardPoints()` | Result |
|--------|------------------------------------------------------|--------|
| **Arrow** `() => {}` | Surrounding scope (`undefined` in ESM) | Awarding breaks |
| **Regular** `function () {}` | `loyaltyService` | Points calculate correctly |

## API

Award loyalty points from an order `amount`:

- `pointsPerRupee` — `2`
- `bonusThreshold` — `1000` (bonus if amount ≥ this)
- `bonusMultiplier` — `1.5`

```bash
npm install
npm start
```

Server: `http://localhost:3002`

### `POST /api/loyalty/award`

Body (`examples/award-body.json`):

```json
{
  "amount": 1500
}
```

Expected: base `1500 * 2 = 3000`, bonus → **4500** points.

## Where the lesson is

`src/services/loyaltyService.js` — only one method name `awardPoints`:

1. **Commented** arrow version — uses `this` incorrectly (lexical scope)
2. **Active** regular function — uses `this` correctly for business rules

```js
// Broken — this is NOT loyaltyService
// awardPoints: (amount) => { ... this.pointsPerRupee ... }

// Working — this IS loyaltyService
awardPoints: function (amount) { ... this.pointsPerRupee ... }
```

Controller only calls:

```js
const result = loyaltyService.awardPoints(amount);
```

## Structure

```
src/
  app.js
  server.js
  routes/
  controllers/loyaltyController.js
  services/loyaltyService.js
  middleware/
  utils/
examples/
  award-body.json
```
