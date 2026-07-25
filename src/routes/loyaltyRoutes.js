import { Router } from "express";
import * as loyaltyController from "../controllers/loyaltyController.js";

const router = Router();

router.post("/award", loyaltyController.awardPoints);

export default router;
