import { AuthenticatedForm } from "../AuthenticatedForm";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getDepartments } from "../../../repositories/employeeRepo";
import { EmployeeForm } from "./EmployeeForm";
import styles from "./Employees.module.css";

export function Employees() {
    const queryClient = useQueryClient();

    const {
        data: departments = [],
        isPending,
        error
    } = useQuery({
        queryKey: ["departments"],
        queryFn: getDepartments,
        staleTime: 60000
    });

    const refreshEmployees = async () => {
        await queryClient.invalidateQueries({
            queryKey: ["departments"]
        });
    };

    return (
        <main>
            <section>
                <h1>Employees by Department</h1>

                {isPending && <p>Loading employees...</p>}
                {error && <p role="alert">{error.message}</p>}

                {departments.map(department => (
                    <section key={department.name}>
                        <h2>{department.name}</h2>

                        <ul className={styles.employees}>
                            {department.employees.map((employee, index) => (
                                <li key={index}>
                                    {employee.firstName} {employee.lastName}
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </section>

            <AuthenticatedForm>
                <EmployeeForm
                    departments={departments}
                    onEmployeeAdded={refreshEmployees}
                />
            </AuthenticatedForm>
        </main>
    );
}
