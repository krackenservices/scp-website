import { Link } from 'react-router-dom'

const codeExample = `from scp_sdk import Manifest, Graph

# Load from file
manifest = Manifest.from_file("scp.yaml")
print(manifest.urn)   # urn:scp:payment-service
print(manifest.tier)  # 1
print(manifest.team)  # payments-platform

# Get specific dependency
dep = manifest.get_dependency("urn:scp:user-service")
print(dep.criticality)  # required`

const graphExample = `from scp_sdk import Graph

# Load from unified JSON (from scp-cli scan --export json)
graph = Graph.from_file("graph.json")

# Query systems
for system in graph.systems():
    print(system.name)

# Find system and analyze
payment_svc = graph.find_system("urn:scp:payment-service")
deps = graph.dependencies_of(payment_svc)
dependents = graph.dependents_of(payment_svc)  # Blast radius`

const integrationExample = `from scp_sdk.core.graph import SystemNode, DependencyEdge
from scp_sdk.integrations.base import IntegrationBase
from scp_sdk.integrations.registry import register_integration

@register_integration("pagerduty")
class PagerDutyIntegration(IntegrationBase):
    """Sync SCP systems to PagerDuty services."""

    def sync_system(self, system: SystemNode) -> None:
        """Create/update PagerDuty service."""
        service_data = {
            "name": system.name,
            "description": f"SCP System: {system.urn}",
            "escalation_policy": self.get_policy(system.team),
        }
        # Call PagerDuty API...

    def sync_dependency(self, edge: DependencyEdge) -> None:
        """Sync dependency (optional for PagerDuty)."""
        pass`

