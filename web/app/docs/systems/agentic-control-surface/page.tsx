import type { Metadata } from 'next';
import { Breadcrumbs } from '@modern-techstack/theme-mpw';
import { DocCode, DocPagination, DocSectionCard, DocTable } from '../../_components/DocPrimitives';

export const metadata: Metadata = {
  title: 'Agentic Control Surface | Operations & Systems | Docs | Modern Flash',
  description: 'AGENTS.md operational directives, llms.txt discovery, verify-hygiene.py security gates, and .agents/scratch/.',
};

export default function DocsSystemsAgenticPage() {
  return (
    <>
      <div style={{ marginBottom: '1.5rem' }}>
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Docs', href: '/docs' },
            { label: 'Operations & Systems', href: '/docs/systems' },
            { label: 'Agentic Control Surface' },
          ]}
        />
      </div>

      <span className="mpw-section-eyebrow">Docs / Operations &amp; Systems</span>
      <h1 className="mpw-section-title" style={{ marginBottom: '1rem' }}>
        Agentic Control Surface
      </h1>
      <p className="mpw-section-lead" style={{ marginBottom: '2rem' }}>
        Autonomous coding agents operate against explicit repository contracts, machine-readable discovery files, and automated hygiene checks before changes land.
      </p>

      <div style={{ display: 'grid', gap: '1.25rem' }}>
        <DocTable
          title="Control Surface Components"
          headers={['Component', 'Purpose']}
          rows={[
            ['AGENTS.md', 'System contract defining surgical edits (Locate, Inspect, Patch, Verify), strict British English, and zero-scroll invariants.'],
            ['llms.txt & llms-full.txt', 'Machine-parseable repository index and concatenated technical corpus for rapid LLM context loading.'],
            ['scripts/verify-hygiene.py', 'Scans for leaked tokens/keys (GS-AI-DATA-02) and broken internal markdown or image links (GS-AI-CODE-02).'],
            ['.agents/scratch/', 'Gitignored sandbox for temporary spike scripts and test fixtures without polluting the repository tree.'],
          ]}
        />

        <DocCode
          title="Operational Verification Commands"
          code={`# Full repository security and link audit
python3 scripts/verify-hygiene.py

# Fast pre-commit check on staged changes
python3 scripts/verify-hygiene.py --staged

# Install git pre-commit hook
bash scripts/setup-hooks.sh`}
        />

        <DocSectionCard
          title="Why Explicit Boundaries Matter"
          body="Pairing clear written invariants in AGENTS.md with deterministic Python hygiene gates prevents silent regressions, credential leaks, and broken documentation links across rapid multi-agent sessions."
        />
      </div>

      <DocPagination
        prev={{ label: 'Previous: VM Deployment', href: '/docs/systems/vm-deployment' }}
        next={{ label: 'Back to Operations & Systems', href: '/docs/systems' }}
      />
    </>
  );
}
