import type {ArchitectureEdge, ArchitectureNode} from '../data/projects';

interface ArchitectureDiagramProps {
  caption: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

const layerLabel: Record<ArchitectureNode['layer'], string> = {
  client: 'Client',
  api: 'Service / API',
  data: 'Database',
  service: 'External / Platform',
};

export function ArchitectureDiagram({caption, nodes, edges}: ArchitectureDiagramProps) {
  return (
    <figure className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {nodes.map((node, index) => (
          <div key={node.id} className="relative flex flex-col">
            <div className="flex h-full flex-col justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
              <div className="font-mono text-[11px] text-[var(--muted)]">
                0{index + 1} · {layerLabel[node.layer]}
              </div>
              <div className="mt-3">
                <div className="font-display text-sm font-semibold text-[var(--ink)]">
                  {node.label}
                </div>
                <div className="mt-1 font-mono text-xs text-[var(--muted)]">
                  {node.sublabel}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 border-t border-[var(--border)] pt-5">
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[var(--muted)]">
          {edges.map((edge, idx) => {
            const fromNode = nodes.find((n) => n.id === edge.from);
            const toNode = nodes.find((n) => n.id === edge.to);
            if (!fromNode || !toNode) return null;
            return (
              <div key={`${edge.from}-${edge.to}-${idx}`} className="inline-flex items-center gap-2 font-mono">
                <span className="text-[var(--ink)]">{fromNode.label}</span>
                <span aria-hidden="true" className="text-[var(--accent)]">
                  -&gt;
                </span>
                <span className="text-[var(--ink)]">{toNode.label}</span>
                {edge.label && (
                  <span className="text-[var(--muted)]">({edge.label})</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-[var(--muted)]">
        {caption}
      </figcaption>
    </figure>
  );
}
