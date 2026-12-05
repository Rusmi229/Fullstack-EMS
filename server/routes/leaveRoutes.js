import { Router } from "express";
import { protect, protectAdmin } from "../middleware/auth.js";
import { createLeave, geteLeaves, updateLeaveStatus } from "../controllers/leaveController.js";

const leaveRouter = Router();

leaveRouter.post("/",protect,createLeave)
leaveRouter.get("/",protect,geteLeaves)
leaveRouter.patch("/:id",protect,protectAdmin,updateLeaveStatus)

export  default leaveRouter;