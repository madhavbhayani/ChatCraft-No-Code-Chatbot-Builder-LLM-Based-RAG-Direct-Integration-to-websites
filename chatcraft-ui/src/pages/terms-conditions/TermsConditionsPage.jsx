import { AlertTriangle, ArrowLeft, ExternalLink, Mail, Scale } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const LAST_UPDATED = "29 March 2026";
const CONTACT_EMAIL = "madhavbhayani21@gmail.com";
const GITHUB_REPO_URL =
  "https://github.com/madhavbhayani/ChatCraft-No-Code-Chatbot-Builder-LLM-Based-RAG-Direct-Integration-to-websites";
const NPM_PACKAGE_URL = "https://www.npmjs.com/package/chatcraft-bot";

export default function TermsConditionsPage() {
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
            Terms & <span className="text-crimson">Conditions</span>
          </h1>
          <span className="text-xs text-muted">Last updated: {LAST_UPDATED}</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <section className="bg-white border border-light-rose rounded-2xl p-6 md:p-8 space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-crimson bg-rose-50 px-3 py-1 rounded-full">
              <Scale size={13} />
              ChatCraft Learning Project Terms
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-charcoal">Terms and Conditions</h2>
            <p className="text-sm text-muted leading-relaxed">
              ChatCraft is a learning project by Madhav Bhayani. By using this platform, you agree to these terms.
              If you do not agree, please do not use the service.
            </p>
          </div>

          <TermsSection title="1. Learning Project Disclaimer">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>This platform is developed for learning and experimentation purposes.</li>
              <li>Availability, stability, and data durability are not guaranteed.</li>
              <li>Data may be lost or service behavior may change during updates.</li>
              <li>Please do not rely on ChatCraft for critical production operations.</li>
            </ul>
          </TermsSection>

          <TermsSection title="2. API Keys and User Risk">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>You are responsible for the API keys and credentials you provide.</li>
              <li>Use of your Gemini API key is at your own risk and cost responsibility.</li>
              <li>You must ensure your API key usage complies with the provider's own terms and billing policies.</li>
              <li>Do not submit credentials that you are not authorized to use.</li>
            </ul>
          </TermsSection>

          <TermsSection title="3. Data Usage and Platform Operations">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>
                You grant ChatCraft permission to crawl URLs/subdomains you submit and process uploaded files to build chatbot
                knowledge.
              </li>
              <li>Platform operations may read, transform, filter, and update crawled/uploaded data.</li>
              <li>Do not submit illegal, harmful, or unauthorized content.</li>
            </ul>
          </TermsSection>

          <TermsSection title="4. Third-Party Services and Data Storage">
            <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
              <li>We use third-party infrastructure providers to run storage and hosting.</li>
              <li>We do not intentionally share your data for sale or ads.</li>
              <li>Third-party providers may process data only as required to provide the service.</li>
            </ul>
          </TermsSection>

          <TermsSection title="5. Open Source, MIT License, and Package Distribution">
            <div className="space-y-2 text-sm text-charcoal/90">
              <p>ChatCraft is open source and distributed under the MIT License.</p>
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
          </TermsSection>

          <TermsSection title="6. Limitation of Liability">
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <p className="font-semibold inline-flex items-center gap-2 mb-1">
                <AlertTriangle size={14} />
                Important
              </p>
              <p>
                ChatCraft is provided "as is" without warranties. The project owner is not liable for direct or indirect
                losses, including data loss, downtime, billing impact from API usage, or business interruption.
              </p>
            </div>
          </TermsSection>

          <TermsSection title="7. Disputes, Communication, and Custom Platform Requests">
            <div className="space-y-3 text-sm text-charcoal/90">
              <p>
                For disputes, support, or feedback, contact via email or the contact section.
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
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
              <p>
                If you like this project and need reliability, contact us for custom platform development tailored for production usage.
              </p>
            </div>
          </TermsSection>
        </section>
      </main>
    </div>
  );
}

function TermsSection({ title, children }) {
  return (
    <section className="space-y-2">
      <h3 className="text-base md:text-lg font-bold text-charcoal">{title}</h3>
      {children}
    </section>
  );
}
