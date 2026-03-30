'use client';

import { signIn } from '@/app/actions/sign-in';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

const signInSchema = z.object({ usuario: z.string(), senha: z.string() });
type SignInFormData = z.infer<typeof signInSchema>;

export const useSignInForm = () => {
    const methods = useForm({
        resolver: zodResolver(signInSchema),
        defaultValues: { senha: '', usuario: '' },
    });

    const { mutateAsync: handleSignIn } = useMutation({
        mutationFn: signIn,
        onError: (error) => toast.error(error.message),
    });

    const onSubmit = methods.handleSubmit(async (data: SignInFormData) =>
        handleSignIn(data)
    );

    return { methods, onSubmit };
};
