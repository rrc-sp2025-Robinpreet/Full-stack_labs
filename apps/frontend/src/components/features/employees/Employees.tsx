import { AuthenticatedForm } from "../AuthenticatedForm";
import { useEffect, useState } from "react";
import { getDepartments } from "../../../repositories/employeeRepo";
import type { Department } from "../../../types/department";
import { EmployeeForm } from "./EmployeeForm";
import styles from "./Employees.module.css";

export function Employees() {
    const [departments, setDepartments] = useState<Department[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const refreshEmployees = async () => {
        try {
            setError("");
            setDepartments(await getDepartments());
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load employees."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void refreshEmployees();
    }, []);

    return (
        <main>
            <section>
                <h1>Employees by Department</h1>

                {loading && <p>Loading employees...</p>}
                {error && <p role="alert">{error}</p>}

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

            <AuthenticatedForm><EmployeeForm
                departments={departments}
                onEmployeeAdded={refreshEmployees}
            /></AuthenticatedForm>
        </main>
    );
}
