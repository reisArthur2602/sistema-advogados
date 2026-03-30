import { Metadata } from 'next';
import { SignInForm } from './features/sign-in-form/sign-in-form';

export const metadata: Metadata = {
    title: 'Acesse sua conta',
};

const SignInPage = () => {
    return (
        <main className="flex-1 flex items-center justify-center">
            <div className="max-w-md grid gap-6 text-cente ">
                <div className="text-center">
                    <h1>LegisFlow</h1>
                    <p>Comprehensive Legal Management Solutions</p>
                </div>

                <SignInForm />
            </div>
        </main>
    );
};

export default SignInPage;