export default function SDKPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center">
                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
                                SCP SDK
                            </h1>
                            <p className="text-gray-500 mt-1">Python SDK for System Capability Protocol</p>
                        </div>
                    </div>
                    <p className="text-xl text-gray-600 max-w-3xl leading-relaxed mb-8">
                        Programmatic access to SCP manifests and graphs. Build custom integrations
                        with type-safe models and a reusable framework that handles integration boilerplate.
                    </p>
                    <div className="flex gap-4">
                        <a
                            href="https://github.com/krackenservices/scp-sdk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            View on GitHub
                        </a>
                        <a
                            href="#quickstart"
                            className="inline-flex items-center px-5 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                        >
                            Quick Start
                        </a>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-8">Features</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <FeatureCard
                            title="Core Models"
                            description="Type-safe Pydantic models for SCP v0.1 manifests. Full validation and serialization support."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            }
                        />
                        <FeatureCard
                            title="Graph Abstraction"
                            description="Efficient querying and traversal of system dependencies. Find blast radius and dependency chains."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            }
                        />
                        <FeatureCard
                            title="Export/Import"
                            description="JSON graph serialization for transformations. Round-trip your architecture data through any format."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                            }
                        />
                        <FeatureCard
                            title="Integration Framework"
                            description="Base classes for building integrations. Handles graph iteration, error handling, retries, and logging."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
                            }
                        />
                        <FeatureCard
                            title="Testing Utilities"
                            description="Fixtures and helpers for testing integrations. Mock clients, graph builders, and CLI test helpers."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            }
                        />
                        <FeatureCard
                            title="Tier Utilities"
                            description="Helper functions for tier handling, criticality mapping, and common classification tasks."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            }
                        />
                    </div>
                </div>
            </section>

            {/* Installation */}
            <section id="quickstart" className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-8">Installation</h2>
                    <div className="bg-gray-900 rounded-xl p-6 space-y-4 max-w-2xl">
                        <div>
                            <p className="text-gray-400 text-sm mb-2"># Using uv (recommended)</p>
                            <code className="text-gray-300 font-mono text-sm">uv add scp-sdk</code>
                        </div>
                        <div>
                            <p className="text-gray-400 text-sm mb-2"># Or with pip</p>
                            <code className="text-gray-300 font-mono text-sm">pip install scp-sdk</code>
                        </div>
                    </div>
                </div>
            </section>

            {/* Load and Query */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Load and Query Manifests</h2>
                    <p className="text-gray-600 mb-8 max-w-3xl">
                        Load SCP manifests from files or YAML strings. Access system properties with type-safe accessors.
                    </p>
                    <div className="bg-gray-900 rounded-xl p-6 overflow-auto">
                        <pre className="text-sm text-gray-300 font-mono leading-relaxed">
                            <code>{codeExample}</code>
                        </pre>
                    </div>
                </div>
            </section>

            {/* Graph Operations */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Build and Query Graphs</h2>
                    <p className="text-gray-600 mb-8 max-w-3xl">
                        Work with the unified JSON format from <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">scp-cli scan --export json</code>.
                        Find systems, traverse dependencies, and calculate blast radius.
                    </p>
                    <div className="bg-gray-900 rounded-xl p-6 overflow-auto">
                        <pre className="text-sm text-gray-300 font-mono leading-relaxed">
                            <code>{graphExample}</code>
                        </pre>
                    </div>
                </div>
            </section>

            {/* Integration Framework */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-4">Build Custom Integrations</h2>
                    <p className="text-gray-600 mb-8 max-w-3xl">
                        The SDK makes building integrations incredibly simple. Extend <code className="bg-gray-200 px-1.5 py-0.5 rounded text-sm">IntegrationBase</code> and
                        implement just the sync methods. The framework handles everything else.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div>
                            <h3 className="font-medium text-gray-900 mb-4">The SDK handles:</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Graph iteration
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Error handling & retries
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Structured logging
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Dry-run mode
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    ID caching
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    Field mapping utilities
                                </li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="font-medium text-gray-900 mb-4">You implement:</h3>
                            <ul className="space-y-2">
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                    <code className="bg-gray-200 px-1.5 py-0.5 rounded text-sm">sync_system()</code>
                                </li>
                                <li className="flex items-center gap-2 text-gray-600">
                                    <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                    <code className="bg-gray-200 px-1.5 py-0.5 rounded text-sm">sync_dependency()</code> (optional)
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="bg-gray-900 rounded-xl p-6 overflow-auto">
                        <pre className="text-sm text-gray-300 font-mono leading-relaxed">
                            <code>{integrationExample}</code>
                        </pre>
                    </div>
                </div>
            </section>

            {/* Documentation Links */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-8">Documentation</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        <a
                            href="https://github.com/krackenservices/scp-sdk/blob/main/docs/api-reference.md"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-6 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all group"
                        >
                            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600">API Reference</h3>
                            <p className="text-gray-600 text-sm">Detailed API documentation for all modules and classes.</p>
                        </a>
                        <a
                            href="https://github.com/krackenservices/scp-sdk/blob/main/docs/integration-guide.md"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-6 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all group"
                        >
                            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600">Integration Guide</h3>
                            <p className="text-gray-600 text-sm">Step-by-step tutorial for building custom integrations.</p>
                        </a>
                        <a
                            href="https://github.com/krackenservices/scp-sdk/tree/main/examples"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-6 border border-gray-200 rounded-xl hover:border-indigo-300 hover:shadow-md transition-all group"
                        >
                            <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-indigo-600">Examples</h3>
                            <p className="text-gray-600 text-sm">Common usage patterns and runnable code snippets.</p>
                        </a>
                    </div>
                </div>
            </section>

            {/* Related */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-6">Built With the SDK</h2>
                    <p className="text-gray-600 mb-8">
                        These integrations are built using the SDK framework:
                    </p>
                    <div className="grid md:grid-cols-2 gap-6">
                        <Link
                            to="/integrations"
                            className="p-6 border border-gray-200 rounded-xl bg-white hover:border-indigo-300 hover:shadow-md transition-all"
                        >
                            <h3 className="font-semibold text-gray-900 mb-2">ServiceNow CMDB</h3>
                            <p className="text-gray-600 text-sm">Sync SCP architecture to ServiceNow Configuration Management Database.</p>
                        </Link>
                        <Link
                            to="/integrations"
                            className="p-6 border border-gray-200 rounded-xl bg-white hover:border-indigo-300 hover:shadow-md transition-all"
                        >
                            <h3 className="font-semibold text-gray-900 mb-2">SCP Constructor</h3>
                            <p className="text-gray-600 text-sm">CLI tool for scanning, validating, and exporting SCP graphs.</p>
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}

function FeatureCard({ title, description, icon }) {
    return (
        <div className="p-6 border border-gray-200 rounded-xl bg-white">
            <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {icon}
                </svg>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        </div>
    )
}
