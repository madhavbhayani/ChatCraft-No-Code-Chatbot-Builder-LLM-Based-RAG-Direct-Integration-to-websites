import { ArrowLeft, ExternalLink, Mail, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const LAST_UPDATED = "29 March 2026";
const CONTACT_EMAIL = "madhavbhayani21@gmail.com";
const GITHUB_REPO_URL =
  "https://github.com/madhavbhayani/ChatCraft-No-Code-Chatbot-Builder-LLM-Based-RAG-Direct-Integration-to-websites";
const NPM_PACKAGE_URL = "https://www.npmjs.com/package/chatcraft-bot";

export default function PrivacyPolicyPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-soft-white text-charcoal">
      <header className="border-b border-light-rose bg-white sticky top-0 z-40">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted hover:text-charcoal transition-colors text-sm font-medium cursor-pointer"
          >
            <ArrowLeft size={18} />
            Back to Home
          </button>
          <h1 className="text-lg font-extrabold text-charcoal">
            Privacy <span className="text-crimson">Policy</span>
          </h1>
          <span className="text-xs text-muted">Last updated: {LAST_UPDATED}</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <section className="bg-white border border-light-rose rounded-2xl p-6 md:p-8 space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-crimson bg-rose-50 px-3 py-1 rounded-full">
              <ShieldCheck size={13} />
              ChatCraft Learning Project Policy
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-charcoal">Privacy Policy</h2>
            <p className="text-sm text-muted leading-relaxed">
              ChatCraft is a learning project by Madhav Bhayani. This page explains what data is collected, how it is used,
              and what limitations apply while using this project.
            </p>
          </div>

          <PolicySection title="1. Data We Collect">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>Google account details when used for sign-in: Google ID, Google name, and email address.</li>
              <li>Account data needed for login and identity management in our database.</li>
              <li>Website URLs and discovered subdomain URLs you provide for chatbot knowledge ingestion.</li>
              <li>Uploaded files you add for chatbot training (for supported formats).</li>
              <li>Project and chatbot setup data such as customization and behavior settings.</li>
              <li>Conversation and analytics-related data used to show confidence and usage trends.</li>
            </ul>
          </PolicySection>

          <PolicySection title="2. How We Use and Process Data">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>Store your project information so your setup is remembered for future use.</li>
              <li>Crawl website content from provided domains/subdomains to build chatbot knowledge.</li>
              <li>Filter and transform crawled/uploaded data into chunks for retrieval and response generation.</li>
              <li>Read and modify your uploaded/crawled data as part of indexing, chunking, embedding, and updates.</li>
              <li>Allow re-crawling and re-embedding operations when you trigger those actions.</li>
            </ul>
          </PolicySection>

          <PolicySection title="3. API Key Handling and Security">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>Your Gemini API key is stored in encrypted form in the database.</li>
              <li>ChatCraft does not display your plaintext API key in the interface after save.</li>
              <li>Even as project maintainers, we do not intentionally expose or share API keys.</li>
            </ul>
          </PolicySection>

          <PolicySection title="4. Data Sharing and Third-Party Providers">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>We do not sell or share your project data for marketing purposes.</li>
              <li>
                We may use third-party infrastructure providers (for example, database/hosting providers) only to operate the
                platform.
              </li>
              <li>Your data may be processed by these providers as required for storage and service operation.</li>
            </ul>
          </PolicySection>

          <PolicySection title="5. Project Nature and Reliability Notice">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>This is a learning project by Madhav Bhayani and is not guaranteed production-grade infrastructure.</li>
              <li>Data can be lost, delayed, or corrupted due to bugs, provider issues, or experimental changes.</li>
              <li>Please do not rely on this project for mission-critical workloads.</li>
              <li>If you like the concept, contact us for custom platform development for production use.</li>
            </ul>
          </PolicySection>

          <PolicySection title="6. Open Source, License, and Communication">
            <div className="space-y-2 text-sm text-charcoal/90">
              <p>ChatCraft is open source and released under the MIT License.</p>
              <p>
                GitHub Repository:{" "}
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-crimson hover:underline inline-flex items-center gap-1"
                >
                  View source <ExternalLink size={12} />
                </a>
              </p>
              <p>
                NPM Package:{" "}
                <a
                  href={NPM_PACKAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-crimson hover:underline inline-flex items-center gap-1"
                >
                  chatcraft-bot <ExternalLink size={12} />
                </a>
              </p>
            </div>
          </PolicySection>

          <PolicySection title="7. Disputes and Contact">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 text-sm">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-charcoal text-white hover:bg-charcoal/90 transition"
              >
                <Mail size={14} />
                {CONTACT_EMAIL}
              </a>
              <Link
                to="/#feedback"
                className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-light-rose text-charcoal hover:bg-rose-50 transition"
              >
                Go to Contact Section
              </Link>
            </div>
          </PolicySection>
        </section>
      </main>
    </div>
  );
}

function PolicySection({ title, children }) {
  return (
    <section className="space-y-2">
      <h3 className="text-base md:text-lg font-bold text-charcoal">{title}</h3>
      {children}
    </section>
  );
}
