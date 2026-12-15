import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import departmentData from "./data/departments";
import { roleData } from "./data/roles";

const prisma = new PrismaClient();

async function main() {
    await prisma.$transaction(async (tx) => {
        if (
            await tx.department.count() ||
            await tx.employee.count() ||
            await tx.role.count()
        ) {
            console.log("Database already contains data. Skipping seed.");
            return;
        }

        for (const department of departmentData) {
            await tx.department.create({
                data: {
                    name: department.name,
                    employees: {
                        create: department.employees.map(employee => ({
                            firstName: employee.firstName,
                            lastName: employee.lastName
                        }))
                    }
                }
            });
        }

        for (const role of roleData) {
            await tx.role.create({
                data: {
                    id: role.id,
                    title: role.title,
                    employee: role.employee
                        ? {
                            create: {
                                id: role.employee.id,
                                firstName: role.employee.firstName,
                                lastName: role.employee.lastName
                            }
                        }
                        : undefined
                }
            });
        }

        console.log("Database seeded successfully!");
    });

    console.log("Departments:", await prisma.department.count());
    console.log("Employees:", await prisma.employee.count());
    console.log("Roles:", await prisma.role.count());
}

main()
    .catch(error => {
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });