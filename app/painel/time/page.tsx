import { Headline } from '@/components/shared/headline';
import { AddMember } from './features/add-member';

const TeamPage = () => {
    return (
        <div className="flex-1 max-w-4xl mx-auto w-full">
            <Headline title="Gerencie sua equipe" content={<AddMember />} />
        </div>
    );
};

export default TeamPage;
