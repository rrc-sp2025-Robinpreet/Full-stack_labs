import type { Request, Response } from "express";
import {
    listRoles,
    addOrganizationEmployee
} from "../services/organizationService";

export async function getRoles(
    _req: Request,
    res: Response
) {
    res.json(await listRoles());
}

export async function createOrganizationEmployee(
    req: Request,
    res: Response
) {
    try {
        const {
            firstName,
            lastName = "",
            roleTitle
        } = req.body ?? {};

        const role = await addOrganizationEmployee(
            firstName,
            lastName,
            roleTitle
        );

        res.status(201).json(role);
    } catch (error) {
        res.status(400).json({
            message: error instanceof Error
                ? error.message
                : "Invalid organization data."
        });
    }
}
