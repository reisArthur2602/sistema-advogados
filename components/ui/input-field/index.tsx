import { ComponentProps } from 'react';
import { Field, FieldDescription, FieldError, FieldLabel } from '../field';
import { Input } from './primitive';

interface IInputField extends ComponentProps<'input'> {
    label?: string;
    description?: string;
    errorMessage?: string;
}

export const InputField = ({
    label,
    description,
    errorMessage,
    ...props
}: IInputField) => {
    return (
        <Field>
            {label && <FieldLabel>{label}</FieldLabel>}
            <Input {...props} />
            {description && <FieldDescription>{description}</FieldDescription>}
            {errorMessage && <FieldError>{errorMessage}</FieldError>}
        </Field>
    );
};
