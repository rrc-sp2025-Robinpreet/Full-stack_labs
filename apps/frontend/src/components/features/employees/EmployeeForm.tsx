import { useAuth } from "@clerk/react";
import { useState } from "react";
import type { FormEvent } from "react";
import type { Department } from "../../../types/department";
import { useFormInput } from "../../../hooks/useFormInput";
import {
    addEmployee,
    validateEmployee
} from "../../../services/employeeService";

type EmployeeFormProps = {
    departments: Department[];
    onEmployeeAdded: () => Promise<void>;
};

export function EmployeeForm({
    departments,
    onEmployeeAdded
}: EmployeeFormProps) {
    const { getToken } = useAuth();
    const firstName = useFormInput();
    const lastName = useFormInput();
    const department = useFormInput();

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (isSubmitting) return;

        const errors = validateEmployee(
            firstName.value,
            department.value,
            departments
        );

        const firstNameValid = firstName.validate(
            () => errors.filter(error =>
                error.includes("First name")
            )
        );

        const departmentValid = department.validate(
            () => errors.filter(error =>
                error.includes("department")
            )
        );

        if (!firstNameValid || !departmentValid) {
            return;
        }

        setIsSubmitting(true);

        try {
            const token = await getToken();
            if (!token) throw new Error("Please sign in first.");
            await addEmployee(
                firstName.value,
                lastName.value,
                department.value, token);

            firstName.reset();
            lastName.reset();
            department.reset();

            await onEmployeeAdded();
        } catch (error) {
            department.validate(() => [
                error instanceof Error
                    ? error.message
                    : "Unable to add employee."
            ]);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section>
            <h2>Add Employee</h2>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="firstName">First Name:</label>
                    <input
                        id="firstName"
                        value={firstName.value}
                        onChange={e => firstName.setValue(e.target.value)}
                    />
                    {firstName.messages.map((message, index) => (
                        <p key={index}>{message}</p>
                    ))}
                </div>

                <div>
                    <label htmlFor="lastName">Last Name:</label>
                    <input
                        id="lastName"
                        value={lastName.value}
                        onChange={e => lastName.setValue(e.target.value)}
                    />
                </div>

                <div>
                    <label htmlFor="department">Department:</label>
                    <select
                        id="department"
                        value={department.value}
                        onChange={e => department.setValue(e.target.value)}
                    >
                        <option value="">Select Department</option>

                        {departments.map(d => (
                            <option key={d.name} value={d.name}>
                                {d.name}
                            </option>
                        ))}
                    </select>

                    {department.messages.map((message, index) => (
                        <p key={index}>{message}</p>
                    ))}
                </div>

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? "Adding..." : "Add Employee"}
                </button>
            </form>
        </section>
    );
}
