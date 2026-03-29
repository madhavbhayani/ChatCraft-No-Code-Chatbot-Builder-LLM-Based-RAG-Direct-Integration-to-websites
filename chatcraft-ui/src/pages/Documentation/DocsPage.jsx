import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Rocket,
  Puzzle,
  Globe,
  Settings,
  Workflow,
  ChevronRight,
  Code2,
} from "lucide-react";
import { isLoggedIn } from "../../utils/auth";

const topics = [
  {
    slug: "getting-started",
    icon: Rocket,
    title: "Getting Started",
    description: "Learn how to create your first chatbot project and get up and running in minutes.",
    summary:
      "Create your ChatCraft cloud account, start a project, connect your key settings, and validate everything with test chat in minutes.",
    sections: [
      {
        title: "Create Your Account",
        body: "Sign up or log in to ChatCraft Cloud using email or Sign in with Google. Google login is the fastest option because your account is created and verified in one flow.",
        bullets: [
          "Open login page: https://chatcraft.web.app/login",
          "Use Continue with Google to sign in instantly and skip manual password setup during first login.",
          "If you started with Google login, you can set or update your password later from Account settings.",
          "Open account settings: https://chatcraft.web.app/account",
          "Use project names that match your product or website brand.",
        ],
        image: {
          src: "/docs-screenshots/getting-started/image1.png",
          alt: "ChatCraft login screen with Google sign-in and email password options",
          caption: "ChatCraft login page with Google sign-in and email login options.",
        },
        endpoints: [
          "POST /api/v1/auth/register",
          "POST /api/v1/auth/login",
          "POST /api/v1/auth/google",
          "GET /api/v1/auth/me",
        ],
      },
      {
        title: "Create Your First Project",
        body: "From dashboard, create a chatbot project and initialize setup workflow.",
        bullets: [
          "Each project tracks its own knowledge base, customization, and deployment state.",
          "Project setup progress is maintained so users can continue later.",
        ],
        image: {
          src: "/docs-screenshots/getting-started/image2.png",
          alt: "ChatCraft dashboard create project screen",
          caption: "Create your first chatbot project from the dashboard.",
        },
        endpoints: ["POST /api/v1/projects/create", "POST /api/v1/projects", "POST /api/v1/console/status/{project_id}"],
      },
      {
        title: "Run a Quick Validation",
        body: "After setup basics, run test chat to validate answers before deploying publicly.",
        bullets: [
          "Ensure at least one content source is embedded.",
          "Verify fallback behavior and confidence flow in test chat.",
        ],
        endpoints: ["POST /api/v1/console/test-chat/{project_id}", "GET /api/v1/health"],
      },
      {
        title: "Forgot Password and OTP Verification",
        body: "If you forget your password, use the Forgot Password flow on login. ChatCraft sends an OTP to your registered email so you can verify identity and set a new password securely.",
        bullets: [
          "Use Forgot Password from the login page: https://chatcraft.web.app/login",
          "Enter the OTP received on your email and complete password reset.",
          "After reset, sign in again with your new password.",
        ],
      },
      {
        title: "Account Management and Data Deletion",
        body: "You can delete your account from Account settings. This permanently deletes your account, projects, and related chatbot data from the database.",
        bullets: [
          "Open account settings: https://chatcraft.web.app/account",
          "Account deletion is irreversible and deleted data cannot be recovered.",
          "Review active projects and exported information before deleting your account.",
        ],
      },
    ],
  },
  {
    slug: "integrations",
    icon: Puzzle,
    title: "Integrations",
    description: "Use the Setup Wizard to configure your project integration pipeline from API key to embedding generation.",
    summary:
      "Open Setup Wizard from Console, add your Gemini API key, run crawl and upload, then generate embeddings to make your knowledge base ready for retrieval.",
    sections: [
      {
        title: "Open Setup Wizard from Console",
        body: "From your project console, open Setup Wizard to complete the three integration steps required before production chatbot usage.",
        bullets: [
          "Setup Steps sequence in Console: API Key, Crawl & Upload, Generate Embeddings.",
          "This wizard configures your project knowledge pipeline end-to-end.",
        ],
      },
      {
        title: "Step 1: API Key",
        body: "Provide your Gemini API key. We need your Gemini API key to generate text embeddings. Your key is encrypted with AES-256.",
        bullets: [
          "Gemini API key is free and can be generated from Google AI Studio.",
          "Use Validate & Save Key to securely store the key for the project.",
        ],
        image: {
          src: "/docs-screenshots/integrations/image1.png",
          alt: "Setup Wizard Step 1 API key screen",
          caption: "Step 1 in Setup Wizard: add and validate your Gemini API key.",
        },
      },
      {
        title: "Step 2: Crawl & Upload",
        body: "Enter your main domain in example.com format, then click Discover to find subdomains and select what to crawl.",
        bullets: [
          "Enter only the main domain (for example, shopify.com). ChatCraft automatically discovers subdomains.",
          "Consent yourself for crawling before starting crawl operations.",
          "Wait while crawling runs and monitor live activity updates.",
          "If you have external data, upload it in Additional Files.",
          "Upload custom data files to enrich your chatbot's knowledge. Files are automatically chunked for best results.",
          "Supported formats: .txt, .md, .csv, .html (max 3MB each).",
        ],
        images: [
          {
            src: "/docs-screenshots/integrations/image2.png",
            alt: "Setup Wizard Step 2 subdomain discovery screen",
            caption: "Step 2: discover and select subdomains for crawling.",
          },
          {
            src: "/docs-screenshots/integrations/image3.png",
            alt: "Setup Wizard crawl progress live activity",
            caption: "Crawling in progress with live activity and crawl status.",
          },
        ],
      },
      {
        title: "Step 3: Generate Embeddings",
        body: "Generate embeddings to convert text chunks into vectors used during semantic retrieval and answer grounding.",
        bullets: [
          "What is embedding: Vector embeddings are numerical representations of data such as text, images, or audio, converted into vectors that capture semantic meaning.",
          "Semantically similar items are placed closer together in high-dimensional space, which improves retrieval quality.",
          "ChatCraft uses Google embedding model 001 for vector generation.",
          "Generated vectors are stored in the vector database and used for context-aware responses.",
          "During this step, Setup Wizard shows real-time embedding progress and job status.",
        ],
        image: {
          src: "/docs-screenshots/integrations/image4.png",
          alt: "Setup Wizard embedding generation progress",
          caption: "Step 3: embedding generation in progress.",
          optional: true,
          fallbackText: "Add image4.png to /public/docs-screenshots/integrations to display embedding progress screenshot.",
        },
      },
    ],
  },
  {
    slug: "rag-pipeline",
    icon: Workflow,
    title: "RAG Pipeline",
    description: "Understand exactly how ChatCraft ingests data, chunks it, stores vectors, retrieves context, and generates grounded answers.",
    summary:
      "The RAG pipeline converts your web and file content into searchable vectors, retrieves the best context for each question, and generates responses using your selected LLM model.",
    sections: [
      {
        title: "How the System Works (End-to-End)",
        body: "ChatCraft follows a Retrieval-Augmented Generation (RAG) flow: collect content, chunk content, embed chunks, retrieve top-matching chunks for a question, then generate an answer grounded in that retrieved context.",
        bullets: [
          "Ingestion: website crawl and file upload create project documents.",
          "Chunking: documents are split into semantic chunks with metadata.",
          "Embedding: each chunk is converted to a 768-dimensional vector using gemini-embedding-001.",
          "Retrieval: user query is embedded and matched against chunk vectors with similarity thresholding.",
          "Generation: top context chunks are sent to your selected LLM to produce a grounded response.",
          "Storage: each chat turn can be stored with session, confidence score, and fallback status for analytics.",
        ],
      },
      {
        title: "How Data Is Stored",
        body: "Data is stored in PostgreSQL with pgvector enabled. Raw source content and chunk metadata are stored alongside embeddings so retrieval remains traceable and explainable.",
        bullets: [
          "documents table: source_url, source_type (web/upload), title, raw_content, content_hash, status.",
          "chunks table: document_id, project_id, chunk_index, content, page_title, section_heading, chunk_type, word_count, embedding vector(768).",
          "embed_jobs and crawl_jobs tables: track async processing status and progress.",
          "conversations table: stores user_message, bot_answer, confidence, fallback, and session_id.",
          "Chunk embeddings are persisted in vector columns and searched using vector similarity at query time.",
        ],
      },
      {
        title: "How Chunks Are Made",
        body: "Chunking is semantic-first and optimized for retrieval quality. ChatCraft strips navigation noise, groups by heading, and enforces a minimum chunk size to avoid low-signal fragments.",
        bullets: [
          "Primary chunker uses SmartChunkText(title, text, 300, 40).",
          "Default target chunk size: up to 300 words per chunk.",
          "Default overlap: 40 words between adjacent split windows (for large paragraphs).",
          "Minimum chunk words: 50 by default (configurable via RAG_MIN_CHUNK_WORDS).",
          "If a paragraph exceeds max size, it is split by word boundaries with overlap while preserving headings.",
          "Uploaded file formats in setup wizard: .txt, .md, .csv, .html (max 3MB each).",
        ],
      },
      {
        title: "Which LLM Models Are Available",
        body: "Navigate to Console -> Project Settings -> LLM Models to select the generation model used for chat responses.",
        bullets: [
          "Gemini 2.5 Flash",
          "Gemini 2.0 Flash",
          "Gemma 3 12B",
          "Gemma 3 27B",
          "Embedding model for vectors is separate: gemini-embedding-001.",
        ],
        image: {
          src: "/docs-screenshots/rag/image1.png",
          alt: "Project Settings LLM Models screen",
          caption: "Console -> Project Settings -> LLM Models",
        },
      },
      {
        title: "How Chatting Works from User Side",
        body: "When a user sends a message from widget or test chat, ChatCraft runs retrieval first and generation second.",
        bullets: [
          "User sends question from website widget or test chat.",
          "Backend embeds the question using gemini-embedding-001 (RETRIEVAL_QUERY).",
          "Vector search runs on chunks with similarity threshold (default 0.60) and context limit (default 12 chunks).",
          "If vector hits are low, keyword fallback search is attempted.",
          "Top results are reranked with MMR for relevance plus diversity.",
          "Selected context is passed to chosen LLM with strict grounding instructions.",
          "Response is returned with inline source references, plus fallback behavior when no reliable context exists.",
        ],
      },
      {
        title: "Serve Context-Aware Responses (How RAG Works)",
        body: "This is the runtime flow used to produce grounded answers:",
        mermaid: [
          "flowchart TD",
          'A["User Message"] --> B["Embed Query (gemini-embedding-001)"]',
          'B --> C["Vector Search on chunks.embedding"]',
          'C --> D{"Enough Relevant Chunks?"}',
          'D -- "Yes" --> E["MMR Rerank + Build Context"]',
          'D -- "No" --> F["Keyword Fallback Search"]',
          'F --> E',
          'E --> G["Generate Answer with Selected LLM"]',
          'G --> H["Inline Source References"]',
          'H --> I["Return Stream/JSON Response"]',
          'I --> J["Store Conversation + Confidence"]',
        ].join("\n"),
        bullets: [
          "Retrieval grounds the answer in project data before generation.",
          "Context is truncated by project token budget to avoid prompt overflow.",
          "If no trustworthy context is found, fallback response logic is used.",
        ],
      },
    ],
  },
  {
    slug: "managing-your-chatbot",
    icon: Settings,
    title: "Managing Your Chatbot",
    description: "Configure settings, monitor conversations, and fine-tune your bot's behaviour.",
    summary:
      "Manage identity, behavior, customization, analytics, and project data lifecycle from one console.",
    sections: [
      {
        title: "Knowledge Base: Documents, Chunks, and Source Actions",
        body: "Knowledge Base gives you a searchable view of all project documents and chunks. Each document row includes quick actions so you can inspect content quality before chatbot responses are generated.",
        bullets: [
          "Top cards show total Documents, Chunks, Embedded chunks, and configured Website URLs.",
          "Documents tab shows title, source URL, type, word count, and embedding status.",
          "Action buttons let you: view full raw content, open chunk list for that document, copy content, and open the original source URL in a new tab.",
          "Chunks tab supports filtering by selected document, word count visibility, embedding status, copy action, and expandable preview.",
          "Use search to quickly find specific documents or chunk content.",
        ],
        image: {
          src: "/docs-screenshots/manage-console/image1.png",
          alt: "Knowledge Base table with document actions and chunk navigation",
          caption: "Knowledge Base: view documents, inspect chunks, copy content, and open original source URLs.",
        },
        endpoints: [
          "POST /api/v1/console/documents/{project_id}",
          "POST /api/v1/console/chunks/{project_id}",
        ],
      },
      {
        title: "Realtime Analytics and Test Chat",
        body: "Realtime Analytics helps you measure chatbot quality using session metrics and conversation-level confidence data. Use Test Chat alongside analytics to validate how the active LLM responds to your embedded knowledge.",
        bullets: [
          "Overview cards show Total Sessions, Average Confidence, Total Messages, and Fallback Messages.",
          "Chart widgets show Date-wise Sessions, Messages per Session, and Average Confidence per Session.",
          "Session Conversations panel lets you inspect full user and bot turns with confidence and source links.",
          "Fallback Distribution and average messages-per-session provide quick health checks.",
          "Open Test Chat from left navigation to run live prompts and verify response quality before deployment.",
        ],
        image: {
          src: "/docs-screenshots/manage-console/image2.png",
          alt: "Realtime analytics dashboard with confidence and session charts",
          caption: "Realtime Analytics: monitor confidence, sessions, fallback behavior, and full conversation history.",
        },
        endpoints: [
          "POST /api/v1/console/realtime-analytics/{project_id}",
          "POST /api/v1/console/test-chat/{project_id}",
        ],
      },
      {
        title: "Customization: Identity, Colors, Fonts, and Live Preview",
        body: "Customization controls your chatbot's visual identity across embedded websites. Changes are immediately visible in the Live Preview panel before you save.",
        bullets: [
          "Chatbot Name: set the display name used in widget greeting and header.",
          "Chatbot Icon: choose a built-in icon or upload your own icon (JPEG, JPG, PNG, SVG, WEBP; max 250KB).",
          "Theme Color: set primary accent color for user bubble and UI highlights.",
          "Font Colors: separately control user message text color and chatbot response text color.",
          "Font Selection: choose from 127+ Google free fonts with searchable picker.",
          "Live Preview: verify exact widget appearance before clicking Save Customization.",
        ],
        image: {
          src: "/docs-screenshots/manage-console/image3.png",
          alt: "Customization panel with chatbot name icon colors font and live preview",
          caption: "Customization panel: configure bot identity and styling with real-time preview.",
        },
        endpoints: [
          "POST /api/v1/console/customization/{project_id}",
          "PUT /api/v1/console/customization/{project_id}",
        ],
      },
      {
        title: "Project Settings -> Re-Integration (How It Works)",
        body: "Re-Integration refreshes your knowledge pipeline after website content changes. You can rotate API keys and rerun crawl or embedding stages without recreating the project.",
        bullets: [
          "Step 1: Update Gemini API Key. The new key is validated and replaces the existing key for future embedding jobs.",
          "Step 2: Re-Crawl Website. Fetches newly added or changed web pages into your documents dataset.",
          "Step 3: Embed Pending Data. Generates vectors only for chunks that do not yet have embeddings.",
          "Step 4: Re-Embed All Data. Clears existing embeddings and regenerates the full vector database from scratch.",
          "Recommended sequence after major site updates: Re-Crawl -> Embed Pending (or Re-Embed All when you need full rebuild).",
        ],
        image: {
          src: "/docs-screenshots/manage-console/image4.png",
          alt: "Project settings re integration with api key and pipeline actions",
          caption: "Project Settings -> Re-Integration: update key, re-crawl website, embed pending, or re-embed all.",
        },
        endpoints: [
          "POST /api/v1/console/api-key/{project_id}",
          "POST /api/v1/console/crawl/{project_id}",
          "POST /api/v1/console/embed/{project_id}",
          "POST /api/v1/console/re-embed/{project_id}",
        ],
      },
      {
        title: "Project Settings -> Chatbot Behavior",
        body: "Chatbot Behavior controls what users see when the model cannot answer from your knowledge base.",
        bullets: [
          "Enable or disable fallback response mode.",
          "Set a custom fallback message shown when retrieval confidence is insufficient.",
          "Add custom contact fields (email, phone, WhatsApp, support URL) to guide users to human help.",
          "Save Behavior Settings to apply the fallback policy for subsequent chats.",
        ],
        image: {
          src: "/docs-screenshots/manage-console/image5.png",
          alt: "Chatbot behavior settings for fallback response and contact details",
          caption: "Chatbot Behavior: define fallback response and contact details for unanswered queries.",
        },
        endpoints: ["PUT /api/v1/console/settings/behavior/{project_id}"],
      },
    ],
  },
  {
    slug: "deploying-to-websites",
    icon: Globe,
    title: "Deploying to Websites",
    description: "Embed your chatbot on any website with script tag or npm package.",
    summary:
      "Deploy your bot, generate integration snippets, and publish safely. Only deployed bots are available through public widget config.",
    sections: [
      {
        title: "Set Deployment State",
        body: "Switch project state from draft to deployed before publishing on external websites.",
        bullets: ["Draft projects are blocked from public embed usage.", "Deployment state can be toggled anytime from console."],
        endpoints: ["GET /api/v1/console/deploy/{project_id}", "POST /api/v1/console/deploy/{project_id}"],
      },
      {
        title: "Script Tag Embed",
        body: "Add the generated script before </body> on your target website.",
        code: `<script src="https://your-backend-domain/api/v1/embed/script.js?project_id=YOUR_PROJECT_ID" data-project-id="YOUR_PROJECT_ID" defer></script>`,
        endpoints: ["GET /api/v1/embed/script.js", "GET /api/v1/embed/config/{project_id}", "POST /api/v1/chat/{bot_token}"],
      },
      {
        title: "React and npm Websites",
        body: "Use chatcraft-bot package for React-based websites.",
        code: `npm install chatcraft-bot\n\nimport { ChatCraftBot } from "chatcraft-bot/react";\n\n<ChatCraftBot projectId="YOUR_PROJECT_ID" apiBase={import.meta.env.VITE_BACKEND_URL + "/api/v1"} />`,
        endpoints: ["GET /api/v1/embed/config/{project_id}", "POST /api/v1/chat/{bot_token}"],
      },
    ],
  },
];

