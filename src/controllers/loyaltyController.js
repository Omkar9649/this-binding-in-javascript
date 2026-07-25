import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/appError.js";
import { loyaltyService } from "../services/loyaltyService.js";

/**
 * POST /api/loyalty/award
 * Awards loyalty points for an order amount.
 * Logic (and the this / arrow vs regular lesson) lives in loyaltyService.awardPoints.
 */
export const awardPoints = catchAsync(async (req, res, next) => {
  const { amount } = req.body || {};

  if (amount == null || Number.isNaN(Number(amount)) || Number(amount) < 0) {
    return next(new AppError("Body must include a non-negative number: amount", 400));
  }

  const result = loyaltyService.awardPoints(amount);

  res.status(200).json({
    status: "success",
    result,
  });
});
