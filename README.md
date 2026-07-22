# `this` Binding: Arrow vs Regular Function

Express project showing how a crucial loyalty feature breaks when **`this` is used inside an arrow function method** instead of a **regular function expression**.

Arrow functions do not get their own `this` — they inherit the surrounding (lexical) scope. On the service object that meant `this.pointsPerRupee` was wrong/`undefined`, so points awarding failed. A regular function expression restores `this` to `loyaltyService`.

| Style | `this` when called as `loyaltyService.method()` | Result |
|--------|--------------------------------------------------|--------|
| **Arrow** `() => {}` | Surrounding scope (`undefined` in ESM) | Points / store config missing → feature breaks |
| **Regular** `function () {}` | `loyaltyService` | Points calculate correctly |

## What the API does

Award loyalty points from an order `amount`:

- `pointsPerRupee` — e.g. `2`
- `bonusThreshold` — e.g. `1000` (bonus if amount ≥ this)
- `bonusMultiplier` — e.g. `1.5`

Stack: Express.

## Run

```bash
npm install
npm start
```

Server: `http://localhost:3002`

## Try it in Postman

Body for all three (same as `examples/award-body.json`):

```json
{
  "amount": 1500
}
```

Headers: `Content-Type` = `application/json`

---

### 1. Broken — arrow function

`POST http://localhost:3002/api/loyalty/award-broken`

`this` is wrong (`undefined` / missing `pointsPerRupee`), so awarding fails.

---

### 2. Fixed — regular function

`POST http://localhost:3002/api/loyalty/award`

Expected for `amount: 1500`:

- base points: `1500 * 2 = 3000`
- bonus applies (≥ 1000) → `3000 * 1.5 = 4500`
- `storeName`: `"ANL Loyalty"`

---

### 3. Compare both

`POST http://localhost:3002/api/loyalty/compare`

Same amount through arrow vs regular — side-by-side JSON.

## Where it is in code

Open `src/services/loyaltyService.js`:

1. **Commented** arrow `awardPoints` — the broken version (uncomment to reproduce)
2. **Active** regular `awardPoints` — the fix
3. **`awardPointsBrokenArrow`** — available so `/award-broken` and `/compare` show the failure

```js
// Arrow — this is NOT loyaltyService
// awardPoints: (amount) => { ... this.pointsPerRupee ... }

// Regular — this IS loyaltyService when called as a method
awardPoints: function (amount) { ... this.pointsPerRupee ... }
```

## Structure

```
src/
  app.js
  server.js
  routes/                 # /api/loyalty/...
  controllers/
  services/loyaltyService.js   # arrow vs regular this binding
  middleware/
  utils/
examples/
  award-body.json
```
