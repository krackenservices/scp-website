export default function IntegrationsPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
                        Integrations & Tooling
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                        Tools to scan, validate, and visualize your SCP-defined architecture.
                    </p>
                </div>
            </section>

            {/* Constructor */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold">SCP Constructor</h2>
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">Available</span>
                    </div>

                    <p className="text-gray-600 mb-8 max-w-3xl">
                        The core CLI tool for working with SCP manifests. Scan local directories or GitHub organizations,
                        validate manifests against the schema, build dependency graphs, and export to various formats.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                        <div>
                            <h3 className="font-medium text-gray-900 mb-4">Features</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Validate</strong> — Check scp.yaml files against the JSON Schema</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Scan Local</strong> — Discover scp.yaml files in directories</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Scan GitHub</strong> — Discover manifests across a GitHub organization</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Export Mermaid</strong> — Generate flowchart diagrams</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Sync Neo4j</strong> — Push graph data to Neo4j for querying</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Export OpenC2</strong> — Generate actuator profiles for SOAR integration</span>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <img
                                src="/terminal-preview.png"
                                alt="SCP Constructor CLI output"
                                className="rounded-xl shadow-lg border border-gray-200"
                            />
                        </div>
                    </div>

                    {/* Usage Examples */}
                    <div className="space-y-6">
                        <h3 className="font-medium text-gray-900">Usage</h3>

                        <div className="bg-gray-900 rounded-xl p-6 space-y-4">
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Validate SCP files</p>
                                <code className="text-gray-300 font-mono text-sm">uv run scp-cli validate ./examples</code>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Scan and export to Mermaid diagram</p>
                                <code className="text-gray-300 font-mono text-sm">uv run scp-cli scan ./repos --export mermaid</code>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Scan GitHub organization</p>
                                <code className="text-gray-300 font-mono text-sm">GITHUB_TOKEN=ghp_xxx uv run scp-cli scan-github myorg --export json</code>
                            </div>
                        </div>

                        <a
                            href="https://github.com/krackenservices/scp-integrations/tree/main/packages/constructor"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            View on GitHub
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* SCP Viewer */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold">SCP Viewer</h2>
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">Available</span>
                    </div>

                    <p className="text-gray-600 mb-8 max-w-3xl">
                        Interactive web dashboard for visualizing and exploring your SCP architecture graph.
                        Powered by Neo4j for querying and Cytoscape.js for visualization.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                        <div>
                            <h3 className="font-medium text-gray-900 mb-4">Features</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Graph Visualization</strong> — Interactive dependency graph with Cytoscape.js</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">REST API</strong> — OpenAPI-documented API for querying systems</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Neo4j Backend</strong> — Powerful graph database for complex queries</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Auto Scanner</strong> — Python scanner to populate graph from scp.yaml files</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">MCP Server</strong> — Model Context Protocol server for LLM access to SCP data</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Quick Start */}
                    <div className="space-y-6">
                        <h3 className="font-medium text-gray-900">Quick Start</h3>

                        <div className="bg-gray-900 rounded-xl p-6 space-y-4">
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Start all services with Docker</p>
                                <code className="text-gray-300 font-mono text-sm">make up</code>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Run scanner to populate graph</p>
                                <code className="text-gray-300 font-mono text-sm">make scan</code>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Open in browser</p>
                                <code className="text-gray-300 font-mono text-sm">http://localhost:3000</code>
                            </div>
                        </div>

                        <h3 className="font-medium text-gray-900 mt-8 mb-4">MCP Server Setup</h3>
                        <p className="text-gray-600 mb-4">
                            Enable LLM access to your SCP architecture by adding the MCP server to Claude Desktop:
                        </p>

                        <div className="bg-gray-900 rounded-xl p-6">
                            <p className="text-gray-400 text-sm mb-2"># Add to ~/.config/claude/claude_desktop_config.json</p>
                            <pre className="text-gray-300 font-mono text-sm overflow-x-auto">
                                {`{
  "mcpServers": {
    "scp": {
      "command": "node",
      "args": ["/path/to/scp-viewer/packages/mcp/src/index.js"],
      "env": {
        "SCP_API_URL": "http://localhost:4000"
      }
    }
  }
}`}
                            </pre>
                        </div>

                        <h3 className="font-medium text-gray-900 mt-8 mb-4">Example Usage</h3>
                        <p className="text-gray-600 mb-4">
                            Once configured, you can query your SCP architecture directly from Claude:
                        </p>

                        <div className="space-y-4">
                            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                                <p className="text-sm font-medium text-blue-900 mb-1">User Query</p>
                                <p className="text-blue-800 italic">"List all systems in the architecture"</p>
                            </div>

                            <div className="bg-gray-50 border-l-4 border-gray-400 p-4 rounded">
                                <p className="text-sm font-medium text-gray-900 mb-2">Claude Response</p>
                                <p className="text-gray-700 text-sm mb-2">Using <code className="bg-gray-200 px-1 rounded">list_systems</code> tool...</p>
                                <p className="text-gray-600 text-sm">Returns all systems organized by tier (Critical, Important, etc.) with their URNs and descriptions.</p>
                            </div>

                            <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
                                <p className="text-sm font-medium text-blue-900 mb-1">User Query</p>
                                <p className="text-blue-800 italic">"What is the blast radius of the fraud service?"</p>
                            </div>

                            <div className="bg-gray-50 border-l-4 border-gray-400 p-4 rounded">
                                <p className="text-sm font-medium text-gray-900 mb-2">Claude Response</p>
                                <p className="text-gray-700 text-sm mb-2">Using <code className="bg-gray-200 px-1 rounded">blast_radius</code> tool...</p>
                                <p className="text-gray-600 text-sm">Analyzes the cascading impact showing 5 affected systems including Payment Orchestrator, Checkout Service, Webhook Ingress, and API Gateway, with dependency criticality details.</p>
                            </div>
                        </div>

                        <a
                            href="https://github.com/krackenservices/scp-viewer/blob/main/examples/mcp_acmepay.md"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 mt-6 text-indigo-600 hover:text-indigo-700 font-medium"
                        >
                            View full example conversation
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>

                        <a
                            href="https://github.com/krackenservices/scp-viewer"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors mt-6"
                        >
                            View on GitHub
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* ServiceNow CMDB */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-semibold">ServiceNow CMDB</h2>
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">Available</span>
                    </div>

                    <p className="text-gray-600 mb-8 max-w-3xl">
                        Sync SCP architecture graphs to ServiceNow Configuration Management Database. Maps systems
                        to Configuration Items with configurable field mappings and relationship creation.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-10">
                        <div>
                            <h3 className="font-medium text-gray-900 mb-4">Features</h3>
                            <ul className="space-y-3">
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">CMDB Sync</strong> — Create/update CIs from SCP graph nodes</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Relationship Mapping</strong> — Map dependencies to CMDB relationships</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Dry-run Mode</strong> — Validate before syncing to production</span>
                                </li>
                                <li className="flex items-start gap-3">
                                    <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span className="text-gray-600"><strong className="text-gray-900">Configurable Mappings</strong> — Custom field mapping with YAML config</span>
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-medium text-gray-900 mb-4">Default Mappings</h3>
                            <div className="bg-gray-100 rounded-lg p-4 text-sm">
                                <table className="w-full text-gray-600">
                                    <tbody>
                                        <tr><td className="py-1 font-medium text-gray-900">URN</td><td>→ correlation_id</td></tr>
                                        <tr><td className="py-1 font-medium text-gray-900">Name</td><td>→ name</td></tr>
                                        <tr><td className="py-1 font-medium text-gray-900">Tier</td><td>→ business_criticality</td></tr>
                                        <tr><td className="py-1 font-medium text-gray-900">Team/Domain</td><td>→ comments</td></tr>
                                        <tr><td className="py-1 font-medium text-gray-900">Dependencies</td><td>→ cmdb_rel_ci</td></tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="font-medium text-gray-900">Usage</h3>

                        <div className="bg-gray-900 rounded-xl p-6 space-y-4">
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Dry-run to validate</p>
                                <code className="text-gray-300 font-mono text-sm">scp-servicenow cmdb sync graph.json --dry-run</code>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-2"># Sync to ServiceNow</p>
                                <code className="text-gray-300 font-mono text-sm">scp-servicenow cmdb sync graph.json</code>
                            </div>
                        </div>

                        <a
                            href="https://github.com/krackenservices/scp-integrations/tree/main/packages/vendor/servicenow"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            View on GitHub
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* Mermaid Export */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-6">Mermaid Diagram Export</h2>
                    <p className="text-gray-600 mb-8 max-w-3xl">
                        Generate beautiful dependency flowcharts from your SCP manifests. Diagrams include
                        tier-based styling and show the complete dependency graph across your systems.
                    </p>

                    <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200">
                        <img
                            src="/mermaid-preview.png"
                            alt="Example Mermaid diagram showing service dependencies"
                            className="w-full"
                        />
                    </div>
                </div>
            </section>

            {/* Coming Soon */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-8">Coming Soon</h2>

                    <div className="grid md:grid-cols-3 gap-6">
                        <ComingSoonCard
                            title="OTel Trace Diffing"
                            description="Compare declared dependencies against actual OpenTelemetry traces to find discrepancies between theory and reality."
                        />
                        <ComingSoonCard
                            title="Alert Enrichment"
                            description="Automatically enrich alerts with ownership information and blast radius analysis from SCP manifests."
                        />
                        <ComingSoonCard
                            title="IDE Extensions"
                            description="VS Code and JetBrains extensions for scp.yaml authoring with autocomplete and validation."
                        />
                    </div>
                </div>
            </section>
        </>
    )
}

function ComingSoonCard({ title, description }) {
    return (
        <div className="p-6 border border-gray-200 rounded-xl bg-white">
            <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-gray-900">{title}</h3>
                <span className="px-2 py-0.5 bg-amber-100 text-amber-700 text-xs font-medium rounded">Coming Soon</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
    )
}
