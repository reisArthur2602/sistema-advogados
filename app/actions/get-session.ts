'use server';

import { prisma } from '@/lib/prisma';
import { cookies } from 'next/headers';
import { cache } from 'react';
import { SESSION_COOKIE } from '../constants';

export const getSession = cache(async () => {
    const { get: getCookie } = await cookies();

    const userId = getCookie(SESSION_COOKIE)?.value;

    if (!userId) return { session: null };

    const existingUser = await prisma.usuario.findUnique({
        where: { id: userId },
    });

    if (!existingUser) return { session: null };

    return { session: existingUser };
});
