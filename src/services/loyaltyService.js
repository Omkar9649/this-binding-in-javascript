/**
 * Loyalty points service.
 *
 * Using `this` inside an arrow function method broke awarding points:
 * arrow functions do not get their own `this` — they inherit the surrounding
 * (lexical) scope. In an ES module that is `undefined`, so points math failed.
 * A regular function expression binds `this` to loyaltyService when called as a method.
 */
export const loyaltyService = {
  storeName: "ANL Loyalty",
  pointsPerRupee: 2,
  bonusThreshold: 1000,
  bonusMultiplier: 1.5,
  ordersAwarded: 0,

  /**
   * BROKEN — arrow function as object method
   * `this` is the surrounding module scope (undefined in ESM), NOT loyaltyService.
   * So `this.pointsPerRupee` / `this.storeName` are undefined → awarding fails.
   *
   * Uncomment this and comment out the regular function below to reproduce the bug.
   */
  // awardPoints: (amount) => {
  //   const rupees = Number(amount);
  //   let points = rupees * this.pointsPerRupee;
  //
  //   if (rupees >= this.bonusThreshold) {
  //     points = points * this.bonusMultiplier;
  //   }
  //
  //   this.ordersAwarded += 1;
  //
  //   return {
  //     ok: false,
  //     style: "arrow",
  //     storeName: this.storeName,
  //     pointsPerRupee: this.pointsPerRupee,
  //     amount: rupees,
  //     points,
  //     ordersAwarded: this.ordersAwarded,
  //     bug: "Arrow function took lexical this (module scope), not loyaltyService",
  //   };
  // },

  /**
   * FIXED — regular function expression
   * Called as loyaltyService.awardPoints(...), so `this` === loyaltyService.
   * Loyalty points awarding works correctly.
   */
  awardPoints: function (amount) {
    const rupees = Number(amount);
    let points = rupees * this.pointsPerRupee;
    let bonusApplied = false;

    if (rupees >= this.bonusThreshold) {
      points = points * this.bonusMultiplier;
      bonusApplied = true;
    }

    this.ordersAwarded += 1;

    return {
      ok: true,
      style: "regular",
      storeName: this.storeName,
      pointsPerRupee: this.pointsPerRupee,
      bonusThreshold: this.bonusThreshold,
      bonusMultiplier: this.bonusMultiplier,
      amount: rupees,
      bonusApplied,
      points: Math.round(points),
      ordersAwarded: this.ordersAwarded,
      note: "Regular function: this is loyaltyService when called as a method",
    };
  },

  /**
   * Same broken arrow pattern, kept runnable for comparison.
   * Shows what happens when this is wrong inside an arrow function.
   */
  awardPointsBrokenArrow: (amount) => {
    try {
      const rupees = Number(amount);
      // these reads fail / are undefined because this !== loyaltyService
      let points = rupees * this.pointsPerRupee;

      if (rupees >= this.bonusThreshold) {
        points = points * this.bonusMultiplier;
      }

      this.ordersAwarded += 1;

      return {
        ok: false,
        style: "arrow",
        storeName: this.storeName,
        pointsPerRupee: this.pointsPerRupee,
        amount: rupees,
        points,
        thisIs: this === undefined ? "undefined (module lexical this)" : typeof this,
        bug: "Arrow function does not bind this to loyaltyService",
      };
    } catch (err) {
      return {
        ok: false,
        style: "arrow",
        thisIs: typeof this === "undefined" ? "undefined (module lexical this)" : typeof this,
        error: err.message,
        bug: "Arrow function took surrounding scope this — loyalty awarding crashed / returned NaN",
      };
    }
  },
};
