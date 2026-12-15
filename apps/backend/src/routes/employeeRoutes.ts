import { Router } from "express";
import {
    getDepartments,
    createEmployee
} from "../controllers/employeeController";

const router = Router();

router.get("/departments", getDepartments);
router.post("/employees", createEmployee);

export default router;