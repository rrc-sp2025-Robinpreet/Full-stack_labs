import type { Request, Response } from "express";
import {
    listDepartments,
    addEmployee
} from "../services/employeeService";

export async function getDepartments(
    _req: Request,
    res: Response
) {
    res.json(await listDepartments());
}

export async function createEmployee(
    req: Request,
    res: Response
) {
    try {
        const {
            firstName,
            lastName = "",
            departmentName
        } = req.body ?? {};

        const employee = await addEmployee(
            firstName,
            lastName,
            departmentName
        );

        res.status(201).json(employee);
    } catch (error) {
        res.status(400).json({
            message: error instanceof Error
                ? error.message
                : "Invalid employee data."
        });
    }
}
