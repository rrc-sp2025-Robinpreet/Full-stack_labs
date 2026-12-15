import { prisma } from "../prisma";
import type { Role } from "../types/role";
import type { Employee } from "../types/employee";

export async function getRoles() {
    const roles = await prisma.role.findMany({
        include: { employee: true }
    });

    return roles.map(role => ({
        ...role,
        employee: role.employee ?? undefined
    }));
}

export async function getRoleById(id: string) {
    return prisma.role.findUnique({
        where: { id },
        include: { employee: true }
    });
}

export async function createRole(role: Role) {
    return prisma.role.create({
        data: {
            id: role.id,
            title: role.title,
            employee: role.employee ? {
                create: {
                    id: role.employee.id,
                    firstName: role.employee.firstName,
                    lastName: role.employee.lastName
                }
            } : undefined
        },
        include: { employee: true }
    });
}

export async function assignEmployeeToRole(
    roleId: string,
    employee: Employee
) {
    return prisma.role.update({
        where: {
            id: roleId,
            employeeId: null
        },
        data: {
            employee: {
                create: {
                    id: employee.id,
                    firstName: employee.firstName,
                    lastName: employee.lastName
                }
            }
        },
        include: { employee: true }
    });
}

export async function deleteRole(roleId: string) {
    const result = await prisma.role.deleteMany({
        where: { id: roleId }
    });

    return result.count > 0;
}
