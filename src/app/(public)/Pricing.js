'use client';

import { useState } from 'react';
import { PRICES } from './site';

const FREE = ['Toate traseele și căutarea', 'Înregistrare GPS nelimitată', 'Vremea de azi pe traseu', 'Raportări și notificări', 'Locație live pentru cei de acasă', 'Prieteni, postări, mesaje', '2 trasee descărcate offline'];
const PLUS = ['Tot ce e în Gratuit', 'Hărți offline nelimitate, pe zone întregi', 'Timpul estimat după ritmul tău', 'Apusul de pe vârf: când pleci, cum va fi', 'Vremea pe ore, 3 zile, pe vârf', 'Hartă satelit și relief 3D', 'Statistici pe an și export GPX'];

function Check() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="8" fill="currentColor" opacity="0.18" />
            <path d="M4.8 8.2l2 2 4.4-4.4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

export default function Pricing() {
    const [yearly, setYearly] = useState(false);
    const { currency } = PRICES;

    return (
        <>
            <div className="toggle" role="tablist" data-reveal>
                <button className={!yearly ? 'on' : ''} onClick={() => setYearly(false)}>Lunar</button>
                <button className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>Anual · −55%</button>
            </div>

            <div className="plans">
                <div className="plan" data-reveal>
                    <p className="plan-name">Gratuit</p>
                    <p className="plan-price">0 {currency}<span> pentru totdeauna</span></p>
                    <p className="plan-desc">Tot ce îți trebuie ca să alegi tura și să ajungi înapoi în siguranță.</p>
                    <ul>{FREE.map((f) => <li key={f}><Check />{f}</li>)}</ul>
                </div>

                <div className="plan plan-dark" data-reveal style={{ '--d': '120ms' }}>
                    <div className="plan-aurora" aria-hidden="true" />
                    <p className="plan-name">Hike+ <span className="plan-tag">Pentru cei care urcă des</span></p>
                    <p className="plan-price">
                        {yearly ? PRICES.yearly : PRICES.monthly} {currency}
                        <span>{yearly ? ` / an · ${PRICES.yearlyPerMonth} ${currency} pe lună` : ' / lună'}</span>
                    </p>
                    <p className="plan-desc">Pentru ture lungi, zone fără semnal și planuri făcute cu ora.</p>
                    <ul>{PLUS.map((f) => <li key={f}><Check />{f}</li>)}</ul>
                    <p className="plan-foot">{PRICES.trialDays} zile gratuit, apoi te poți opri oricând din magazin.</p>
                </div>
            </div>
        </>
    );
}
