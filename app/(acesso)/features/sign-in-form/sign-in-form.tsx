'use client';
import { Button } from '@/components/ui/button';
import { InputField } from '@/components/ui/input-field';
import { useSignInForm } from './use-sign-in-form';

export const SignInForm = () => {
    const { methods, onSubmit } = useSignInForm();
    return (
        <form className="grid gap-2" onSubmit={onSubmit}>
            <InputField
                label="Nome de usuário"
                placeholder="Nome de usuário"
                {...methods.register('usuario')}
                errorMessage={methods.formState.errors.usuario?.message}
            />
            <InputField
                label="Senha"
                placeholder="******"
                {...methods.register('senha')}
                errorMessage={methods.formState.errors.senha?.message}
            />
            <Button>Acesse sua conta</Button>
        </form>
    );
};
