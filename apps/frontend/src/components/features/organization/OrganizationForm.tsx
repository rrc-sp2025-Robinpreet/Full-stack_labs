import { useAuth } from "@clerk/react";
import { useFormInput } from "../../../hooks/useFormInput";
import { useFormSubmit } from "../../../hooks/useFormSubmit";
import type { Role } from "../../../types/role";
import {
    addOrganizationEmployee,
    validateOrganizationEmployee
} from "../../../services/organizationService";

interface OrganizationFormProps {
    roles: Role[];
    onEmployeeAdded: () => Promise<void>;
}

export function OrganizationForm({
    roles,
    onEmployeeAdded
}: OrganizationFormProps) {
    const { getToken } = useAuth();
    const firstName = useFormInput();
    const lastName = useFormInput();
    const role = useFormInput();

    const submitOrganizationEmployee = async (): Promise<boolean> => {
        const errors = validateOrganizationEmployee(
            firstName.value,
            role.value,
            roles
        );

        const isFirstNameValid = firstName.validate(
            () => errors.filter(message =>
                message.startsWith("First name")
            )
        );

        const isRoleValid = role.validate(
            () => errors.filter(message =>
                !message.startsWith("First name")
            )
        );

        if (!isFirstNameValid || !isRoleValid) {
            return false;
        }

        const token = await getToken();
        if (!token) throw new Error("Please sign in first.");
        await addOrganizationEmployee(
            firstName.value,
            lastName.value,
            role.value, token);

        firstName.reset();
        lastName.reset();
        role.reset();

        return true;
    };

    const { handleSubmit, error, isSubmitting } = useFormSubmit(
        submitOrganizationEmployee,
        onEmployeeAdded
    );

    return (
        <form onSubmit={handleSubmit}>
            <h2>Add Organization Employee</h2>

            <div>
                <label htmlFor="org-first-name">First Name</label>
                <input
                    id="org-first-name"
                    type="text"
                    value={firstName.value}
                    onChange={event =>
                        firstName.setValue(event.target.value)
                    }
                />
                {firstName.messages.map((message, index) => (
                    <p key={index}>{message}</p>
                ))}
            </div>

            <div>
                <label htmlFor="org-last-name">Last Name</label>
                <input
                    id="org-last-name"
                    type="text"
                    value={lastName.value}
                    onChange={event =>
                        lastName.setValue(event.target.value)
                    }
                />
            </div>

            <div>
                <label htmlFor="org-role">Role</label>
                <input
                    id="org-role"
                    type="text"
                    value={role.value}
                    onChange={event =>
                        role.setValue(event.target.value)
                    }
                />
                {role.messages.map((message, index) => (
                    <p key={index}>{message}</p>
                ))}
            </div>

            {error && <p role="alert">{error}</p>}

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Adding..." : "Add Employee"}
            </button>
        </form>
    );
}
