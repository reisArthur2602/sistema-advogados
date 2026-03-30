import { ReactNode } from 'react';

interface IHeadline {
    title: string;
    content?: ReactNode;
}

export const Headline = ({ title, content }: IHeadline) => {
    return (
        <div className="flex items-center justify-between">
            <h1>{title}</h1>
            {content}
        </div>
    );
};
