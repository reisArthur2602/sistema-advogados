'use server';

import { prisma } from '@/lib/prisma';
import { compare } from 'bcrypt';
import { cookies } from 'next/headers';
import { SESSION_COOKIE } from '../constants';

type SignInInput = {
    usuario: string;
    senha: string;
};

export const signIn = async ({ senha, usuario }: SignInInput) => {
    const existingUser = await prisma.usuario.findUnique({
        where: { usuario },
    });

    if (!existingUser) {
        throw new Error('Nome do usuário e/ou senha incorretos');
    }

    const isMatchPassword = await compare(senha, existingUser.senha);

    if (!isMatchPassword) {
        throw new Error('Nome do usuário e/ou senha incorretos');
    }

    const { set: setCookie } = await cookies();

    setCookie(SESSION_COOKIE, existingUser.id, {
        httpOnly: true,
        secure: true,
        path: '/',
        sameSite: 'lax',
    });

    return { success: true };
};
