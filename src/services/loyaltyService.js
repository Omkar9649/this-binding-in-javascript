/**
 * Loyalty points service.
 *
 * Business impact: awarding points depends on this.pointsPerRupee, this.bonusThreshold,
 * and this.bonusMultiplier. If those reads fail, customers get wrong or no points.
 *
 * Arrow functions do not get their own `this` — they use lexical (surrounding) scope.
 * As an object method that means this is undefined in an ES module, so awarding breaks.
 * Use a regular function expression when the method must rely on this.
 */
export const loyaltyService = {
  storeName: "ANL Loyalty",
  pointsPerRupee: 2,
  bonusThreshold: 1000,
  bonusMultiplier: 1.5,
  ordersAwarded: 0,

  /**
   * BROKEN — do not use this pattern when the method needs object state via this.
   * Arrow function: this comes from surrounding scope (undefined in ESM), not loyaltyService.
   * this.pointsPerRupee / this.bonusThreshold fail → loyalty awarding breaks.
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
  //     storeName: this.storeName,
  //     pointsPerRupee: this.pointsPerRupee,
  //     amount: rupees,
  //     points,
  //     ordersAwarded: this.ordersAwarded,
  //   };
  // },

  /**
   * WORKING — regular function expression.
   * Called as loyaltyService.awardPoints(...), so this === loyaltyService.
   * Points rates and bonus rules resolve correctly.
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
      storeName: this.storeName,
      pointsPerRupee: this.pointsPerRupee,
      bonusThreshold: this.bonusThreshold,
      bonusMultiplier: this.bonusMultiplier,
      amount: rupees,
      bonusApplied,
      points: Math.round(points),
      ordersAwarded: this.ordersAwarded,
    };
  },
};
