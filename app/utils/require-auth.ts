'use server';

import { redirect } from 'next/navigation';
import { getSession } from '../actions/get-session';

export const requireAuth = async () => {
    const { session } = await getSession();
    if (!session) redirect('/');
};
