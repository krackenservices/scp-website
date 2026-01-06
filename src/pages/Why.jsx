import { Link } from 'react-router-dom'

export default function WhyPage() {
    return (
        <>
            {/* Hero */}
            <section className="pt-32 pb-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6">
                        The Architecture Documentation Problem
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl leading-relaxed">
                        Every organization struggles with the same challenge: keeping architecture
                        documentation accurate, up-to-date, and useful. SCP solves this with a
                        simple principle — <strong>define once in code, generate everything else</strong>.
                    </p>
                </div>
            </section>

            {/* The Problem */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-6">The Problem: Scattered Information</h2>

                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                        <div>
                            <p className="text-gray-600 mb-6 leading-relaxed">
                                Architecture knowledge lives in too many places. Teams maintain
                                separate sources of truth that inevitably fall out of sync:
                            </p>
                            <ul className="space-y-3">
                                <ProblemItem>CMDB databases with stale service entries</ProblemItem>
                                <ProblemItem>Wiki pages that haven't been updated in months</ProblemItem>
                                <ProblemItem>Diagram tools with outdated dependency maps</ProblemItem>
                                <ProblemItem>Tribal knowledge locked in people's heads</ProblemItem>
                                <ProblemItem>Alert configurations missing ownership info</ProblemItem>
                            </ul>
                        </div>
                        <div className="bg-white rounded-xl p-6 border border-red-200">
                            <h3 className="font-medium text-red-800 mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                                The Result
                            </h3>
                            <ul className="space-y-2 text-gray-600 text-sm">
                                <li>• Incident responders can't find the right team to call</li>
                                <li>• Change requests miss critical dependencies</li>
                                <li>• New engineers spend weeks understanding the system</li>
                                <li>• Auditors get inconsistent answers about data flow</li>
                                <li>• AI tools can't reason about your architecture</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Solution */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-6">The SCP Solution: Hub and Spoke</h2>

                    <p className="text-gray-600 mb-10 max-w-3xl leading-relaxed">
                        SCP flips the model. Instead of maintaining multiple sources of truth,
                        you define your system architecture once — in a simple <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">scp.yaml</code> file
                        that lives alongside your code. Everything else is <strong>generated</strong> from this single source.
                    </p>

                    {/* Hub and Spoke Diagram */}
                    <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-8 mb-10 border border-indigo-100">
                        <div className="flex flex-col items-center">
                            {/* Many scp.yaml inputs */}
                            <div className="flex flex-wrap justify-center gap-3 mb-4">
                                <div className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-mono text-gray-600 border border-gray-200">payment-service/scp.yaml</div>
                                <div className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-mono text-gray-600 border border-gray-200">user-service/scp.yaml</div>
                                <div className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-mono text-gray-600 border border-gray-200">gateway/scp.yaml</div>
                                <div className="px-3 py-1.5 bg-gray-100 rounded-lg text-sm font-mono text-gray-600 border border-gray-200">...</div>
                            </div>

                            <p className="text-gray-500 text-sm mb-4">↓ Aggregate into ↓</p>

                            {/* Hub - Unified Model */}
                            <div className="relative">
                                <div className="w-44 h-44 bg-indigo-600 rounded-full flex items-center justify-center shadow-lg shadow-indigo-200">
                                    <div className="text-center text-white px-4">
                                        <div className="font-bold text-lg">Unified Model</div>
                                        <div className="text-indigo-200 text-xs mt-1">Complete architecture graph</div>
                                    </div>
                                </div>
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full border-2 border-indigo-600 flex items-center justify-center">
                                    <span className="text-indigo-600 font-bold text-xs">Hub</span>
                                </div>
                            </div>

                            <p className="text-gray-500 text-sm mt-4 mb-4">↓ Generate outputs ↓</p>

                            {/* Spokes */}
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 w-full">
                                <SpokeCard
                                    title="CSDM"
                                    description="ServiceNow, Jira Service Management"
                                    color="blue"
                                />
                                <SpokeCard
                                    title="C4 Diagrams"
                                    description="Architecture visualizations"
                                    color="green"
                                />
                                <SpokeCard
                                    title="Alerts"
                                    description="PagerDuty, Opsgenie enrichment"
                                    color="amber"
                                />
                                <SpokeCard
                                    title="Docs"
                                    description="Auto-generated system maps"
                                    color="purple"
                                />
                                <SpokeCard
                                    title="LLMs"
                                    description="AI-assisted troubleshooting"
                                    color="pink"
                                />
                            </div>

                            <p className="text-center text-gray-500 text-sm mt-6">
                                <strong>Many-to-Many:</strong> Multiple scp.yaml files → Unified Model → Multiple outputs
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why This Works */}
            <section className="py-16 px-6 bg-gray-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-8">Why This Works</h2>

                    <div className="grid md:grid-cols-2 gap-6">
                        <BenefitCard
                            title="Define Once, Generate Everywhere"
                            description="Update your scp.yaml once, and all downstream systems update automatically. No more manual syncing between tools."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            }
                        />
                        <BenefitCard
                            title="Always Up-to-Date"
                            description="Architecture lives with your code. When you change the system, you update the manifest in the same PR."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            }
                        />
                        <BenefitCard
                            title="Developer-Friendly"
                            description="No portal switching or separate databases to maintain. It's just a YAML file in your repo — review it like any other code."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            }
                        />
                        <BenefitCard
                            title="Machine-Readable"
                            description="Enables automation: CI validation, auto-discovery, LLM reasoning, blast radius analysis, and more."
                            icon={
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            }
                        />
                    </div>
                </div>
            </section>

            {/* Comparison */}
            <section className="py-16 px-6">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-8">Traditional vs SCP Approach</h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-red-50 rounded-xl p-6 border border-red-200">
                            <h3 className="font-semibold text-red-800 mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                Traditional Approach
                            </h3>
                            <ul className="space-y-3 text-gray-600 text-sm">
                                <li className="flex gap-2">
                                    <span className="text-red-400">✗</span>
                                    Maintain CMDB separately from code
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-red-400">✗</span>
                                    Update diagrams manually in Lucidchart/Miro
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-red-400">✗</span>
                                    Configure alert ownership in each tool
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-red-400">✗</span>
                                    Document dependencies in wiki pages
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-red-400">✗</span>
                                    Information drifts out of sync over time
                                </li>
                            </ul>
                        </div>

                        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                            <h3 className="font-semibold text-green-800 mb-4 flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                                SCP Approach
                            </h3>
                            <ul className="space-y-3 text-gray-600 text-sm">
                                <li className="flex gap-2">
                                    <span className="text-green-500">✓</span>
                                    Define system in scp.yaml alongside code
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-green-500">✓</span>
                                    Generate C4/Mermaid diagrams automatically
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-green-500">✓</span>
                                    Push ownership to PagerDuty/Opsgenie via integration
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-green-500">✓</span>
                                    Dependencies are code-reviewed in PRs
                                </li>
                                <li className="flex gap-2">
                                    <span className="text-green-500">✓</span>
                                    Single source of truth stays current
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-16 px-6 bg-indigo-600">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-2xl font-semibold text-white mb-4">Ready to Get Started?</h2>
                    <p className="text-indigo-200 mb-8 max-w-2xl mx-auto">
                        Add an scp.yaml to your repository and start generating
                        documentation, diagrams, and integrations automatically.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link
                            to="/spec"
                            className="inline-flex items-center px-5 py-2.5 bg-white text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-colors"
                        >
                            View Specification
                        </Link>
                        <Link
                            to="/integrations"
                            className="inline-flex items-center px-5 py-2.5 border border-white text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            Explore Integrations
                        </Link>
                    </div>
                </div>
            </section>
        </>
    )
}

function ProblemItem({ children }) {
    return (
        <li className="flex items-start gap-3">
            <svg className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-gray-600">{children}</span>
        </li>
    )
}

function SpokeCard({ title, description, color }) {
    const colors = {
        blue: 'bg-blue-50 border-blue-200 text-blue-800',
        green: 'bg-green-50 border-green-200 text-green-800',
        amber: 'bg-amber-50 border-amber-200 text-amber-800',
        purple: 'bg-purple-50 border-purple-200 text-purple-800',
        pink: 'bg-pink-50 border-pink-200 text-pink-800',
    }

    return (
        <div className={`rounded-lg p-4 border text-center ${colors[color]}`}>
            <div className="font-semibold text-sm mb-1">{title}</div>
            <div className="text-xs opacity-75">{description}</div>
        </div>
    )
}

function BenefitCard({ title, description, icon }) {
    return (
        <div className="p-6 bg-white border border-gray-200 rounded-xl hover:border-gray-300 transition-colors">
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
