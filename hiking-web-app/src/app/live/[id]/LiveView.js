'use client';

import { useEffect, useRef, useState } from 'react';
import { useParams } from 'next/navigation';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { auth: { persistSession: false } }
);

const STYLE = 'mapbox://styles/raz-th/cmwaqfx60006201sbgwhj9ixn';
const POLL_MS = 20 * 1000;
const STALE_MIN = 10;

// ---------- helpers ----------
function distKm(points) {
    let m = 0;
    for (let i = 1; i < points.length; i++) {
        const [lon1, lat1] = points[i - 1];
        const [lon2, lat2] = points[i];
        const r = Math.PI / 180;
        const a =
            Math.sin(((lat2 - lat1) * r) / 2) ** 2 +
            Math.cos(lat1 * r) * Math.cos(lat2 * r) * Math.sin(((lon2 - lon1) * r) / 2) ** 2;
        m += 2 * 6371000 * Math.asin(Math.sqrt(a));
    }
    return m / 1000;
}

const clock = (ms) => new Date(ms).toLocaleTimeString('ro-RO', { hour: '2-digit', minute: '2-digit' });

function ago(ms, now) {
    const min = Math.max(0, Math.round((now - ms) / 60000));
    if (min < 1) return 'chiar acum';
    if (min < 60) return `acum ${min} min`;
    const h = Math.floor(min / 60);
    return h === 1 ? 'acum o oră' : `acum ${h} ore`;
}

function duration(fromMs, toMs) {
    const min = Math.max(0, Math.round((toMs - fromMs) / 60000));
    const h = Math.floor(min / 60);
    return h ? `${h} h ${String(min % 60).padStart(2, '0')} min` : `${min} min`;
}

