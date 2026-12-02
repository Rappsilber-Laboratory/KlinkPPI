import { useMemo } from 'react'
import { COLORS, DATABASES, LABELS } from '../collection/analysis'

function Key({ color, shape = 'line', children }) {
    return <span><i aria-hidden="true" className={shape} style={{ backgroundColor: color }} />{children}</span>
}

export default function CollectionNetworkLegend({ graph, colors }) {
    const sources = useMemo(() => new Set(graph.edges
        .filter(edge => !edge.expanded && edge.databases?.length === 1)
        .map(edge => edge.databases[0])), [graph.edges])
    if (!graph.nodes.length) return null
    return <aside className="network-legend" aria-label="Network legend">
        <div><strong>Proteins</strong>
            <Key shape="dot" color="#ff775f">Coral · Input protein</Key>
            {graph.nodes.some(n => !n.input && !n.unresolved) && <span>Other circle colors · First neighbors, colored by community</span>}
            {graph.nodes.some(n => n.unresolved) && <Key shape="dot" color="#d9ff43">Yellow · Unresolved or skipped input</Key>}
        </div>
        {!!graph.edges.length && <div><strong>Connections</strong>
            {colors && graph.edges.some(e => !e.expanded && e.databases?.length > 1) && <Key color="#d9ff43">Yellow · Reported by two or more databases</Key>}
            {!colors && <Key color="#8aa097">Gray · Database colors turned off</Key>}
            {colors && graph.edges.some(e => e.expanded) && <Key color="#8aa097">Gray · First-neighbor connection</Key>}
            {graph.edges.some(e => e.queried) && <Key shape="thick" color="#64748b">Thicker line · Requested protein pair</Key>}
        </div>}
        {colors && sources.size > 0 && <div><strong>Single-database lines</strong>
            {DATABASES.filter(db => sources.has(db)).map(db => <Key key={db} color={COLORS[db]}>{LABELS[db] || db}</Key>)}
        </div>}
    </aside>
}
