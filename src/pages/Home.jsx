import { Link } from 'react-router-dom'

const yamlExample = `scp: "0.1.0"

system:
  urn: "urn:scp:payment-service:api"
  name: "Payment Service"
  classification:
    tier: 1
    domain: "payments"

ownership:
  team: "payments-platform"

provides:
  - capability: "payment-processing"
    type: "rest"
    contract:
      type: "openapi"
      ref: "./api/openapi.yaml"

depends:
  - system: "urn:scp:user-service:api"
    type: "rest"
    criticality: "required"
    failure_mode: "fail-fast"

runtime:
  environments:
    production:
      otel_service_name: "payment-service"`

export default function HomePage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-20 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="max-w-3xl">
                        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
                            System Capability Protocol
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            A machine-first system architecture description protocol enabling LLMs,
                            observability tooling, and alerting systems to reason about distributed systems.
                        </p>
                        <div className="flex gap-4">
                            <a
                                href="#quickstart"
                                className="inline-flex items-center px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                            >
                                Get Started
                            </a>
                            <a
                                href="https://github.com/krackenservices/scp-demo"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-5 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                View Demo
                            </a>
                            <a
                                href="https://github.com/krackenservices/scp-definition"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center px-5 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                            >
                                GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* What is SCP */}
            <section className="py-20 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">What is SCP?</h2>
                    <p className="text-gray-600 mb-8 max-w-3xl">
                        SCP provides a declarative manifest format (<code className="text-sm bg-gray-200 px-1.5 py-0.5 rounded">scp.yaml</code>)
                        that describes what a system <em>should</em> be, complementing OpenTelemetry's view of what <em>is happening</em>.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-medium text-gray-900 mb-4">Not like MCP or OpenAPI</h3>
                            <ul className="space-y-3 text-gray-600">
                                <li className="flex gap-3">
                                    <span className="text-indigo-600 font-bold">MCP</span>
                                    <span>Tells an LLM how to <em>use</em> a system</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-indigo-600 font-bold">OpenAPI</span>
                                    <span>Describes an implementation</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-indigo-600 font-bold">SCP</span>
                                    <span>Describes what a system <em>is</em> and how it interconnects</span>
                                </li>
                            </ul>
                        </div>
                        <div className="bg-gray-900 rounded-xl p-6 overflow-auto">
                            <pre className="text-sm text-gray-300 font-mono leading-relaxed">
                                <code>{yamlExample}</code>
                            </pre>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-20 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-12 text-center">Key Features</h2>
                    <div className="grid md:grid-cols-2 gap-8">
                        <FeatureCard
                            title="LLM Reasoning"
                            description="Enables change impact analysis and migration planning by giving LLMs a complete picture of system interconnections."
                        />
                        <FeatureCard
                            title="Architecture Discovery"
                            description="Scan repositories to generate org-wide system maps automatically from scp.yaml manifests."
                        />
                        <FeatureCard
                            title="Theory vs Reality"
                            description="Diff declared dependencies against OpenTelemetry traces to ensure how we think systems are connected matches runtime behavior."
                        />
                        <FeatureCard
                            title="Smart Alerting"
                            description="Auto-enrich alerts with ownership and blast radius information for faster incident response."
                        />
                    </div>
                </div>
            </section>

            {/* Quick Start */}
            <section id="quickstart" className="py-20 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-12">Quick Start</h2>
                    <div className="space-y-8">
                        <Step
                            number="1"
                            title="Create scp.yaml"
                            description="Add a manifest to your repository root describing your system's capabilities and dependencies."
                        >
                            <p className="text-gray-600">
                                See the <a href="https://github.com/krackenservices/scp-definition/blob/main/spec/scp-v0.1.md" className="text-indigo-600 hover:text-indigo-700 underline" target="_blank" rel="noopener noreferrer">specification</a> for all available fields.
                            </p>
                        </Step>

                        <Step
                            number="2"
                            title="Validate"
                            description="Use the JSON Schema to validate your manifest."
                        >
                            <div className="bg-gray-900 rounded-lg p-4 space-y-2">
                                <code className="text-sm text-gray-300 font-mono block">
                                    uv tool install check-jsonschema
                                </code>
                                <code className="text-sm text-gray-300 font-mono block">
                                    check-jsonschema --schemafile spec/scp.schema.json scp.yaml
                                </code>
                            </div>
                        </Step>

                        <Step
                            number="3"
                            title="Build Graph"
                            description="Parse all scp.yaml files across your organization to build a comprehensive dependency graph."
                        >
                            <p className="text-gray-600">
                                Use the <Link to="/integrations" className="text-indigo-600 hover:text-indigo-700 underline">SCP Constructor</Link> to scan and visualize your architecture.
                            </p>
                        </Step>
                    </div>
                </div>
            </section>
        </>
    )
}

function FeatureCard({ title, description }) {
    return (
        <div className="p-6 border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
            <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
    )
}

function Step({ number, title, description, children }) {
    return (
        <div className="flex gap-6">
            <div className="flex-shrink-0 w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-semibold">
                {number}
            </div>
            <div className="flex-1">
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-600 mb-3">{description}</p>
                {children}
            </div>
        </div>
    )
}
