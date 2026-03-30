import { getSession } from '@/app/actions/get-session';
import { Logo } from '../shared/logo';
import { NavItens } from './nav-itens';
import { ProfileDropdown } from './profile-dropdown';

export const DashboardSidebar = async () => {
    const { session } = await getSession();
    return (
        <aside className="p-6 flex flex-col gap-4">
            <Logo />

            <NavItens />

            <footer className="mt-auto">
                <ProfileDropdown />
            </footer>
        </aside>
    );
};
