import { DashboardSidebar } from '@/components/dashboard-sidebar/dashboard-sidedar';
import { PropsWithChildren } from 'react';

const DashboardLayout = async ({ children }: PropsWithChildren) => {
    // await requireAuth();

    return (
        <div className="flex-1 grid grid-cols-[256px_1fr]">
            <DashboardSidebar />
            <main className="p-8 flex-col flex">{children}</main>
        </div>
    );
};

export default DashboardLayout;
