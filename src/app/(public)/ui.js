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
export function Photo({ src, className = '', children }) {
    return (
        <div
            className={`photo ${className}`}
            style={{ backgroundImage: `url(${src}), linear-gradient(160deg, #c3d1ad, #6f8a5e)` }}
        >
            {children}
        </div>
    );
}
