export const meta = () => ([
    { title: 'Resumind | Auth ' },
    { name: 'description', content: 'log in to your account' },
])


import React, { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import { usePuterStore } from '~/lib/puter'

const auth = () => {
    const { isLoading, auth } = usePuterStore();
    const location = useLocation();
    const navigate = useNavigate();
    const urlParams = new URLSearchParams(location.search);
    const next = urlParams.get('next') || '/';

    useEffect(() => {
        if (auth.isAuthenticated && !isLoading) {
            setTimeout(() => navigate(next), 0);
        }
    }, [auth.isAuthenticated, isLoading, next, navigate]);

    return (
        <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center">
            <div className="gradient-border shadow-lg">
                <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
                    <div className="flex flex-col items-center gap-2 text-center">
                        <h1>Welcome</h1>
                        <h2>Log In to continue your Job journey</h2>
                    </div>
                    <div>
                        {isLoading ? (
                            <button className='auth-button animate-pulse'>
                                <p>Signing you In...</p>
                            </button>
                    ):(
                        <>
                        {auth.isAuthenticated?(
                            <button className='auth-button' onClick={auth.signOut}>
                               <p> Log Out</p>
                            </button>
                        ):(
                             <button className='auth-button' onClick={auth.signIn}>
                               <p> Log In</p>
                            </button>
                        )}
                        </>
                    )}
                    </div>
                </section>
            </div>
        </main>
    )
}

export default auth
