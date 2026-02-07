export default function FAQ() {
  const faqs = [
    {
      q: "What's your availability?",
      a: "Available immediately for full-time, contract, or freelance work. Flexible on start date and commitment level."
    },
    {
      q: "Are you open to remote roles?",
      a: "Yes! Preference for Dublin-based or remote roles. I have 3+ years remote experience and excellent async communication skills."
    },
    {
      q: "What's your experience level?",
      a: "4+ years in enterprise data engineering. Roles: Data Analyst Intern, Business Analyst, ETL Developer, Software Engineer. Experience ranges from data quality to full pipeline design."
    },
    {
      q: "Do you work with specific databases?",
      a: "Primarily MS SQL Server, Oracle, and Postgres. Comfortable learning new database systems quickly. Strong foundation in SQL fundamentals applies across all platforms."
    },
    {
      q: "What ETL tools do you know?",
      a: "Hands-on experience: Talend, Oracle Data Integrator (ODI), SSIS. Also comfortable learning new ETL platforms—the principles are transferable."
    },
    {
      q: "Can you handle legacy systems?",
      a: "Yes. I've worked with decades-old enterprise data warehouses. I understand technical debt and can refactor incrementally while maintaining data integrity."
    },
    {
      q: "Do you do code reviews?",
      a: "Yes. I provide constructive feedback on SQL, Python, and ETL workflows. I believe in mentoring and raising team standards together."
    },
    {
      q: "Are you open to contract roles?",
      a: "Absolutely. I prefer 3-6 month contracts to full-time roles currently. I'm also available for part-time or on-call support."
    },
    {
      q: "What's your typical response time?",
      a: "Within 24 hours for emails. I prioritize quick turnarounds on urgent issues and async collaboration."
    },
    {
      q: "Can you help with troubleshooting production issues?",
      a: "Yes. I've provided 3rd-level support to enterprise clients. I'm experienced in RCA, performance tuning, and 24/7 incident response."
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black dark:bg-zinc-950 dark:text-white">
      {/* Sticky Navigation */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-zinc-950/80">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 md:px-10">
          <a href="/" className="text-lg font-semibold">
            Karan
          </a>
          <div className="hidden flex-wrap gap-8 text-sm md:flex">
            <a href="/" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white">
              Home
            </a>
            <a href="/case-studies" className="text-gray-600 transition hover:text-black dark:text-zinc-400 dark:hover:text-white">
              Case Studies
            </a>
            <a href="/faq" className="font-semibold text-black transition hover:text-black dark:text-white dark:hover:text-white">
              FAQ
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

      <div className="mx-auto flex w-full max-w-4xl flex-col gap-12 px-6 py-12 md:px-10 lg:px-12">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-600 dark:text-zinc-400">FAQ</p>
          <h1 className="text-4xl font-semibold leading-tight text-black dark:text-white md:text-5xl">
            Questions Recruiters & Hiring Managers Often Ask
          </h1>
          <p className="text-lg text-gray-700 dark:text-zinc-300">
            Quick answers to help you understand my background, availability, and what I'm looking for.
          </p>
        </header>

        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <details key={idx} className="group rounded-2xl border border-gray-200 bg-gray-50 p-6 transition hover:bg-gray-100 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
              <summary className="flex cursor-pointer items-center justify-between text-lg font-semibold text-black dark:text-white">
                {faq.q}
                <span className="transition group-open:rotate-180">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                  </svg>
                </span>
              </summary>
              <p className="mt-4 text-gray-700 dark:text-zinc-300">{faq.a}</p>
            </details>
          ))}
        </div>

        <section className="rounded-3xl border border-green-300 bg-gradient-to-br from-green-100 to-green-50 p-10 dark:border-white/10 dark:bg-gradient-to-br dark:from-green-500/10 dark:to-transparent">
          <h2 className="mb-4 text-2xl font-semibold text-black dark:text-white">Didn't find your answer?</h2>
          <p className="mb-6 text-gray-700 dark:text-zinc-300">
            Reach out directly—I'm happy to discuss your specific needs or questions.
          </p>
          <a
            href="/#contact"
            className="inline-block rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
          >
            Get in Touch
          </a>
        </section>

        <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-600 dark:border-white/10 dark:text-zinc-500">
          <p>© 2026 Karan. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
