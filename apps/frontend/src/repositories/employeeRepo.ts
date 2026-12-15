import type { Department } from "../types/department";
import type { Employee } from "../types/employee";

const API_URL = "http://localhost:3001/api";

export async function getDepartments(): Promise<Department[]> {
    const response = await fetch(`${API_URL}/departments`);

    if (!response.ok) {
        throw new Error("Unable to retrieve departments.");
    }

    return response.json();
}

export async function createEmployee(
    firstName: string,
    lastName: string,
    departmentName: string, token: string): Promise<Employee> {
    const response = await fetch(`${API_URL}/employees`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json", Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
            firstName,
            lastName,
            departmentName
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Unable to create employee.");
    }

    return data;
}
