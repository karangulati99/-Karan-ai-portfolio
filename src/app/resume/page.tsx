const experience = [
  {
    company: "Broadridge Ireland",
    position: "Software Engineer — ETL Developer",
    location: "Dublin, Ireland",
    period: "Dec 2024 – Present",
    achievements: [
      "Built and optimized CI/CD pipelines to support product development and data integration processes for Broadridge Reference Data Product Suites.",
      "Developed complex SQL database objects (stored procedures, views, triggers, functions) using MS SQL Server for enterprise data platform.",
      "Developed SQL stored procedures and Groovy Scripts for unit/integration tests with Gradle and TeamCity.",
      "Worked with cross-functional teams (Development, QA, and DevOps) to deliver new features, bug/patch fixes, and product enhancements in Agile/Scrum environment.",
      "Provided 3rd-level support to clients by troubleshooting issues, writing T-SQL scripts, and managing vendor data mappings to ensure smooth product performance.",
    ],
  },
  {
    company: "Decision Analytics.ai",
    position: "Data Analyst Intern",
    location: "Dublin, Ireland",
    period: "May 2024 – August 2024",
    achievements: [
      "Designed a data-driven solution to automate database extraction and standardize 100+ Sales Tables using Python Libraries including NumPy, Pandas, Seaborn, SQL Alchemy, Pyodbc and Spacy.",
      "Utilized pre-trained NLP models to standardize column names, resulting in a 25.4% reduction in data processing time.",
      "Redesigned the database model and implemented SQL queries in Microsoft SQL Server to efficiently retrieve data from Microsoft's Adventure Works Database.",
    ],
  },
  {
    company: "EXL Analytics",
    position: "Business Analyst - Analytics",
    location: "Pune, India",
    period: "March 2022 – August 2023",
    achievements: [
      "Supported two major US-based banking and insurance clients in reporting and analytics for direct mail marketing campaigns, contributing to a 28.5% increase in campaign response rates.",
      "Collaborated with onshore data scientists to audit, validate, and quality check over 100 Credit and ITA risk models, enhancing model accuracy by 25%.",
      "Created Data Profiling Reports for Credit and ITA data sources from 10+ credit bureaus using advanced Excel functions.",
      "Developed campaign performance reports using SAS, Excel, and Tableau, improving reporting efficiency by 58.5%.",
    ],
  },
  {
    company: "Vodafone",
    position: "Graduate Engineer Trainee",
    location: "Pune, India",
    period: "July 2021 – March 2022",
    achievements: [
      "Managed end-to-end ETL operations for Vodafone UK & Global data warehouse using SQL programming for database development, data validation and reconciliation.",
      "Streamlined ETL pipelines using Oracle Data Integrator (ODI), PL/SQL and UNIX, increasing data availability by 35.6%.",
      "Developed root cause analysis (RCA) reports for data warehouse issues, reducing maintenance by 26.5% and increasing data accuracy by 55.4%.",
    ],
  },
  {
    company: "Ascent Techno Systems",
    position: "BI & ETL Developer Intern",
    location: "Pune, India",
    period: "January 2020 – June 2020",
    achievements: [
      "Created SQL queries in Oracle SQL Developer to support data extraction, transformation, and loading processes, increasing data retrieval rate by 65.4%.",
      "Implemented a data migration flow for an automotive client using Talend Open Studios ETL.",
      "Developed data-driven strategies by creating reports and KPI dashboards in Tableau, increasing customer retention rate by 25%.",
    ],
  },
];

const skills = {
  "Programming Languages & Frameworks": [
    "SQL",
    "Python",
    "Java",
    "SAS Base",
    "Git",
    "Bash Shell Scripting",
  ],
  "Technical Tools": [
    "Talend ETL",
    "Oracle Data Integrator",
    "Microsoft SQL Server",
    "SAS Enterprise",
    "Tableau",
    "Power BI",
    "Excel",
  ],
  "SDLC & Methodologies": ["Agile", "Scrum", "ITIL"],
  "Certifications": [
    "Tableau Desktop Specialist",
    "Google Cloud Program",
    "SAP Business by Design",
  ],
};

