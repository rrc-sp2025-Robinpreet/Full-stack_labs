import { useState } from "react";
import type { FormEvent } from "react";

export function useFormSubmit(
    submitCallback: () => boolean | Promise<boolean>,
    onSuccess?: () => void | Promise<void>
) {
    const [error, setError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (isSubmitting) return;

        setError("");
        setIsSubmitting(true);

        try {
            const success = await submitCallback();

            if (success) {
                await onSuccess?.();
            }
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Unable to submit the form."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        handleSubmit,
        error,
        isSubmitting
    };
}