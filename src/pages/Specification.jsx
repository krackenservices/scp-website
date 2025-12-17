export default function SpecificationPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-center gap-3 mb-4">
                        <span className="px-2.5 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded">v0.1.0</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
                        SCP Specification
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                        Complete reference for the System Capability Protocol manifest format.
                        Each repository contains a single <code className="text-sm bg-gray-200 px-1.5 py-0.5 rounded">scp.yaml</code> at its root.
                    </p>
                </div>
            </section>

            {/* Table of Contents */}
            <section className="py-8 px-6 border-b border-gray-100">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-4">Contents</h2>
                    <div className="flex flex-wrap gap-4 text-sm">
                        <a href="#system-identity" className="text-indigo-600 hover:text-indigo-700">System Identity</a>
                        <a href="#ownership" className="text-indigo-600 hover:text-indigo-700">Ownership</a>
                        <a href="#capabilities" className="text-indigo-600 hover:text-indigo-700">Capabilities</a>
                        <a href="#security-extensions" className="text-indigo-600 hover:text-indigo-700">Security Extensions</a>
                        <a href="#dependencies" className="text-indigo-600 hover:text-indigo-700">Dependencies</a>
                        <a href="#constraints" className="text-indigo-600 hover:text-indigo-700">Constraints</a>
                        <a href="#runtime" className="text-indigo-600 hover:text-indigo-700">Runtime</a>
                        <a href="#failure-modes" className="text-indigo-600 hover:text-indigo-700">Failure Modes</a>
                        <a href="#graph-model" className="text-indigo-600 hover:text-indigo-700">Graph Model</a>
                    </div>
                </div>
            </section>

            {/* Quick Start Example */}
            <section className="py-12 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-6">Quick Start Example</h2>
                    <CodeBlock language="yaml">{`scp: "0.1.0"

system:
  urn: "urn:scp:my-service:api"
  name: "My Service"
  description: "Does important things"
  classification:
    tier: 2
    domain: "platform"

ownership:
  team: "platform-team"
  contacts:
    - type: "slack"
      ref: "slack://channel/C123PLATFORM"

provides:
  - capability: "my-api"
    type: "rest"
    contract:
      type: "openapi"
      ref: "./api/openapi.yaml"

depends:
  - system: "urn:scp:database:primary"
    type: "data"
    criticality: "required"
    failure_mode: "fail-fast"

runtime:
  environments:
    production:
      otel_service_name: "my-service"`}</CodeBlock>
                </div>
            </section>

            {/* System Identity */}
            <section id="system-identity" className="py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">System Identity</h2>
                    <p className="text-gray-600 mb-6">
                        Every system has a stable URN that survives renames and repository moves:
                    </p>
                    <CodeBlock language="text">{`urn:scp:<service-name>:<component-name>`}</CodeBlock>

                    <div className="mt-6 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-3 pr-8 font-medium text-gray-900">Field</th>
                                    <th className="py-3 pr-8 font-medium text-gray-900">Required</th>
                                    <th className="py-3 font-medium text-gray-900">Description</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-600">
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">urn</td>
                                    <td className="py-3 pr-8">Yes</td>
                                    <td className="py-3">Immutable system identifier</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">name</td>
                                    <td className="py-3 pr-8">Yes</td>
                                    <td className="py-3">Human-readable name</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">description</td>
                                    <td className="py-3 pr-8">No</td>
                                    <td className="py-3">Brief purpose description</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">version</td>
                                    <td className="py-3 pr-8">No</td>
                                    <td className="py-3">Semantic version</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">classification.tier</td>
                                    <td className="py-3 pr-8">No</td>
                                    <td className="py-3">Criticality (1=critical, 5=experimental)</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">classification.domain</td>
                                    <td className="py-3 pr-8">No</td>
                                    <td className="py-3">Business domain</td>
                                </tr>
                                <tr>
                                    <td className="py-3 pr-8 font-mono text-sm">classification.tags</td>
                                    <td className="py-3 pr-8">No</td>
                                    <td className="py-3">Classification tags</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3 className="text-lg font-medium mt-8 mb-4">URN Conventions</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-3 pr-8 font-medium text-gray-900">Pattern</th>
                                    <th className="py-3 font-medium text-gray-900">Usage</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-600">
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">urn:scp:&lt;service&gt;</td>
                                    <td className="py-3">Shorthand for simple single-component services</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">urn:scp:&lt;service&gt;:&lt;component&gt;</td>
                                    <td className="py-3">Internal services</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">urn:scp:external:&lt;provider&gt;</td>
                                    <td className="py-3">External services (Stripe, AWS, etc.)</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">urn:scp:&lt;service&gt;:database</td>
                                    <td className="py-3">Databases</td>
                                </tr>
                                <tr>
                                    <td className="py-3 pr-8 font-mono text-sm">urn:scp:&lt;service&gt;:cache</td>
                                    <td className="py-3">Caches</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Ownership */}
            <section id="ownership" className="py-12 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Ownership</h2>
                    <p className="text-gray-600 mb-6">
                        Define the team responsible for this system and how to contact them:
                    </p>
                    <CodeBlock language="yaml">{`ownership:
  team: "team-identifier"           # Required
  contacts:
    - type: "oncall|slack|email|pagerduty|opsgenie"
      ref: "uri-to-contact"
  escalation:
    - "team-1"
    - "team-2"`}</CodeBlock>
                </div>
            </section>

            {/* Provided Capabilities */}
            <section id="capabilities" className="py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Provided Capabilities</h2>
                    <p className="text-gray-600 mb-6">
                        Capabilities are what your system offers to others:
                    </p>
                    <CodeBlock language="yaml">{`provides:
  - capability: "payment-processing"
    type: "rest|grpc|graphql|event|data|stream"
    contract:
      type: "openapi|asyncapi|protobuf|graphql|avro"
      ref: "./path/to/spec.yaml"
    sla:
      availability: "99.95%"
      latency_p99_ms: 500
    topics:                          # For event types
      - "payments.completed"`}</CodeBlock>
                </div>
            </section>

            {/* Security Extensions */}
            <section id="security-extensions" className="py-12 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Security Extensions (x-security)</h2>
                    <p className="text-gray-600 mb-6">
                        For security tools (EDR, SIEM, SOAR, etc.), the <code className="text-sm bg-gray-200 px-1.5 py-0.5 rounded">x-security</code> extension
                        describes actionable capabilities for automation. This enables SOAR platforms to auto-discover what security tools can do.
                    </p>
                    <CodeBlock language="yaml">{`provides:
  - capability: "host-containment"
    type: "rest"
    contract:
      type: "openapi"
      ref: "./api/containment.yaml"
    x-security:
      actuator_profile: "edr"              # OpenC2 actuator type
      actions: ["contain", "allow", "query"]  # Supported actions
      targets: ["hostname", "device_id"]   # Target types`}</CodeBlock>

                    <h3 className="text-lg font-medium mt-8 mb-4">Extension Fields</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-3 pr-8 font-medium text-gray-900">Field</th>
                                    <th className="py-3 font-medium text-gray-900">Description</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-600">
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">actuator_profile</td>
                                    <td className="py-3">OpenC2-inspired profile: <code className="text-xs bg-gray-200 px-1 rounded">edr</code>, <code className="text-xs bg-gray-200 px-1 rounded">siem</code>, <code className="text-xs bg-gray-200 px-1 rounded">slpf</code>, <code className="text-xs bg-gray-200 px-1 rounded">soar</code></td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">actions</td>
                                    <td className="py-3">Supported actions: <code className="text-xs bg-gray-200 px-1 rounded">query</code>, <code className="text-xs bg-gray-200 px-1 rounded">contain</code>, <code className="text-xs bg-gray-200 px-1 rounded">deny</code>, <code className="text-xs bg-gray-200 px-1 rounded">allow</code>, <code className="text-xs bg-gray-200 px-1 rounded">remediate</code>, <code className="text-xs bg-gray-200 px-1 rounded">notify</code></td>
                                </tr>
                                <tr>
                                    <td className="py-3 pr-8 font-mono text-sm">targets</td>
                                    <td className="py-3">Target types: <code className="text-xs bg-gray-200 px-1 rounded">hostname</code>, <code className="text-xs bg-gray-200 px-1 rounded">ipv4_addr</code>, <code className="text-xs bg-gray-200 px-1 rounded">file</code>, <code className="text-xs bg-gray-200 px-1 rounded">process</code>, <code className="text-xs bg-gray-200 px-1 rounded">ioc</code></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
                        <p className="text-sm text-indigo-800">
                            <strong>Export to OpenC2:</strong> Use <code className="text-xs bg-indigo-100 px-1 rounded">scp-cli scan --export openc2</code> to generate an actuator inventory for SOAR integration.
                        </p>
                    </div>
                </div>
            </section>

            {/* Dependencies */}
            <section id="dependencies" className="py-12 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Dependencies</h2>
                    <p className="text-gray-600 mb-6">
                        Dependencies define what your system consumes:
                    </p>
                    <CodeBlock language="yaml">{`depends:
  - system: "urn:scp:other-service:api"
    capability: "capability-name"    # Optional
    type: "rest|grpc|event|data"
    criticality: "required|degraded|optional"
    failure_mode: "fail-fast|circuit-break|fallback|queue-buffer"
    timeout_ms: 1000
    retry:
      max_attempts: 3
      backoff: "exponential"
    circuit_breaker:
      failure_threshold: 5
      reset_timeout_ms: 30000`}</CodeBlock>

                    <h3 className="text-lg font-medium mt-8 mb-4">Criticality Levels</h3>
                    <div className="space-y-3">
                        <div className="flex gap-4">
                            <span className="font-mono text-sm text-indigo-600 w-24 flex-shrink-0">required</span>
                            <span className="text-gray-600">System cannot function without this dependency</span>
                        </div>
                        <div className="flex gap-4">
                            <span className="font-mono text-sm text-indigo-600 w-24 flex-shrink-0">degraded</span>
                            <span className="text-gray-600">System continues with reduced functionality</span>
                        </div>
                        <div className="flex gap-4">
                            <span className="font-mono text-sm text-indigo-600 w-24 flex-shrink-0">optional</span>
                            <span className="text-gray-600">System fully functional without this dependency</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Constraints */}
            <section id="constraints" className="py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Constraints</h2>
                    <p className="text-gray-600 mb-6">
                        Define security, compliance, and operational constraints:
                    </p>
                    <CodeBlock language="yaml">{`constraints:
  security:
    authentication: ["oauth2", "mtls"]
    data_classification: "pci-dss"
    encryption:
      at_rest: true
      in_transit: true
  compliance:
    frameworks: ["pci-dss", "soc2"]
    data_residency: ["us-east", "eu-west"]
    retention_days: 2555
  operational:
    max_replicas: 20
    min_replicas: 3
    deployment_windows:
      - "weekdays 09:00-17:00 UTC"`}</CodeBlock>
                </div>
            </section>

            {/* Runtime Bindings */}
            <section id="runtime" className="py-12 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Runtime Bindings</h2>
                    <p className="text-gray-600 mb-6">
                        Runtime bindings connect the abstract system to concrete deployments. The <code className="text-sm bg-gray-200 px-1.5 py-0.5 rounded">otel_service_name</code> field
                        is the join key for correlating declared architecture with observed OpenTelemetry traces.
                    </p>
                    <CodeBlock language="yaml">{`runtime:
  environments:
    production:
      otel_service_name: "my-service"  # Join key for OTel traces
      endpoints:
        - "https://api.example.com"
      kubernetes:
        namespace: "production"
        deployment: "my-service"
    staging:
      otel_service_name: "my-service-staging"`}</CodeBlock>
                </div>
            </section>

            {/* Failure Modes */}
            <section id="failure-modes" className="py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Failure Modes</h2>
                    <p className="text-gray-600 mb-6">
                        Document known failure scenarios:
                    </p>
                    <CodeBlock language="yaml">{`failure_modes:
  - mode: "database-unavailable"
    impact: "total-outage|partial-outage|degraded-experience"
    detection: "health-check"
    recovery: "auto-failover"
    degraded_behavior: "Returns cached data for reads"
    mttr_target_minutes: 5`}</CodeBlock>
                </div>
            </section>

            {/* Graph Model */}
            <section id="graph-model" className="py-12 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Graph Model</h2>
                    <p className="text-gray-600 mb-6">
                        SCP manifests can be aggregated into a graph database for querying and visualization.
                    </p>

                    <h3 className="text-lg font-medium mt-8 mb-4">Node Types</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-3 pr-8 font-medium text-gray-900">Type</th>
                                    <th className="py-3 pr-8 font-medium text-gray-900">Description</th>
                                    <th className="py-3 font-medium text-gray-900">Key Properties</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-600">
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">System</td>
                                    <td className="py-3 pr-8">A service, application, or component</td>
                                    <td className="py-3 font-mono text-xs">urn, name, tier, domain</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">Datastore</td>
                                    <td className="py-3 pr-8">Database, cache, or storage</td>
                                    <td className="py-3 font-mono text-xs">urn, type</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">ExternalService</td>
                                    <td className="py-3 pr-8">Third-party service</td>
                                    <td className="py-3 font-mono text-xs">urn, provider</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">Capability</td>
                                    <td className="py-3 pr-8">A provided API or event stream</td>
                                    <td className="py-3 font-mono text-xs">id, name, type, sla</td>
                                </tr>
                                <tr>
                                    <td className="py-3 pr-8 font-mono text-sm">Team</td>
                                    <td className="py-3 pr-8">Owning team</td>
                                    <td className="py-3 font-mono text-xs">id, name</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3 className="text-lg font-medium mt-8 mb-4">Edge Types</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-3 pr-8 font-medium text-gray-900">Type</th>
                                    <th className="py-3 pr-8 font-medium text-gray-900">From → To</th>
                                    <th className="py-3 font-medium text-gray-900">Key Properties</th>
                                </tr>
                            </thead>
                            <tbody className="text-gray-600">
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">DEPENDS_ON</td>
                                    <td className="py-3 pr-8">System → System/Datastore</td>
                                    <td className="py-3 font-mono text-xs">type, criticality, failure_mode</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">PROVIDES</td>
                                    <td className="py-3 pr-8">System → Capability</td>
                                    <td className="py-3 font-mono text-xs">sla_availability, sla_latency</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 pr-8 font-mono text-sm">OWNS</td>
                                    <td className="py-3 pr-8">Team → System</td>
                                    <td className="py-3 font-mono text-xs">escalation_level</td>
                                </tr>
                                <tr>
                                    <td className="py-3 pr-8 font-mono text-sm">OBSERVED_CALL</td>
                                    <td className="py-3 pr-8">System → System</td>
                                    <td className="py-3 font-mono text-xs">call_count_24h, error_rate</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3 className="text-lg font-medium mt-8 mb-4">Example Queries (Neo4j)</h3>
                    <div className="space-y-4">
                        <div>
                            <p className="text-sm text-gray-600 mb-2">Blast radius — find all systems that depend on a service:</p>
                            <CodeBlock language="cypher">{`MATCH (s:System {urn: $urn})<-[:DEPENDS_ON*1..3]-(dependent)
RETURN dependent.urn, dependent.tier, dependent.team
ORDER BY dependent.tier;`}</CodeBlock>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600 mb-2">Find undeclared dependencies (OTel vs SCP):</p>
                            <CodeBlock language="cypher">{`MATCH (a:System)-[obs:OBSERVED_CALL]->(b:System)
WHERE NOT EXISTS {
  MATCH (a)-[dec:DEPENDS_ON]->(b)
  WHERE dec.declared = true
}
RETURN a.urn AS caller, b.urn AS callee, obs.call_count_24h;`}</CodeBlock>
                        </div>
                    </div>
                </div>
            </section>

            {/* Validation */}
            <section className="py-12 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Validation</h2>
                    <p className="text-gray-600 mb-6">
                        Validate manifests using the JSON Schema:
                    </p>
                    <CodeBlock language="bash">{`# Using ajv-cli
npx ajv validate -s scp.schema.json -d scp.yaml

# Using check-jsonschema
pip install check-jsonschema
check-jsonschema --schemafile scp.schema.json scp.yaml`}</CodeBlock>
                </div>
            </section>

            {/* Related Specs */}
            <section className="py-12 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Related Specifications</h2>
                    <p className="text-gray-600 mb-6">
                        SCP is designed to complement, not replace:
                    </p>
                    <ul className="space-y-3 text-gray-600">
                        <li><strong className="text-gray-900">OpenAPI/Swagger</strong> — REST API contracts</li>
                        <li><strong className="text-gray-900">AsyncAPI</strong> — Event/message contracts</li>
                        <li><strong className="text-gray-900">OpenTelemetry</strong> — Runtime observability</li>
                        <li><strong className="text-gray-900">Kubernetes manifests</strong> — Deployment configuration</li>
                    </ul>
                    <p className="text-gray-600 mt-4">
                        SCP references these via the <code className="text-sm bg-gray-200 px-1.5 py-0.5 rounded">contract.ref</code> field rather than embedding them.
                    </p>
                </div>
            </section>
        </>
    )
}

function CodeBlock({ children, language }) {
    return (
        <div className="relative">
            <div className="absolute top-3 right-3 text-xs text-gray-500 font-mono">{language}</div>
            <pre className="bg-gray-900 rounded-xl p-6 overflow-auto">
                <code className="text-sm text-gray-300 font-mono leading-relaxed">{children}</code>
            </pre>
        </div>
    )
}
