import type { Department } from "../types/department";
import type { Employee } from "../types/employee";
import { createEmployee } from "../repositories/employeeRepo";

export function validateEmployee(
    firstName: string,
    departmentName: string,
    departments: Department[]
): string[] {
    const errors: string[] = [];

    if (firstName.trim().length < 3) {
        errors.push(
            "First name must be at least 3 characters."
        );
    }

    const departmentExists = departments.some(
        d => d.name === departmentName);

    if (!departmentExists) {
        errors.push("Please select a valid department.");
    }

    return errors;
}

export async function addEmployee(
    firstName: string,
    lastName: string,
    departmentName: string, token: string
): Promise<Employee> {
    return createEmployee(
        firstName,
        lastName,
        departmentName, token);
}

