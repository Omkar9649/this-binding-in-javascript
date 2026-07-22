import { Router } from "express";
import * as loyaltyController from "../controllers/loyaltyController.js";

const router = Router();

router.post("/award", loyaltyController.awardPoints);
router.post("/award-broken", loyaltyController.awardPointsBroken);
router.post("/compare", loyaltyController.compare);

export default router;
