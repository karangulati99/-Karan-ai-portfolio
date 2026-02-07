export default function CaseStudies() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-zinc-950 dark:text-white">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <a href="/" className="text-lg font-semibold">
            Karan
          </a>
          <div className="hidden flex-wrap gap-8 text-sm md:flex">
            <a href="/#about" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white">
              About
            </a>
            <a href="/#projects" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white">
              Projects
            </a>
            <a href="/case-studies" className="font-semibold text-black transition hover:text-black dark:text-white dark:hover:text-white">
              Case Studies
            </a>
            <a href="/resume" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white">
              Resume
            </a>
          </div>
          <a
            href="/#contact"
            className="rounded-full bg-black px-4 py-2 text-xs font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Contact
          </a>
        </div>
      </nav>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-12 md:px-10 lg:px-12">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-600 dark:text-zinc-400">Case Studies</p>
          <h1 className="text-4xl font-semibold leading-tight text-black dark:text-white md:text-5xl">
            Deep Dives: How I Solved Real Problems
          </h1>
          <p className="max-w-2xl text-lg text-gray-700 dark:text-zinc-300">
            Detailed breakdowns of complex ETL challenges, solutions, and measurable outcomes.
          </p>
        </header>

        {/* Case Study 1 */}
        <section className="rounded-3xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/5 md:p-12">
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/20 dark:text-blue-300">
                Vodafone
              </span>
              <span className="text-sm text-gray-600 dark:text-zinc-400">2021 — 2022</span>
            </div>
            <h2 className="text-3xl font-semibold text-black dark:text-white">
              Rebuilding a Data Warehouse for 35% Higher Availability
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-[1fr_1fr]">
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 font-semibold text-black dark:text-zinc-100">The Problem</h3>
                <p className="text-gray-700 dark:text-zinc-300">
                  Vodafone UK's data warehouse suffered from frequent failures during peak hours. ETL pipelines were fragile, manual RCAs took days, and the BI team had no visibility into data quality issues. Daily load success rate was ~85%.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-black dark:text-zinc-100">My Approach</h3>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
                  <li>✓ Analyzed pipeline bottlenecks using SQL Server Profiler</li>
                  <li>✓ Redesigned ETL workflows with Oracle Data Integrator (ODI)</li>
                  <li>✓ Implemented automated data quality checks at each stage</li>
                  <li>✓ Built PL/SQL procedures for root cause analysis</li>
                  <li>✓ Created 24/7 monitoring dashboards</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-black dark:text-zinc-100">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {["Oracle Data Integrator", "PL/SQL", "UNIX", "MS SQL Server", "Tableau"].map((tech) => (
                    <span key={tech} className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1 text-xs text-gray-800 dark:border-white/15 dark:bg-black/40 dark:text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-300 bg-gray-100 p-8 dark:border-white/10 dark:bg-black/40">
              <h3 className="mb-6 text-2xl font-semibold text-black dark:text-white">Results</h3>
              <div className="space-y-4">
                <div className="rounded-lg bg-green-100 p-4 dark:bg-green-500/10">
                  <p className="text-xs text-gray-600 dark:text-zinc-400">Availability Increase</p>
                  <p className="text-3xl font-bold text-green-700 dark:text-green-300">35.6%</p>
                  <p className="text-xs text-gray-500 dark:text-zinc-500">From 85% to 98%+ success rate</p>
                </div>
                <div className="rounded-lg bg-blue-100 p-4 dark:bg-blue-500/10">
                  <p className="text-xs text-gray-600 dark:text-zinc-400">RCA Time Reduction</p>
                  <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">26.5%</p>
                  <p className="text-xs text-gray-500 dark:text-zinc-500">From 48 hours to 4 hours</p>
                </div>
                <div className="rounded-lg bg-purple-100 p-4 dark:bg-purple-500/10">
                  <p className="text-xs text-gray-600 dark:text-zinc-400">Data Accuracy Improvement</p>
                  <p className="text-3xl font-bold text-purple-700 dark:text-purple-300">55.4%</p>
                  <p className="text-xs text-gray-500 dark:text-zinc-500">Fewer data validation errors</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
            <h3 className="mb-3 font-semibold text-black dark:text-zinc-100">Key Learnings</h3>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
              <li>• Proactive monitoring saves more time than reactive fixes</li>
              <li>• Modular ETL design allows faster iteration and debugging</li>
              <li>• Automating RCA analysis reduces operational burden significantly</li>
            </ul>
          </div>
        </section>

        {/* Case Study 2 */}
        <section className="rounded-3xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/5 md:p-12">
          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
                EXL Analytics
              </span>
              <span className="text-sm text-gray-600 dark:text-zinc-400">2022 — 2023</span>
            </div>
            <h2 className="text-3xl font-semibold text-black dark:text-white">
              ETL Automation for Multi-Client Banking Platform
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-[1fr_1fr]">
            <div className="space-y-6">
              <div>
                <h3 className="mb-2 font-semibold text-black dark:text-zinc-100">The Problem</h3>
                <p className="text-gray-700 dark:text-zinc-300">
                  Manual data extraction from 10+ credit bureaus for 2 major US banking clients. Each reconciliation took 15+ hours/week. Quality issues delayed client reports. Data inconsistencies caused audit failures.
                </p>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-black dark:text-zinc-100">My Approach</h3>
                <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
                  <li>✓ Built automated ETL workflows in Talend for bureau integrations</li>
                  <li>✓ Designed validation framework with 50+ data quality rules</li>
                  <li>✓ Created reconciliation reports in Tableau for real-time visibility</li>
                  <li>✓ Implemented retry logic for failed data pulls</li>
                  <li>✓ Documented data lineage for audit compliance</li>
                </ul>
              </div>

              <div>
                <h3 className="mb-2 font-semibold text-black dark:text-zinc-100">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {["Talend", "Python", "MS SQL Server", "Tableau", "Excel (VBA)"].map((tech) => (
                    <span key={tech} className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1 text-xs text-gray-800 dark:border-white/15 dark:bg-black/40 dark:text-zinc-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-300 bg-gray-100 p-8 dark:border-white/10 dark:bg-black/40">
              <h3 className="mb-6 text-2xl font-semibold text-black dark:text-white">Results</h3>
              <div className="space-y-4">
                <div className="rounded-lg bg-green-100 p-4 dark:bg-green-500/10">
                  <p className="text-xs text-gray-600 dark:text-zinc-400">Time Saved Weekly</p>
                  <p className="text-3xl font-bold text-green-700 dark:text-green-300">15+ hrs</p>
                  <p className="text-xs text-gray-500 dark:text-zinc-500">Fully automated from 100% manual</p>
                </div>
                <div className="rounded-lg bg-blue-100 p-4 dark:bg-blue-500/10">
                  <p className="text-xs text-gray-600 dark:text-zinc-400">Data Quality</p>
                  <p className="text-3xl font-bold text-blue-700 dark:text-blue-300">40% ↑</p>
                  <p className="text-xs text-gray-500 dark:text-zinc-500">Fewer audit findings</p>
                </div>
                <div className="rounded-lg bg-purple-100 p-4 dark:bg-purple-500/10">
                  <p className="text-xs text-gray-600 dark:text-zinc-400">Client Satisfaction</p>
                  <p className="text-3xl font-bold text-purple-700 dark:text-purple-300">98%</p>
                  <p className="text-xs text-gray-500 dark:text-zinc-500">On-time report delivery</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-white/5">
            <h3 className="mb-3 font-semibold text-black dark:text-zinc-100">Key Learnings</h3>
            <ul className="space-y-2 text-sm text-gray-700 dark:text-zinc-300">
              <li>• Automation ROI is highest for repetitive, manual processes</li>
              <li>• Built-in data validation prevents downstream audit issues</li>
              <li>• Transparent dashboards build client trust and reduce escalations</li>
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-10 dark:border-white/10 dark:bg-gradient-to-br dark:from-white/10 dark:to-transparent">
          <h2 className="mb-6 text-2xl font-semibold text-black dark:text-white">Ready to Discuss Your Project?</h2>
          <a
            href="/#contact"
            className="inline-block rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Let's Talk
          </a>
        </section>

        <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-600 dark:border-white/10 dark:text-zinc-500">
          <p>© 2026 Karan. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
