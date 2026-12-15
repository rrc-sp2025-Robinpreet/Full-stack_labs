import type { Role } from "../types/role";
import {
    createOrganizationEmployee
} from "../repositories/organizationRepo";

export function validateOrganizationEmployee(
    firstName: string,
    roleTitle: string,
    roles: Role[]
): string[] {
    const errors: string[] = [];

    if (firstName.trim().length < 3) {
        errors.push(
            "First name must be at least 3 characters."
        );
    }

    if (!roleTitle.trim()) {
        errors.push("Role is required.");
    } else {
        const matchingRoles = roles.filter(
            r => r.title.toLowerCase() ===
                roleTitle.trim().toLowerCase()
        );

        if (
            matchingRoles.length > 0 &&
            matchingRoles.every(r => r.employee !== undefined)
        ) {
            errors.push("This role is already occupied.");
        }
    }

    return errors;
}

export async function addOrganizationEmployee(
    firstName: string,
    lastName: string,
    roleTitle: string, token: string): Promise<Role> {
    return createOrganizationEmployee(
        firstName,
        lastName,
        roleTitle, token);
}
