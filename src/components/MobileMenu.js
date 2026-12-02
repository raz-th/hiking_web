'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Drawer } from 'vaul';
import { Arrow } from '@/app/(public)/ui';

const LINKS = [
    ['/trasee', 'Trasee'],
    ['/zone', 'Zone'],
    ['/ghiduri', 'Ghiduri'],
    ['/#preturi', 'Prețuri'],
    ['/siguranta', 'Siguranță'],
];

// phone-only menu: slides in from the right, swipe right to close (vaul)
export default function MobileMenu({ store, name }) {
    const [open, setOpen] = useState(false);
    const path = usePathname();

    return (
        <Drawer.Root direction="right" open={open} onOpenChange={setOpen}>
            <Drawer.Trigger className="nav-burger" aria-label="Deschide meniul">
                <span /><span />
            </Drawer.Trigger>

            <Drawer.Portal>
                <Drawer.Overlay className="mm-overlay" />
                <Drawer.Content className="mm-content" style={{ '--initial-transform': 'calc(100% + 8px)' }}>
                    <div className="mm-head">
                        <Drawer.Title className="mm-title">
                            <span className="nav-mark" aria-hidden="true">▲</span>{name}
                        </Drawer.Title>
                        <Drawer.Close className="mm-close" aria-label="Închide meniul">×</Drawer.Close>
                    </div>
                    <Drawer.Description className="mm-sr">Navigare pe site</Drawer.Description>

                    <nav className="mm-links">
                        {LINKS.map(([href, label], i) => (
                            <Drawer.Close asChild key={href}>
                                <Link
                                    href={href}
                                    className={path === href ? 'is-here' : undefined}
                                    style={{ '--i': i }}
                                >
                                    {label}
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </Drawer.Close>
                        ))}
                    </nav>

                    <div className="mm-foot">
                        <a href={store} className="btn-dark">
                            Descarcă aplicația <span className="btn-dot"><Arrow /></span>
                        </a>
                        <p>
                            Urgență pe munte: <a href="tel:112">112</a> sau{' '}
                            <a href="tel:0725826668">0SALVAMONT</a>
                        </p>
                    </div>
                </Drawer.Content>
            </Drawer.Portal>
        </Drawer.Root>
    );
}