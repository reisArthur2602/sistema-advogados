'use client';

import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { User02FreeIcons } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';

export const AddMember = () => {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <HugeiconsIcon icon={User02FreeIcons} size={5} />
                    Adicionar novo membro
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Adicionar Novo Membro</DialogTitle>
                </DialogHeader>
            </DialogContent>
        </Dialog>
    );
};
