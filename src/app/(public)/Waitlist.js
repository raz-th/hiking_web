'use client';

import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { auth: { persistSession: false } }
);

export default function Waitlist() {
    const [email, setEmail] = useState('');
    const [state, setState] = useState('idle'); // idle | sending | done | error

    const submit = async (e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) return setState('error');
        setState('sending');
        const { error } = await supabase.from('waitlist').insert({ email: email.trim().toLowerCase() });
        // a duplicate email still counts as "you're on the list"
        setState(!error || error.code === '23505' ? 'done' : 'error');
    };

    if (state === 'done') return <p className="wait-done">Gata, îți scriem când apare aplicația.</p>;

    return (
        <form className="wait" onSubmit={submit}>
            <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (state === 'error') setState('idle'); }}
                placeholder="adresa ta de email"
                aria-label="Email"
                required
            />
            <button type="submit" disabled={state === 'sending'}>
                {state === 'sending' ? 'Se trimite…' : 'Anunță-mă'}
            </button>
            {state === 'error' && <p className="wait-err">Verifică adresa și încearcă din nou.</p>}
        </form>
    );
}
