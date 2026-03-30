'use client';

import { Toaster } from '@/components/ui/sonner';
import { PropsWithChildren } from 'react';
import { ReactQueryProvider } from './react-query';

export const Providers = ({ children }: PropsWithChildren) => {
    return (
        <ReactQueryProvider>
            <Toaster expand richColors />
            {children}
        </ReactQueryProvider>
    );
};
