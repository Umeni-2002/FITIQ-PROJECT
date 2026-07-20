import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import chatRouter from "./chat.js";
import sessionRouter from "./session.js";
import exerciseImageRouter from "./exercise-image.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(chatRouter);
router.use(sessionRouter);
router.use(exerciseImageRouter);

export default router;
