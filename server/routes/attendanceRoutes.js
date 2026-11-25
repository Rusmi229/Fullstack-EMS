import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { clockInOut, getaAttendance } from "../controllers/attendanceController.js";

const attendanceRouter = Router();

attendanceRouter.post('/',protect, clockInOut)
attendanceRouter.get('/',protect, getaAttendance)

export default attendanceRouter;