const education = [
  {
    degree: "MSc Business Analytics",
    university: "University College Dublin",
    grade: "2.1",
    period: "September 2023 – August 2024",
    location: "Dublin, Ireland",
  },
  {
    degree: "B. Tech Information Technology",
    university: "Symbiosis International University",
    grade: "1.1",
    period: "July 2017 – July 2021",
    location: "Pune, India",
  },
];

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-white text-black dark:bg-zinc-950 dark:text-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16 md:px-10">
        <header className="space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-gray-600 dark:text-zinc-400">
            Resume
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-black dark:text-white md:text-5xl">
            Karan Gulati
          </h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-700 dark:text-zinc-300">
            <a href="mailto:gulatikaran99@gmail.com" className="hover:text-black dark:hover:text-white">
              gulatikaran99@gmail.com
            </a>
            <span>+353 89-2087016</span>
            <span>Dublin, Ireland</span>
          </div>
        </header>

        <section className="grid gap-6 rounded-3xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold text-black dark:text-white">Professional Summary</h2>
          <ul className="space-y-2 text-gray-700 dark:text-zinc-300">
            <li>
              <strong>Experience:</strong> Liaised with multiple MNCs including
              EXL Analytics and Vodafone.
            </li>
            <li>
              <strong>Client Engagement:</strong> Provided Data Analytics and ETL
              Production Support to financial clients across the US and UK.
            </li>
            <li>
              <strong>Technical Skills:</strong> Proficient in SQL (T-SQL
              Procedures and Views), Python, Excel, and Tableau.
            </li>
            <li>
              <strong>ETL Knowledge:</strong> Expertise in designing, managing
              and supporting ETL pipelines using Talend and Oracle Data
              Integrator.
            </li>
          </ul>
        </section>

        <section className="grid gap-6 rounded-3xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold text-black dark:text-white">Work Experience</h2>
          <div className="space-y-8">
            {experience.map((job, idx) => (
              <div key={idx} className="border-l-2 border-gray-300 pl-6 dark:border-white/10">
                <div className="mb-3">
                  <h3 className="text-lg font-semibold text-black dark:text-white">
                    {job.position}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-zinc-400">
                    {job.company} • {job.location}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-zinc-500">{job.period}</p>
                </div>
                <ul className="space-y-2">
                  {job.achievements.map((achievement, aidx) => (
                    <li key={aidx} className="text-sm text-gray-700 dark:text-zinc-300">
                      • {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold text-black dark:text-white">Education</h2>
          <div className="space-y-6">
            {education.map((edu, idx) => (
              <div key={idx} className="border-l-2 border-gray-300 pl-6 dark:border-white/10">
                <h3 className="text-lg font-semibold text-black dark:text-white">
                  {edu.degree}
                </h3>
                <p className="text-sm text-gray-600 dark:text-zinc-400">
                  {edu.university} • {edu.location}
                </p>
                <p className="text-xs text-gray-500 dark:text-zinc-500">{edu.period}</p>
                <p className="text-sm text-gray-700 dark:text-zinc-300">Grade: {edu.grade}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-gray-200 bg-gray-50 p-8 dark:border-white/10 dark:bg-white/5">
          <h2 className="text-2xl font-semibold text-black dark:text-white">Skills & Certifications</h2>
          <div className="space-y-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h3 className="mb-3 font-semibold text-gray-900 dark:text-zinc-200">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-gray-300 bg-gray-100 px-3 py-1 text-sm text-gray-800 dark:border-white/15 dark:bg-black/40 dark:text-zinc-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 rounded-3xl border border-gray-200 bg-gradient-to-br from-blue-50 to-white p-8 dark:border-white/10 dark:bg-gradient-to-br dark:from-white/10 dark:to-transparent">
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="mb-2 text-2xl font-semibold text-black dark:text-white">Full Resume PDF</h2>
              <p className="text-gray-700 dark:text-zinc-300">
                For complete details, qualifications, and recommendations, download the PDF below.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                className="rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200"
                href="/resume.pdf"
                download="Karan_Gulati_Resume.pdf"
              >
                Download Resume
              </a>
              <a
                className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-black transition hover:border-gray-600 dark:border-white/20 dark:text-white dark:hover:border-white/60"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View in Browser
              </a>
            </div>
          </div>
        </section>

        <footer className="border-t border-gray-200 py-8 text-center text-sm text-gray-600 dark:border-white/10 dark:text-zinc-500">
          <p>© 2026 Karan Gulati. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
