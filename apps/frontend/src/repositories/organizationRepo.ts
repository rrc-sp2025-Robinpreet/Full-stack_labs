import type { Role } from "../types/role";

const API_URL = "http://localhost:3001/api";

export async function getRoles(): Promise<Role[]> {
    const response = await fetch(`${API_URL}/roles`);

    if (!response.ok) {
        throw new Error("Unable to retrieve roles.");
    }

    return response.json();
}

export async function createOrganizationEmployee(
    firstName: string,
    lastName: string,
    roleTitle: string, token: string): Promise<Role> {
    const response = await fetch(`${API_URL}/roles`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json", Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            firstName,
            lastName,
            roleTitle
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.message || "Unable to add organization employee."
        );
    }

    return data;
}
