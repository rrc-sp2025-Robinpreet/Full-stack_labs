import {
    createEmployee,
    getDepartments,
    getEmployeesByDepartment
} from "../repositories/employeeRepo";

export function listDepartments() {
    return getDepartments();
}

export function listEmployees(departmentName: string) {
    return getEmployeesByDepartment(departmentName);
}

export async function addEmployee(
    firstName: string,
    lastName: string,
    departmentName: string
) {
    if (
        typeof firstName !== "string" ||
        firstName.trim().length < 3
    ) {
        throw new Error(
            "First name must be at least 3 characters."
        );
    }

    if (typeof lastName !== "string") {
        throw new Error("Last name must be a string.");
    }

    if (
        typeof departmentName !== "string" ||
        !(await getDepartments()).some(d => d.name === departmentName)
    ) {
        throw new Error("Please select a valid department.");
    }

    return createEmployee(
        firstName,
        lastName,
        departmentName
    );
}