function renderTextWithLinks(text) {
  if (typeof text !== "string") return text;

  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);

  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={`${part}-${idx}`}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-crimson hover:underline"
        >
          {part}
        </a>
      );
    }

    return <span key={`${part}-${idx}`}>{part}</span>;
  });
}

function DocImage({ image }) {
  const [failed, setFailed] = useState(false);

  if (!image) return null;

  if (failed && image.optional) {
    return <p className="text-xs text-muted">{image.fallbackText}</p>;
  }

  if (failed) return null;

  return (
    <figure className="space-y-2">
      <img
        src={image.src}
        alt={image.alt}
        className="w-full rounded-lg border border-light-rose"
        loading="lazy"
        onError={() => setFailed(true)}
      />
      {image.caption && <figcaption className="text-xs text-muted">{image.caption}</figcaption>}
    </figure>
  );
}

function MermaidDiagram({ chart }) {
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const renderDiagram = async () => {
      try {
        const mermaidModule = await import("mermaid");
        const mermaid = mermaidModule.default ?? mermaidModule;

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "neutral",
          fontFamily: "inherit",
          flowchart: { useMaxWidth: true, htmlLabels: true },
        });

        const diagramId = `chatcraft-mermaid-${Math.random().toString(36).slice(2)}`;
        const rendered = await mermaid.render(diagramId, chart);

        if (!cancelled) {
          setSvg(rendered.svg);
          setError("");
        }
      } catch (err) {
        if (!cancelled) {
          setError("Unable to render diagram preview. Showing Mermaid code instead.");
          setSvg("");
        }
      }
    };

    renderDiagram();

    return () => {
      cancelled = true;
    };
  }, [chart]);

  if (error) {
    return (
      <div className="rounded-lg border border-gray-200 bg-[#0B1020] p-4 overflow-x-auto space-y-3">
        <p className="text-xs text-amber-300">{error}</p>
        <pre className="text-xs text-[#F8FAFC] whitespace-pre-wrap break-all">{chart}</pre>
      </div>
    );
  }

  if (!svg) {
    return <div className="rounded-lg border border-light-rose bg-soft-white p-4 text-sm text-muted">Rendering diagram...</div>;
  }

  return (
    <div
      className="rounded-lg border border-light-rose bg-white p-3 overflow-x-auto [&_svg]:min-w-[680px] [&_svg]:w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export default function DocsPage() {
  const navigate = useNavigate();
  const { topicSlug } = useParams();

  const selectedTopic = useMemo(() => {
    return topics.find((topic) => topic.slug === topicSlug) || topics[0];
  }, [topicSlug]);

  useEffect(() => {
    if (!topicSlug) {
      navigate(`/docs/${topics[0].slug}`, { replace: true });
      return;
    }

    const isValid = topics.some((topic) => topic.slug === topicSlug);
    if (!isValid) {
      navigate(`/docs/${topics[0].slug}`, { replace: true });
    }
  }, [navigate, topicSlug]);

  return (
    <div className="min-h-screen bg-soft-white text-charcoal">
      {/* Top Bar */}
      <header className="border-b border-light-rose bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-muted hover:text-charcoal transition-colors text-sm font-medium cursor-pointer"
          >
            <ArrowLeft size={18} />
            Home
          </button>

          <h1 className="text-xl font-extrabold text-charcoal">
            Chat<span className="text-crimson">Craft</span>
          </h1>

          {isLoggedIn() ? (
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm font-semibold text-crimson hover:underline cursor-pointer"
            >
              Dashboard
            </button>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="text-sm font-semibold text-crimson hover:underline cursor-pointer"
            >
              Log in
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
          <aside className="bg-white border border-light-rose rounded-xl overflow-hidden lg:sticky lg:top-24">
            <div className="px-5 py-4 border-b border-light-rose bg-rose-50/40 flex items-center gap-2">
              <BookOpen size={16} className="text-crimson" />
              <p className="text-sm font-semibold">Documentation</p>
            </div>
            <nav className="p-2">
              {topics.map((topic) => {
                const Icon = topic.icon;
                const active = selectedTopic.slug === topic.slug;

                return (
                  <button
                    key={topic.slug}
                    type="button"
                    onClick={() => navigate(`/docs/${topic.slug}`)}
                    className={`w-full text-left px-3 py-3 rounded-lg transition border mb-1 cursor-pointer ${
                      active
                        ? "bg-charcoal text-white border-charcoal"
                        : "bg-white text-charcoal border-transparent hover:bg-rose-50/60"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <Icon size={22} className={active ? "text-white mt-0.5" : "text-crimson mt-0.5"} />
                      <div>
                        <p className="text-sm font-semibold leading-tight">{topic.title}</p>
                        <p className={`mt-1 text-xs leading-relaxed ${active ? "text-rose-100" : "text-muted"}`}>
                          {topic.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </nav>
          </aside>

          <section className="bg-white border border-light-rose rounded-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-light-rose bg-rose-50/40">
              <div className="flex items-center gap-2 text-xs text-muted mb-2">
                <span>Docs</span>
                <ChevronRight size={12} />
                <span>{selectedTopic.title}</span>
              </div>
              <h2 className="text-2xl font-extrabold text-charcoal">{selectedTopic.title}</h2>
              <p className="text-sm text-muted mt-2 leading-relaxed">{selectedTopic.summary}</p>
            </div>

            <div className="p-6 space-y-6">
              {selectedTopic.sections.map((section) => (
                <article key={section.title} className="border border-light-rose rounded-xl overflow-hidden">
                  <div className="px-5 py-3 border-b border-light-rose bg-soft-white flex items-center gap-2">
                    <Code2 size={14} className="text-crimson" />
                    <h3 className="text-sm font-semibold">{section.title}</h3>
                  </div>
                  <div className="p-5 space-y-4">
                    <p className="text-sm leading-relaxed text-charcoal/90">{renderTextWithLinks(section.body)}</p>

                    {Array.isArray(section.bullets) && section.bullets.length > 0 && (
                      <ul className="list-disc pl-5 text-sm text-charcoal/90 space-y-1">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>{renderTextWithLinks(bullet)}</li>
                        ))}
                      </ul>
                    )}

                    {section.mermaid && <MermaidDiagram chart={section.mermaid} />}

                    {section.code && !section.mermaid && (
                      <div className="rounded-lg border border-gray-200 bg-[#0B1020] p-4 overflow-x-auto">
                        <pre className="text-xs text-[#F8FAFC] whitespace-pre-wrap break-all">{section.code}</pre>
                      </div>
                    )}

                    {Array.isArray(section.images) && section.images.length > 0 && (
                      <div className="space-y-4">
                        {section.images.map((image, idx) => (
                          <DocImage key={`${image.src}-${idx}`} image={image} />
                        ))}
                      </div>
                    )}

                    {section.image && <DocImage image={section.image} />}

                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
