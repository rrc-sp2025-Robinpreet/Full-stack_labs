import { AuthenticatedForm } from "../AuthenticatedForm";
import { useEffect, useState } from "react";
import { getRoles } from "../../../repositories/organizationRepo";
import type { Role } from "../../../types/role";
import { OrganizationForm } from "./OrganizationForm";
import styles from "../Features.module.css";

export function Organization() {
    const [roles, setRoles] = useState<Role[]>([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    const refreshRoles = async () => {
        try {
            setError("");
            setRoles(await getRoles());
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to load roles."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        void refreshRoles();
    }, []);

    return (
        <section>
            <h1>Leadership and Management</h1>

            {loading && <p>Loading roles...</p>}
            {error && <p role="alert">{error}</p>}

            <AuthenticatedForm><OrganizationForm
                roles={roles}
                onEmployeeAdded={refreshRoles}
            /></AuthenticatedForm>

            <table className={styles.table}>
                <tbody>
                    {roles.map(role => (
                        <tr key={role.id}>
                            <td className={styles.roleName}>
                                {role.title}
                            </td>
                            <td>
                                {role.employee
                                    ? `${role.employee.firstName} ${role.employee.lastName ?? ""}`
                                    : "Vacant"}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </section>
    );
}