export default function LiveView() {
    const { id: rawId } = useParams();
    const id = String(rawId);

    const mapEl = useRef(null);
    const map = useRef(null);
    const marker = useRef(null);
    const fitted = useRef(false);
    const userMoved = useRef(false);

    const [share, setShare] = useState(null);
    const [missing, setMissing] = useState(false);
    const [now, setNow] = useState(Date.now());

    // ---------- data ----------
    useEffect(() => {
        let alive = true;

        const load = async () => {
            const { data, error } = await supabase.rpc('get_live_share', { p_share: id });
            if (!alive) return;
            if (error || !data) {
                setMissing(true);
                return;
            }
            setMissing(false);
            setShare(data);
        };

        load();
        const poll = setInterval(load, POLL_MS);
        const tick = setInterval(() => setNow(Date.now()), 30 * 1000);
        const onVisible = () => document.visibilityState === 'visible' && load();
        document.addEventListener('visibilitychange', onVisible);

        return () => {
            alive = false;
            clearInterval(poll);
            clearInterval(tick);
            document.removeEventListener('visibilitychange', onVisible);
        };
    }, [id]);

    // ---------- map ----------
    useEffect(() => {
        if (map.current || !mapEl.current) return;
        mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

        const m = new mapboxgl.Map({
            container: mapEl.current,
            style: STYLE,
            center: [25.0, 45.9],
            zoom: 6,
            attributionControl: true,
        });
        m.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-right');
        m.on('dragstart', () => { userMoved.current = true; });

        m.on('load', () => {
            m.resize();
            m.addSource('path', { type: 'geojson', data: { type: 'LineString', coordinates: [] } });
            m.addLayer({
                id: 'path-glow',
                type: 'line',
                source: 'path',
                paint: { 'line-color': '#ff7300', 'line-width': 10, 'line-opacity': 0.3 },
                layout: { 'line-cap': 'round', 'line-join': 'round' },
            });
            m.addLayer({
                id: 'path-core',
                type: 'line',
                source: 'path',
                paint: { 'line-color': '#ffffff', 'line-width': 3 },
                layout: { 'line-cap': 'round', 'line-join': 'round' },
            });
        });

        const ro = new ResizeObserver(() => m.resize());
        ro.observe(mapEl.current);

        const el = document.createElement('div');
        el.className = 'live-dot';
        marker.current = new mapboxgl.Marker({ element: el });
        map.current = m;

        return () => {
            ro.disconnect();
            m.remove();
            map.current = null;
        };
    }, []);

    // draw the path and move the dot whenever new points arrive
    useEffect(() => {
        const m = map.current;
        const pts = share?.points ?? [];
        if (!m || !pts.length) return;

        const draw = () => {
            m.getSource('path')?.setData({ type: 'LineString', coordinates: pts.map(([lon, lat]) => [lon, lat]) });
            const [lon, lat] = pts[pts.length - 1];
            marker.current.setLngLat([lon, lat]).addTo(m);

            if (!fitted.current) {
                fitted.current = true;
                const { width, height } = m.getContainer().getBoundingClientRect();
                const bounds = pts.reduce(
                    (b, [x, y]) => b.extend([x, y]),
                    new mapboxgl.LngLatBounds(pts[0].slice(0, 2), pts[0].slice(0, 2))
                );
                const ne = bounds.getNorthEast();
                const sw = bounds.getSouthWest();

                if (pts.length < 2 || (ne.lng === sw.lng && ne.lat === sw.lat)) {
                    m.jumpTo({ center: [lon, lat], zoom: 15 });
                } else {
                    const mobile = width < 700;
                    m.fitBounds(bounds, {
                        padding: {
                            top: Math.round(height * 0.08),
                            bottom: Math.round(height * (mobile ? 0.38 : 0.08)),
                            left: Math.round(mobile ? width * 0.08 : 440),
                            right: Math.round(width * 0.08),
                        },
                        maxZoom: 15,
                        duration: 0,
                    });
                }
            } else if (!userMoved.current) {
                m.easeTo({ center: [lon, lat], duration: 800 });
            }
        };

        if (m.isStyleLoaded() && m.getSource('path')) draw();
        else m.once('load', draw);
    }, [share]);

    const recenter = () => {
        const pts = share?.points ?? [];
        if (!map.current || !pts.length) return;
        userMoved.current = false;
        const [lon, lat] = pts[pts.length - 1];
        map.current.easeTo({ center: [lon, lat], zoom: 15, duration: 800 });
    };

    // ---------- text ----------
    const pts = share?.points ?? [];
    const last = pts[pts.length - 1];
    const lastMs = last ? last[2] : null;
    const startMs = share ? new Date(share.started_at).getTime() : null;
    const endMs = share?.ended_at ? new Date(share.ended_at).getTime() : null;
    const stale = !endMs && lastMs && now - lastMs > STALE_MIN * 60000;
    const name = share?.name || 'Un drumeț';

    let state = 'live';
    if (endMs) state = 'ended';
    else if (!lastMs || stale) state = 'stale';

    const badge = {
        live: 'Live',
        stale: lastMs ? `Fără semnal de ${Math.round((now - lastMs) / 60000)} min` : 'Așteaptă prima locație',
        ended: 'Tură încheiată',
    }[state];

    return (
        <div className="live-root">
            <div ref={mapEl} className="live-map" />

            <aside className="live-panel">
                {missing && !share ? (
                    <div className="live-empty">
                        <p className="live-name">Linkul nu mai e activ</p>
                        <p className="live-muted">Tura s-a încheiat de mult sau linkul e greșit.</p>
                    </div>
                ) : !share ? (
                    <p className="live-muted">Se încarcă…</p>
                ) : (
                    <>
                        <div className="live-top">
                            <span className={`live-badge live-badge-${state}`}>{badge}</span>
                            {last && (
                                <button className="live-link" onClick={recenter}>
                                    Centrează
                                </button>
                            )}
                        </div>

                        <div className="live-who">
                            {share.avatar ? (
                                <img className="live-avatar" src={share.avatar} alt="" />
                            ) : (
                                <span className="live-avatar live-avatar-empty">{name[0]}</span>
                            )}
                            <div>
                                <p className="live-name">{name}</p>
                                {(share.trail || share.title) && <p className="live-muted">{share.trail || share.title}</p>}
                            </div>
                        </div>

                        <dl className="live-rows">
                            <div>
                                <dt>Ultima locație</dt>
                                <dd>{lastMs ? `${clock(lastMs)} · ${ago(lastMs, now)}` : '–'}</dd>
                            </div>
                            <div>
                                <dt>A pornit</dt>
                                <dd>{clock(startMs)}</dd>
                            </div>
                            <div>
                                <dt>{endMs ? 'Durată' : 'Pe traseu de'}</dt>
                                <dd>{duration(startMs, endMs ?? now)}</dd>
                            </div>
                            {pts.length > 1 && (
                                <div>
                                    <dt>Parcurs</dt>
                                    <dd>{distKm(pts).toFixed(1).replace('.', ',')} km</dd>
                                </div>
                            )}
                        </dl>

                        {state === 'stale' && lastMs && (
                            <p className="live-note">
                                Pe munte semnalul se pierde des. Telefonul păstrează traseul și îl trimite când prinde iar
                                rețea; pagina se actualizează singură.
                            </p>
                        )}

                        <div className="live-actions">
                            {last && (
                                <a
                                    className="live-action"
                                    href={`https://www.google.com/maps/search/?api=1&query=${last[1]},${last[0]}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    Deschide în Google Maps ↗
                                </a>
                            )}
                            <a className="live-action" href="tel:0725826668">
                                Salvamont · 0725 826 668
                            </a>
                        </div>
                    </>
                )}
            </aside>
        </div>
    );
}
