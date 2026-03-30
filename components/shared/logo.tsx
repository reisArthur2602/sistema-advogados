import IconSVG from '@/public/logo.svg';
import { Hammer } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import Image from 'next/image';

const Icon = () => {
    return (
        <Image
            src={IconSVG}
            alt="Logo sistema gestão de processos"
            height={60}
            width={60}
            priority
        />
    );
};

export const Logo = () => {
    return (
        <>
            <div className="p-1 bg-primary text-primary rounded-sm w-fit cursor-pointer">
                <HugeiconsIcon icon={Hammer} size={30} color="#ffffff" />
            </div>
        </>
    );
};
