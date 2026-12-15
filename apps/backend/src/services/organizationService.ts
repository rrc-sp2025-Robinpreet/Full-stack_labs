import { randomUUID } from "node:crypto";
import {
    getRoles,
    createRole,
    assignEmployeeToRole
} from "../repositories/organizationRepo";

export function listRoles() {
    return getRoles();
}

export async function addOrganizationEmployee(
    firstName: string,
    lastName: string,
    roleTitle: string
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
        typeof roleTitle !== "string" ||
        !roleTitle.trim()
    ) {
        throw new Error("Role is required.");
    }

    const title = roleTitle.trim();

    const matchingRoles = (await getRoles()).filter(
        r => r.title.toLowerCase() === title.toLowerCase()
    );

    if (
        matchingRoles.length > 0 &&
        matchingRoles.every(r => r.employee !== undefined)
    ) {
        throw new Error("This role is already occupied.");
    }

    const employee = {
        id: randomUUID(),
        firstName: firstName.trim(),
        lastName: lastName.trim()
    };

    const vacantRole = matchingRoles.find(
        r => !r.employee
    );

    if (vacantRole) {
        return assignEmployeeToRole(
            vacantRole.id,
            employee
        );
    }

    return createRole({
        id: randomUUID(),
        title,
        employee
    });
}
