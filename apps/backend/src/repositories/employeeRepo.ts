import { prisma } from "../prisma";

export async function getDepartments() {
    return prisma.department.findMany({
        include: { employees: true },
        orderBy: { id: "asc" }
    });
}

export async function getEmployeesByDepartment(departmentName: string) {
    return prisma.employee.findMany({
        where: {
            department: { name: departmentName }
        }
    });
}

export async function createEmployee(
    firstName: string,
    lastName: string,
    departmentName: string
) {
    return prisma.employee.create({
        data: {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            department: {
                connect: { name: departmentName }
            }
        }
    });
}
