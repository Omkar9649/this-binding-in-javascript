import { Router } from "express";
import loyaltyRoutes from "./loyaltyRoutes.js";

const router = Router();

router.use("/loyalty", loyaltyRoutes);

export default router;
