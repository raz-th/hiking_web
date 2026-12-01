import { Suspense } from 'react';
import LiveView from './LiveView';

export default function LivePage() {
    return (
        <Suspense fallback={<div className="live-root" />}>
            <LiveView />
        </Suspense>
    );
}
