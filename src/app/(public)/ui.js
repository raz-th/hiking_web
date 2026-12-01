export function Arrow() {
    return (
        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M4 10L10 4M5 4h5v5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

// screenshot inside a phone frame (missing image = empty dark screen)
export function Phone({ src, className = '' }) {
    return (
        <div className={`phone ${className}`}>
            <div className="phone-notch" />
            <div className="phone-screen" style={{ backgroundImage: `url(${src})` }} />
        </div>
    );
}

// photo with a soft fallback color if the file is missing
export function Photo({ src, className = '', children, reveal = false, delay = 0 }) {
    return (
        <div
            className={`photo ${className}`}
            data-reveal={reveal ? '' : undefined}
            style={{ '--d': `${delay * 90}ms` }}
        >
            {/* separate layer so it can zoom on hover without moving the text */}
            <div
                className="photo-img"
                style={{ backgroundImage: `url(${src}), linear-gradient(160deg, #c3d1ad, #6f8a5e)` }}
            />
            {children}
        </div>
    );
}
