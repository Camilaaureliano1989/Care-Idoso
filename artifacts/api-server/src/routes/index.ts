import { Router, type IRouter } from "express";
import healthRouter from "./health";
import idososRouter from "./idosos";

const router: IRouter = Router();

router.use(healthRouter);
router.use(idososRouter);

export default router;
