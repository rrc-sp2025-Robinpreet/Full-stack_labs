import { Router } from "express";
import {
    getRoles,
    createOrganizationEmployee
} from "../controllers/organizationController";

const router = Router();

router.get("/roles", getRoles);
router.post("/roles", createOrganizationEmployee);

export default router;