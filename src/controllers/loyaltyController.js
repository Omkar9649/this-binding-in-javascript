import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/appError.js";
import { loyaltyService } from "../services/loyaltyService.js";

/**
 * POST /api/loyalty/award
 * Uses the regular function (this = loyaltyService).
 */
export const awardPoints = catchAsync(async (req, res, next) => {
  const { amount } = req.body || {};

  if (amount == null || Number.isNaN(Number(amount)) || Number(amount) < 0) {
    return next(new AppError("Body must include a non-negative number: amount", 400));
  }

  const result = loyaltyService.awardPoints(amount);

  res.status(200).json({
    status: "success",
    endpoint: "POST /api/loyalty/award",
    using: "regular function",
    result,
  });
});

/**
 * POST /api/loyalty/award-broken
 * Uses the arrow function so the broken this binding is visible.
 */
export const awardPointsBroken = catchAsync(async (req, res, next) => {
  const { amount } = req.body || {};

  if (amount == null || Number.isNaN(Number(amount)) || Number(amount) < 0) {
    return next(new AppError("Body must include a non-negative number: amount", 400));
  }

  const result = loyaltyService.awardPointsBrokenArrow(amount);

  res.status(200).json({
    status: "fail",
    endpoint: "POST /api/loyalty/award-broken",
    using: "arrow function",
    result,
    explanation:
      "Arrow functions inherit lexical this. As an object method they never receive loyaltyService as this — use a regular function expression when the method must use this.",
  });
});

/**
 * POST /api/loyalty/compare
 * Runs both styles with the same amount.
 */
export const compare = catchAsync(async (req, res, next) => {
  const { amount } = req.body || {};

  if (amount == null || Number.isNaN(Number(amount)) || Number(amount) < 0) {
    return next(new AppError("Body must include a non-negative number: amount", 400));
  }

  const broken = loyaltyService.awardPointsBrokenArrow(amount);
  const fixed = loyaltyService.awardPoints(amount);

  res.status(200).json({
    status: "success",
    endpoint: "POST /api/loyalty/compare",
    amount: Number(amount),
    arrowFunction: broken,
    regularFunction: fixed,
    summary: {
      problem:
        "Arrow method used this.pointsPerRupee / this.storeName from surrounding scope — loyalty points awarding broke",
      fix: "Changed arrow function to a regular function expression so this refers to loyaltyService again",
    },
  });
});
