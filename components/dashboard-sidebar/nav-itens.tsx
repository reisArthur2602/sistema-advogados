import {
    BriefcaseIcon,
    CalendarIcon,
    SettingsIcon,
    UserGroup02Icon,
} from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Link from 'next/link';

export const NavItens = () => {
    return (
        <nav className="flex flex-col gap-2">
            <Link
                href="/"
                className="flex items-center gap-2 p-2 rounded-sm font-semibold text-muted-foreground/50 hover:bg-primary/5 hover:text-primary transition-all text-sm"
            >
                <HugeiconsIcon icon={UserGroup02Icon} className="w-5 h-5" />
                Equipe
            </Link>

            <Link
                href="/processos"
                className="flex items-center gap-2 p-2 rounded-sm font-medium hover:bg-primary/5 hover:text-primary transition-all text-sm text-muted-foreground/50 "
            >
                <HugeiconsIcon icon={BriefcaseIcon} className="w-5 h-5" />
                Processos
            </Link>

            <Link
                href="/agenda"
                className="flex items-center gap-2 p-2 rounded-sm font-medium hover:bg-primary/5 hover:text-primary transition-all text-sm text-muted-foreground/50 "
            >
                <HugeiconsIcon icon={CalendarIcon} className="w-5 h-5" />
                Agenda
            </Link>

            <Link
                href="/configuracoes"
                className="flex items-center gap-2 p-2 rounded-sm font-medium text-muted-foreground/50 hover:bg-primary/5 hover:text-primary transition-all text-sm"
            >
                <HugeiconsIcon icon={SettingsIcon} className="w-5 h-5" />
                Configurações
            </Link>
        </nav>
    );
};
