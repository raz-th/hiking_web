// the painted trail sign, drawn the way it looks on the trees
const COLORS = {
    red: '#C8232C', rosu: '#C8232C', roșu: '#C8232C',
    blue: '#1D58B8', albastru: '#1D58B8',
    yellow: '#E9B800', galben: '#E9B800',
    green: '#2E7D32', verde: '#2E7D32',
};

const SHAPES = {
    stripe: 'stripe', bar: 'stripe', banda: 'stripe', bandă: 'stripe',
    cross: 'cross', cruce: 'cross',
    triangle: 'triangle', triunghi: 'triangle',
    dot: 'dot', point: 'dot', circle: 'dot', punct: 'dot',
};

export default function Marking({ color, shape, size = 26 }) {
    const fill = COLORS[(color || '').toLowerCase()];
    const kind = SHAPES[(shape || '').toLowerCase()];
    if (!fill || !kind) return null;
    return (
        <svg className="mark" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
            <rect x="0.5" y="0.5" width="23" height="23" rx="2" fill="#fbfaf6" stroke="#d9d5ca" />
            {kind === 'stripe' && <rect x="2" y="8" width="20" height="8" fill={fill} />}
            {kind === 'cross' && <path d="M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z" fill={fill} />}
            {kind === 'triangle' && <path d="M12 4l8 15H4z" fill={fill} />}
            {kind === 'dot' && <circle cx="12" cy="12" r="6" fill={fill} />}
        </svg>
    );
}
