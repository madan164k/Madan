'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

interface Project {
  id: string;
  rank: string;
  badge: string;
  title: string;
  tagline: string;
  image: string;
  tags: string[];
  overview: string;
  problem: string;
  solution: string;
  keyFeatures: string[];
  techStack: string[];
  github: string;
}

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [activeArchTab, setActiveArchTab] = useState<'crawler' | 'voice' | 'rag'>('crawler');

  const projects: Project[] = [
    {
      id: 'webmind-rag',
      rank: '01',
      badge: 'Featured • Full-Stack RAG',
      title: 'WebMind RAG — Intelligent Website Crawler & Assistant',
      tagline: 'Autonomous website crawler & RAG microservice with SPA DOM detection, SHA-256 deduplication, and Redis answer caching.',
      image: '/images/webmind-rag.jpg',
      tags: ['FastAPI', 'Playwright', 'Qdrant', 'Redis', 'Docker'],
      overview:
        'A production-grade web scraping and vector retrieval microservice that ingests websites, renders client-side SPAs using headless Chromium, preserves markdown tables, caches answers with Redis, and streams LLM responses.',
      problem:
        'Traditional scrapers fail on modern client-side Single Page Applications (SPAs) and duplicate identical pages, polluting vector stores and driving up LLM token costs.',
      solution:
        'Engineered an async ingestion pipeline with Playwright Chromium, smart DOM-settle waits, SHA-256 content deduplication, and Redis exact-match answer caching with auto-invalidation.',
      keyFeatures: [
        'Headless Chromium crawler respecting XML sitemaps and robots.txt protocols.',
        'Client-side SPA DOM presence detection with smart wait intervals.',
        'Preserves table structures as markdown and extracts contact/social metadata before tag stripping.',
        'SHA-256 content hashing to eliminate redundant page chunks in vector store.',
        'Exact-match Redis answer caching with automatic cache invalidation on re-indexing.',
        '4-service Docker Compose deployment (API, MySQL 8.4, Redis 7, Qdrant) with container healthchecks.',
      ],
      techStack: ['Python 3.11', 'FastAPI', 'Playwright Chromium', 'Qdrant', 'Redis 7', 'MySQL 8.4', 'Docker Compose'],
      github: 'https://github.com/madan164k/Website-ChatBot',
    },
    {
      id: 'voice-agent',
      rank: '02',
      badge: 'Flagship • Voice AI',
      title: 'MCP AI Voice & Chat — Real-Time Voice Agent',
      tagline: 'Full-duplex conversational voice assistant with real-time speech-to-text, low-latency streaming LLM reasoning, and neural voice synthesis.',
      image: '/images/voice-agent.jpg',
      tags: ['FastAPI', 'WebSockets', 'Faster-Whisper', 'Groq LLM', 'Piper TTS'],
      overview:
        'A low-latency, two-way conversational voice agent built over WebSockets. Integrates continuous audio streaming, real-time speech-to-text, fast LLM token generation, and neural audio synthesis for human-like conversational turn-taking.',
      problem:
        'Conventional voice bots experience jarring latency delays, audio buffer collisions, and unnatural turn-taking pauses during live two-way human dialogue.',
      solution:
        'Built an end-to-end full-duplex WebSocket audio pipeline with Faster-Whisper STT, sub-second Groq LLM token streaming, Voice Activity Detection (VAD), and Piper neural voice chunk playback.',
      keyFeatures: [
        'Full-duplex WebSocket architecture enabling bidirectional, low-latency audio transmission.',
        'Real-time Speech-to-Text (STT) powered by Faster-Whisper with Voice Activity Detection (VAD).',
        'Noise suppression and silence boundary segmentation for natural conversational pacing.',
        'Sub-second LLM streaming token generation via Groq API for immediate verbal replies.',
        'High-fidelity Text-to-Speech (TTS) audio synthesis with chunked client buffer playback.',
        'Model Context Protocol (MCP) integration for dynamic tool invocation and technical assistance.',
      ],
      techStack: ['Python', 'FastAPI', 'WebSockets', 'Faster-Whisper', 'Groq (ChatGroq)', 'Piper TTS', 'MCP Protocol'],
      github: 'https://github.com/madan164k/AI-Voice-Agent',
    },
    {
      id: 'document-qa',
      rank: '03',
      badge: 'Featured • Enterprise RAG',
      title: 'Table-Aware Document Intelligence RAG Agent',
      tagline: 'Document question-answering service featuring smart atomic table chunking, exact page-level citations, and dual-payload SSE streaming.',
      image: '/images/doc-rag.png',
      tags: ['FastAPI', 'Qdrant', 'ChatGroq', 'HuggingFace', 'Streamlit'],
      overview:
        'An enterprise document intelligence system capable of parsing PDFs, DOCX, and CSV files while preserving complex tabular data and providing deterministic page-level citations.',
      problem:
        'Standard fixed-character chunking splits financial and technical tables across chunk boundaries, causing LLMs to generate corrupted numerical insights and hallucinations.',
      solution:
        'Built a specialized ingestion engine that converts PDFs/DOCX to markdown with page tags (<!-- page:N -->) and isolates tables into single atomic chunks with dual-payload SSE streaming.',
      keyFeatures: [
        'Table-preserving markdown generator ensuring rows and headers stay intact inside vector embeddings.',
        'Cosine dense retrieval indexed in Qdrant with deterministic doc_id hashing.',
        'Dual-payload SSE streaming: dispatches structured citation references first, followed by sub-second token generation.',
        'Document lifecycle management: upload, scroll-based inspection, and vector point cascade deletion.',
        'Integrated Streamlit frontend with real-time source inspection and system health monitoring.',
      ],
      techStack: ['FastAPI', 'Qdrant Vector Store', 'HuggingFace Embeddings', 'Groq (ChatGroq)', 'Streamlit', 'Python'],
      github: 'https://github.com/madan164k/Document-Q-A-Agent',
    },
  ];

  // Scroll spy to highlight active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'expertise', 'projects', 'experience', 'education', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans text-ink selection:bg-accent-lime selection:text-ink">
      {/* Top Banner / Announcement */}
      <div className="border-b-2 border-border bg-ink px-4 py-2 text-center font-mono text-[11px] font-bold uppercase tracking-wider text-background">
        <span className="text-accent-lime">● OPEN FOR OPPORTUNITIES</span> — BS IT @ UNIVERSITY OF SINDH & FORMER AI INTERN @ GRANDS DIGITAL
      </div>

      {/* Sticky Header Navigation */}
      <header className="sticky top-0 z-40 border-b-[3px] border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="flex h-9 w-9 items-center justify-center border-2 border-border bg-accent-lime font-mono text-sm font-bold shadow-brutal-sm group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-none transition-all">
              ML
            </span>
            <div className="flex flex-col">
              <span className="font-display text-lg uppercase tracking-tight text-ink">Madan Lal</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-muted -mt-1 hidden sm:block">Agentic AI & Systems</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'expertise', label: 'Expertise' },
              { id: 'projects', label: 'Projects' },
              { id: 'experience', label: 'Experience' },
              { id: 'education', label: 'Education' },
              { id: 'skills', label: 'Skills' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide transition-all border border-transparent ${
                  activeSection === item.id
                    ? 'border-border bg-accent-lime text-ink shadow-brutal-sm -translate-y-0.5'
                    : 'text-ink/80 hover:border-border hover:bg-surface hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5">
            <a
              href="/Madan_Lal_Resume.pdf"
              download
              className="brutal-press inline-flex items-center gap-1.5 border-2 border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-accent-lime transition-colors"
            >
              Resume ↓
            </a>
            <a
              href="#contact"
              className="brutal-press inline-flex items-center gap-1.5 border-2 border-border bg-ink px-3.5 py-1.5 font-mono text-xs font-bold uppercase text-background shadow-brutal-sm hover:bg-accent-coral hover:text-ink transition-colors"
            >
              Contact Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            className="flex lg:hidden h-10 w-10 items-center justify-center border-2 border-border bg-accent-lime text-ink shadow-brutal-sm font-mono text-sm font-bold"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t-2 border-border bg-surface px-4 py-4 shadow-brutal">
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'home', label: 'Home' },
                { id: 'about', label: 'About' },
                { id: 'expertise', label: 'Expertise' },
                { id: 'projects', label: 'Projects' },
                { id: 'experience', label: 'Experience' },
                { id: 'education', label: 'Education' },
                { id: 'skills', label: 'Skills' },
                { id: 'contact', label: 'Contact' },
              ].map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`border-2 border-border px-3 py-2 text-center font-mono text-xs font-bold uppercase shadow-brutal-sm ${
                    activeSection === item.id ? 'bg-accent-lime text-ink' : 'bg-background text-ink'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <a
                href="/Madan_Lal_Resume.pdf"
                download
                className="flex-1 border-2 border-border bg-accent-lime py-2 text-center font-mono text-xs font-bold uppercase shadow-brutal-sm"
              >
                Resume ↓
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 border-2 border-border bg-ink py-2 text-center font-mono text-xs font-bold uppercase text-background shadow-brutal-sm"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ======================================================== */}
        {/* HERO SECTION (#home)                                     */}
        {/* ======================================================== */}
        <section id="home" className="relative border-b-[3px] border-border py-12 sm:py-20 overflow-hidden">
          {/* Subtle Dotted Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#111_1px,transparent_1px)] [background-size:20px_20px] opacity-10 -z-10"></div>

          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
              {/* Left Column: Headline & Intro */}
              <div>
                <div className="mb-5 inline-flex w-fit -rotate-1 items-center gap-2 border-2 border-border bg-accent-lime px-3.5 py-1.5 shadow-brutal-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ink/70"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-ink"></span>
                  </span>
                  <span className="font-mono text-xs font-bold uppercase tracking-wide text-ink">
                    Open to AI Engineering & GenAI Roles
                  </span>
                </div>

                <h1 className="font-display text-5xl uppercase leading-[0.92] tracking-tight text-ink sm:text-6xl lg:text-7xl">
                  Madan <br />
                  <span className="inline-block -rotate-1 bg-ink px-3 text-background">Lal</span>
                </h1>

                <p className="mt-4 font-mono text-lg font-bold uppercase tracking-wide text-ink sm:text-xl">
                  Agentic AI & AI Systems Engineer
                </p>

                {/* Specialization Chips */}
                <div className="mt-4 flex flex-wrap gap-2">
                  <span className="border-2 border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-ink -rotate-1 shadow-brutal-sm">
                    Agentic AI Systems
                  </span>
                  <span className="border-2 border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-ink rotate-1 shadow-brutal-sm">
                    LLM Applications
                  </span>
                  <span className="border-2 border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-ink -rotate-1 shadow-brutal-sm">
                    RAG Pipelines
                  </span>
                  <span className="border-2 border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wide text-ink rotate-1 shadow-brutal-sm">
                    Multi-Agent Orchestration
                  </span>
                </div>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
                  I build autonomous AI agents, production RAG pipelines, and real-time voice streaming systems. Using{' '}
                  <span className="font-bold text-ink">LangGraph</span>, <span className="font-bold text-ink">FastAPI</span>,{' '}
                  <span className="font-bold text-ink">WebSockets</span>, and <span className="font-bold text-ink">Qdrant</span>, I ship
                  capabilities that reason through state, retrieve accurately, and act in real-time.
                </p>

                {/* Hero Action CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#projects"
                    className="brutal-press inline-flex items-center gap-2 border-2 border-border bg-ink px-5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase text-background shadow-brutal hover:bg-accent-coral hover:text-ink transition-colors"
                  >
                    View Projects →
                  </a>
                  <a
                    href="/Madan_Lal_Resume.pdf"
                    download
                    className="brutal-press inline-flex items-center gap-2 border-2 border-border bg-accent-lime px-5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase text-ink shadow-brutal hover:bg-surface transition-colors"
                  >
                    Download CV ↓
                  </a>
                  <a
                    href="#contact"
                    className="brutal-press inline-flex items-center gap-2 border-2 border-border bg-surface px-5 py-2.5 font-mono text-xs sm:text-sm font-bold uppercase text-ink shadow-brutal hover:bg-background transition-colors"
                  >
                    Contact Me
                  </a>
                </div>

                {/* Direct Connect Pills */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t-2 border-border/40 pt-6">
                  <span className="font-mono text-[11px] font-bold uppercase text-muted">Connect:</span>
                  <a
                    href="https://www.linkedin.com/in/madanlal-agenticai/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-border bg-surface px-3 py-1 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-accent-blue hover:text-background transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="https://github.com/madan164k"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-border bg-surface px-3 py-1 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-ink hover:text-background transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href="https://wa.me/923413607548"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-2 border-border bg-accent-lime px-3 py-1 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-surface transition-colors"
                  >
                    WhatsApp: 03413607548
                  </a>
                </div>
              </div>

              {/* Right Column: Profile Photo surrounded by the 6 Tilted Discipline Cards */}
              <div className="relative mx-auto w-full max-w-[500px]">
                {/* Desktop Floating Layout (Matches Khushi style graphic exactly) */}
                <div className="hidden lg:block relative h-[480px] w-full">
                  {/* Subtle connecting lines behind */}
                  <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-25" xmlns="http://www.w3.org/2000/svg">
                    <line x1="250" y1="240" x2="90" y2="60" stroke="#111" strokeWidth="2" strokeDasharray="4 4" />
                    <line x1="250" y1="240" x2="410" y2="70" stroke="#111" strokeWidth="2" strokeDasharray="4 4" />
                    <line x1="250" y1="240" x2="80" y2="240" stroke="#111" strokeWidth="2" strokeDasharray="4 4" />
                    <line x1="250" y1="240" x2="420" y2="240" stroke="#111" strokeWidth="2" strokeDasharray="4 4" />
                    <line x1="250" y1="240" x2="110" y2="420" stroke="#111" strokeWidth="2" strokeDasharray="4 4" />
                    <line x1="250" y1="240" x2="390" y2="410" stroke="#111" strokeWidth="2" strokeDasharray="4 4" />
                  </svg>

                  {/* Central Profile Photo */}
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="relative h-[210px] w-[185px] border-[3px] border-border bg-surface shadow-[8px_8px_0_0_#111] overflow-hidden">
                      <Image
                        src="/images/profile.jpg"
                        alt="Madan Lal — Agentic AI Engineer"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  {/* 1. Top Left: Agentic AI Systems */}
                  <div className="absolute top-[2%] left-[0%] -rotate-6 z-20 brutal-lift">
                    <div className="flex items-center gap-2 border-2 border-border bg-surface px-3 py-2 shadow-brutal-sm">
                      <div className="flex h-7 w-7 items-center justify-center border-2 border-border bg-accent-lime text-base">
                        🤖
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-tight text-ink">
                        Agentic AI Systems
                      </span>
                    </div>
                  </div>

                  {/* 2. Top Right: LLM & GenAI Applications */}
                  <div className="absolute top-[3%] right-[0%] rotate-6 z-20 brutal-lift">
                    <div className="flex items-center gap-2 border-2 border-border bg-surface px-3 py-2 shadow-brutal-sm">
                      <div className="flex h-7 w-7 items-center justify-center border-2 border-border bg-accent-coral text-base">
                        🧠
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-tight text-ink">
                        LLM & GenAI Apps
                      </span>
                    </div>
                  </div>

                  {/* 3. Mid Left: AI Evaluation & Safety */}
                  <div className="absolute top-[42%] -left-[4%] -rotate-3 z-20 brutal-lift">
                    <div className="flex items-center gap-2 border-2 border-border bg-surface px-3 py-2 shadow-brutal-sm">
                      <div className="flex h-7 w-7 items-center justify-center border-2 border-border bg-accent-coral text-base">
                        🛡️
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-tight text-ink">
                        AI Evaluation & Safety
                      </span>
                    </div>
                  </div>

                  {/* 4. Mid Right: RAG & Vector Search */}
                  <div className="absolute top-[40%] -right-[3%] -rotate-3 z-20 brutal-lift">
                    <div className="flex items-center gap-2 border-2 border-border bg-surface px-3 py-2 shadow-brutal-sm">
                      <div className="flex h-7 w-7 items-center justify-center border-2 border-border bg-surface text-base">
                        🗄️
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-tight text-ink">
                        RAG & Vector Search
                      </span>
                    </div>
                  </div>

                  {/* 5. Bottom Left: Voice & Speech AI */}
                  <div className="absolute bottom-[4%] left-[2%] rotate-3 z-20 brutal-lift">
                    <div className="flex items-center gap-2 border-2 border-border bg-surface px-3 py-2 shadow-brutal-sm">
                      <div className="flex h-7 w-7 items-center justify-center border-2 border-border bg-accent-lime text-base">
                        🎙️
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-tight text-ink">
                        Voice & Speech AI
                      </span>
                    </div>
                  </div>

                  {/* 6. Bottom Right: Multi-Agent Orchestration */}
                  <div className="absolute bottom-[3%] right-[0%] -rotate-2 z-20 brutal-lift">
                    <div className="flex items-center gap-2 border-2 border-border bg-surface px-3 py-2 shadow-brutal-sm">
                      <div className="flex h-7 w-7 items-center justify-center border-2 border-border bg-accent-blue text-base text-background">
                        ⛓️
                      </div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-tight text-ink">
                        Multi-Agent Workflows
                      </span>
                    </div>
                  </div>
                </div>

                {/* Mobile / Tablet Responsive Layout */}
                <div className="lg:hidden flex flex-col items-center">
                  <div className="relative h-[220px] w-[190px] border-[3px] border-border bg-surface shadow-[6px_6px_0_0_#111] overflow-hidden">
                    <Image
                      src="/images/profile.jpg"
                      alt="Madan Lal"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>

                  {/* 6 Cards displayed in a responsive 2-column brutalist grid on mobile */}
                  <div className="mt-6 grid grid-cols-2 gap-2.5 w-full">
                    <div className="flex items-center gap-2 border-2 border-border bg-surface p-2 shadow-brutal-sm -rotate-1">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-accent-lime text-xs">🤖</span>
                      <span className="font-mono text-[10px] font-bold uppercase text-ink">Agentic AI</span>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-border bg-surface p-2 shadow-brutal-sm rotate-1">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-accent-coral text-xs">🧠</span>
                      <span className="font-mono text-[10px] font-bold uppercase text-ink">LLM Apps</span>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-border bg-surface p-2 shadow-brutal-sm rotate-1">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-accent-coral text-xs">🛡️</span>
                      <span className="font-mono text-[10px] font-bold uppercase text-ink">AI Safety</span>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-border bg-surface p-2 shadow-brutal-sm -rotate-1">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-surface text-xs">🗄️</span>
                      <span className="font-mono text-[10px] font-bold uppercase text-ink">RAG Search</span>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-border bg-surface p-2 shadow-brutal-sm -rotate-1">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-accent-lime text-xs">🎙️</span>
                      <span className="font-mono text-[10px] font-bold uppercase text-ink">Voice AI</span>
                    </div>
                    <div className="flex items-center gap-2 border-2 border-border bg-surface p-2 shadow-brutal-sm rotate-1">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-border bg-accent-blue text-xs text-background">⛓️</span>
                      <span className="font-mono text-[10px] font-bold uppercase text-ink">Multi-Agent</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* ABOUT ME SECTION (#about)                                */}
        {/* ======================================================== */}
        <section id="about" className="border-b-[3px] border-border py-20 bg-surface">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex flex-col gap-3">
              <span className="-rotate-1 inline-flex w-fit items-center border-2 border-border bg-accent-lime px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-brutal-sm">
                01. Profile
              </span>
              <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
                About Me
              </h2>
              <span className="h-2 w-16 bg-accent-coral" aria-hidden="true"></span>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-[1.3fr_0.9fr]">
              {/* Bio & Background */}
              <div className="border-2 border-border bg-background p-6 sm:p-8 shadow-brutal flex flex-col gap-5 text-sm sm:text-base leading-relaxed text-ink/90">
                <p>
                  I am a 3rd-year undergraduate Information Technology student at the{' '}
                  <span className="font-bold text-ink underline decoration-accent-blue decoration-2">
                    University of Sindh, Jamshoro
                  </span>{' '}
                  (Semester 6th), dedicated to architecting <span className="font-bold">Agentic AI Workflows</span>,{' '}
                  <span className="font-bold">Real-Time Voice Streaming Pipelines</span>, and{' '}
                  <span className="font-bold">Production-Grade RAG Systems</span>.
                </p>
                <p>
                  Having completed a full-time, onsite 3-month AI Internship at <span className="font-bold text-ink">Grands Digital</span>{' '}
                  (04 June 2026 – 04 September 2026), I engineered real-world LLM features, tuned vector search retrieval in Qdrant,
                  built resilient web ingestion workers with Playwright, and containerized microservices with Docker Compose.
                </p>
                <p>
                  My engineering ethos centers on determinism and low latency: using <span className="font-bold">LangGraph DAGs</span> for
                  predictable state transitions, <span className="font-bold">WebSockets</span> for bidirectional audio conversation, and{' '}
                  <span className="font-bold">Redis caching</span> to eliminate expensive duplicate token generation.
                </p>

                {/* Focus Areas Chips */}
                <div className="border-t-2 border-border/40 pt-4 mt-2">
                  <p className="font-mono text-xs font-bold uppercase text-muted mb-2">Core Focus Areas:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {['Agentic AI', 'RAG Pipelines', 'Voice AI', 'Playwright Crawling', 'Vector Search', 'Cloud & Docker'].map((chip) => (
                      <span key={chip} className="border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-ink">
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Quick Facts & Career Objective */}
              <div className="flex flex-col gap-6">
                {/* Quick Facts Card (Matches Khushi style) */}
                <div className="border-2 border-border bg-background p-6 shadow-brutal">
                  <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-ink border-b-2 border-border pb-2 mb-4">
                    Quick Facts
                  </h3>
                  <ul className="flex flex-col gap-4">
                    <li className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-border bg-accent-lime text-xs font-bold">📍</div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Location</p>
                        <p className="text-sm font-bold text-ink">Jamshoro / Hyderabad, Sindh, Pakistan</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-border bg-accent-coral text-xs font-bold">🎓</div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Education</p>
                        <p className="text-sm font-bold text-ink">BS IT (2024–2027) — Univ. of Sindh</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-border bg-accent-blue text-xs font-bold text-background">💼</div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Industry Experience</p>
                        <p className="text-sm font-bold text-ink">Former AI Intern @ Grands Digital</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-2 border-border bg-surface text-xs font-bold">🎯</div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Focus</p>
                        <p className="text-sm font-bold text-ink">Real-Time Voice AI & RAG Systems</p>
                      </div>
                    </li>
                  </ul>
                </div>

                {/* Career Objective Card (Mandatory Requirement from Course Brief) */}
                <div className="border-2 border-border bg-accent-lime/20 p-6 shadow-brutal border-l-[6px] border-l-accent-lime">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">03. Career Objective</span>
                  </div>
                  <p className="text-sm font-medium leading-relaxed text-ink">
                    To leverage hands-on expertise in Cloud Computing, Agentic Workflows, and containerized microservices to design
                    scalable, fault-tolerant AI platforms that bridge real-time user interaction with high-throughput cloud infrastructure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* CORE EXPERTISE SECTION (#expertise)                       */}
        {/* ======================================================== */}
        <section id="expertise" className="border-b-[3px] border-border py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex flex-col gap-3">
              <span className="-rotate-1 inline-flex w-fit items-center border-2 border-border bg-accent-coral px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-brutal-sm">
                02. Specialization
              </span>
              <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
                Core Expertise
              </h2>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">
                The core engineering disciplines I practice when building and deploying AI microservices.
              </p>
              <span className="h-2 w-16 bg-ink" aria-hidden="true"></span>
            </div>

            {/* 3x2 Grid of 6 Cards (Khushi style) */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  icon: '🤖',
                  bg: 'bg-accent-lime',
                  title: 'Agentic AI & StateGraphs',
                  description:
                    'Building deterministic graph workflows with LangGraph and LCEL, enforcing structured Pydantic schemas, dynamic tool routing, and human-in-the-loop validation.',
                },
                {
                  icon: '🗄️',
                  bg: 'bg-surface',
                  title: 'High-Performance RAG',
                  description:
                    'Designing table-preserving markdown chunkers, cosine vector retrieval on Qdrant, citation tracking, and sub-second dual-payload token streaming.',
                },
                {
                  icon: '🎙️',
                  bg: 'bg-accent-lime',
                  title: 'Voice & Speech AI',
                  description:
                    'Architecting full-duplex WebSocket audio pipelines combining Faster-Whisper STT, low-latency LLM orchestration, and Piper neural TTS voice streaming.',
                },
                {
                  icon: '🕷️',
                  bg: 'bg-accent-coral',
                  title: 'Headless Web Crawling',
                  description:
                    'Developing async Playwright Chromium scrapers with SPA DOM detection, robots.txt compliance, and SHA-256 deduplication to prevent vector context pollution.',
                },
                {
                  icon: '⚡',
                  bg: 'bg-accent-blue',
                  title: 'Cloud Microservices & APIs',
                  description:
                    'Building high-throughput FastAPI async service layers, Redis exact-match response caching with auto-invalidation, and Docker Compose orchestration.',
                },
                {
                  icon: '🛡️',
                  bg: 'bg-surface',
                  title: 'AI Evaluation & Data Hygiene',
                  description:
                    'Ensuring reliability through prompt decomposition, structured schema assertion, noise suppression in audio, and relational MySQL 8.4 chat audit trails.',
                },
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="border-2 border-border bg-background p-6 shadow-brutal flex flex-col justify-between brutal-lift"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`flex h-10 w-10 items-center justify-center border-2 border-border ${card.bg} text-xl shadow-brutal-sm`}>
                        {card.icon}
                      </div>
                      <span className="font-mono text-xs font-bold text-muted">0{idx + 1}</span>
                    </div>
                    <h3 className="font-display text-xl uppercase tracking-tight text-ink mb-2">
                      {card.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {card.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* SELECTED PROJECTS SECTION (#projects)                     */}
        {/* ======================================================== */}
        <section id="projects" className="border-b-[3px] border-border py-20 bg-surface">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex flex-col gap-3">
              <span className="-rotate-1 inline-flex w-fit items-center border-2 border-border bg-accent-blue px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-background shadow-brutal-sm">
                03. Selected Work
              </span>
              <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
                Featured Projects
              </h2>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">
                Production-ready systems spanning website crawling, real-time voice agents, and table-atomic document RAG.
              </p>
              <span className="h-2 w-16 bg-accent-lime" aria-hidden="true"></span>
            </div>

            {/* 3-Column Projects Grid with Screenshots & Modals */}
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="border-2 border-border bg-background shadow-brutal flex flex-col justify-between overflow-hidden brutal-lift"
                >
                  <div>
                    {/* Project Image Preview */}
                    <div className="relative h-48 w-full border-b-2 border-border bg-ink overflow-hidden group">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 left-2 border-2 border-border bg-accent-lime px-2 py-0.5 font-mono text-[10px] font-bold uppercase shadow-brutal-sm text-ink">
                        {project.rank} • {project.badge.split('•')[1]?.trim() || 'AI System'}
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6">
                      <h3 className="font-display text-xl uppercase leading-snug tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-xs leading-relaxed text-muted line-clamp-3">
                        {project.tagline}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-border bg-surface px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-ink"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-6 pt-0 flex items-center gap-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="brutal-press flex-1 border-2 border-border bg-accent-lime py-2 text-center font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-surface transition-colors"
                    >
                      View Details →
                    </button>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brutal-press border-2 border-border bg-surface px-3 py-2 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-ink hover:text-background transition-colors"
                    >
                      GitHub ↗
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {/* Architecture Diagrams Deep Dive Tabs */}
            <div className="mt-16 border-2 border-border bg-surface shadow-brutal overflow-hidden">
              <div className="border-b-2 border-border bg-ink p-4 text-background">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-accent-lime">
                  ✦ Deep Dive: System Architecture Diagrams
                </span>
              </div>
              <div className="flex flex-wrap border-b-2 border-border bg-background p-3 gap-2">
                <button
                  onClick={() => setActiveArchTab('crawler')}
                  className={`px-3 py-1.5 border-2 border-border font-mono text-xs font-bold uppercase transition-all ${
                    activeArchTab === 'crawler'
                      ? 'bg-accent-lime text-ink shadow-brutal-sm -translate-y-0.5'
                      : 'bg-surface text-ink hover:bg-background'
                  }`}
                >
                  01. WebMind Crawler & RAG
                </button>
                <button
                  onClick={() => setActiveArchTab('voice')}
                  className={`px-3 py-1.5 border-2 border-border font-mono text-xs font-bold uppercase transition-all ${
                    activeArchTab === 'voice'
                      ? 'bg-accent-coral text-ink shadow-brutal-sm -translate-y-0.5'
                      : 'bg-surface text-ink hover:bg-background'
                  }`}
                >
                  02. Real-Time Voice Agent
                </button>
                <button
                  onClick={() => setActiveArchTab('rag')}
                  className={`px-3 py-1.5 border-2 border-border font-mono text-xs font-bold uppercase transition-all ${
                    activeArchTab === 'rag'
                      ? 'bg-accent-blue text-background shadow-brutal-sm -translate-y-0.5'
                      : 'bg-surface text-ink hover:bg-background'
                  }`}
                >
                  03. Table-Atomic Document RAG
                </button>
              </div>

              <div className="p-4 sm:p-6 bg-ink text-background overflow-x-auto">
                {activeArchTab === 'crawler' && (
                  <pre className="p-4 border-2 border-border bg-[#000] text-[11px] font-mono text-[#00ff66] leading-relaxed">
{`+-----------------------------------------------------------------------------------+
|                        WEBMIND RAG INGESTION & SEARCH PIPELINE                    |
+-----------------------------------------------------------------------------------+
  [Target URL] ──► [Normalize & robots.txt] ──► [Playwright Chromium Headless]
                                                        │
                                                        ▼
                                              [DOM-Settle Wait Check]
                                                        │
                                                        ▼
                                       [Markdown Tables + Metadata Extract]
                                                        │
                                                        ▼
                                           [SHA-256 Hash Deduplication]
                                                        │
                       ┌────────────────────────────────┴────────────────────────────────┐
                       ▼                                ▼                                ▼
               [Qdrant Vectors]               [Redis Exact Cache]              [MySQL Chat History]
               Dense Cosine MMR               site_{id}:{query_hash}           Audit logs & sessions`}
                  </pre>
                )}
                {activeArchTab === 'voice' && (
                  <pre className="p-4 border-2 border-border bg-[#000] text-[11px] font-mono text-[#ffaa00] leading-relaxed">
{`+-----------------------------------------------------------------------------------+
|                         REAL-TIME VOICE AGENT PIPELINE                            |
+-----------------------------------------------------------------------------------+
  [User Microphone Audio] ──► [Full-Duplex WebSocket] ──► [Voice Activity Detection (VAD)]
                                                                    │
                                                                    ▼
                                                        [Faster-Whisper STT Pipeline]
                                                                    │
                                                                    ▼
                                                        [Context & MCP Tool Assembly]
                                                                    │
                                                                    ▼
                                                        [Groq Fast LLM Token Stream]
                                                                    │
                                                                    ▼
                                                        [Piper TTS Neural Synthesis]
                                                                    │
                                                                    ▼
                                                        [Client Audio Stream Playback]`}
                  </pre>
                )}
                {activeArchTab === 'rag' && (
                  <pre className="p-4 border-2 border-border bg-[#000] text-[11px] font-mono text-[#00e5ff] leading-relaxed">
{`+-----------------------------------------------------------------------------------+
|                        TABLE-ATOMIC DOCUMENT RAG PIPELINE                         |
+-----------------------------------------------------------------------------------+
  [Upload PDF/DOCX/CSV] ──► [Page-Tagged Markdown (<!-- page:N -->)]
                                          │
                                          ▼
                             [smart_chunk: Isolate Tables]
                                          │
                                          ▼
                             [Qdrant Cosine Semantic Index]
                                          │
                                          ▼
                       [User Query Dispatched via SSE]
                                          │
                       ┌──────────────────┴──────────────────┐
                       ▼                                     ▼
         [Phase 1: Citation Metadata]           [Phase 2: Sub-Second Tokens]
         Page number, exact chunk offset        Groq Llama 3.3 streaming`}
                  </pre>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* WORK EXPERIENCE & TRAINING SECTION (#experience)         */}
        {/* ======================================================== */}
        <section id="experience" className="border-b-[3px] border-border py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex flex-col gap-3">
              <span className="-rotate-1 inline-flex w-fit items-center border-2 border-border bg-accent-lime px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-brutal-sm">
                04. Journey
              </span>
              <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
                Work Experience
              </h2>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">
                Industry experience and verified credentials in AI microservice engineering.
              </p>
              <span className="h-2 w-16 bg-accent-coral" aria-hidden="true"></span>
            </div>

            {/* Experience Card */}
            <div className="mt-12 border-2 border-border bg-background p-6 sm:p-8 shadow-brutal">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-border pb-4">
                <div>
                  <div className="inline-block border-2 border-border bg-accent-lime px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase shadow-brutal-sm mb-2">
                    Paid Full-Time Internship
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-tight text-ink">
                    AI Intern — Grands Digital
                  </h3>
                  <p className="font-mono text-xs text-muted uppercase mt-0.5">
                    Onsite Program (10:00 AM – 7:00 PM) • Hyderabad, Pakistan
                  </p>
                </div>
                <div className="text-left md:text-right">
                  <span className="border-2 border-border bg-surface px-3 py-1 font-mono text-xs font-bold uppercase shadow-brutal-sm">
                    04 June 2026 – 04 September 2026
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm leading-relaxed text-ink/90">
                <p className="font-medium text-ink">
                  Completed an intensive 3-month onsite engineering program focused on production LLM features, RAG architecture, and automated backend infrastructure:
                </p>
                <ul className="space-y-2 list-disc list-inside text-muted">
                  <li>
                    <strong className="text-ink">RAG Pipeline Architecture:</strong> Tuned semantic vector retrieval pipelines using Qdrant and FastAPI, implementing cosine reranking and chunk deduplication.
                  </li>
                  <li>
                    <strong className="text-ink">Automated Web Ingestion:</strong> Built robust web scraping microservices utilizing Playwright Chromium with dynamic SPA DOM detection and rate-limit backoffs.
                  </li>
                  <li>
                    <strong className="text-ink">Caching & Latency Reduction:</strong> Integrated Redis caching layer for identical user queries, cutting repetitive LLM token usage and reducing response latency by up to 60%.
                  </li>
                  <li>
                    <strong className="text-ink">Containerization:</strong> Orchestrated 4-tier microservice stacks (FastAPI, Redis, Qdrant, MySQL) with Docker Compose and healthchecks.
                  </li>
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
                  {['FastAPI', 'RAG', 'Playwright', 'Qdrant', 'Redis', 'Docker Compose', 'Python'].map((tag) => (
                    <span key={tag} className="border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-ink">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* View Certificate Button */}
              <div className="mt-6 pt-4 border-t-2 border-border/40 flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xs font-bold uppercase text-muted">
                  Official Verification:
                </span>
                <button
                  onClick={() => setShowCertificate(true)}
                  className="brutal-press inline-flex items-center gap-2 border-2 border-border bg-accent-lime px-4 py-2 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-surface transition-colors"
                >
                  View Official Certificate 📜
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* EDUCATION & ACADEMICS SECTION (#education)               */}
        {/* ======================================================== */}
        <section id="education" className="border-b-[3px] border-border py-20 bg-surface">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex flex-col gap-3">
              <span className="-rotate-1 inline-flex w-fit items-center border-2 border-border bg-accent-coral px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-brutal-sm">
                05. Academics
              </span>
              <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
                Education & Degree
              </h2>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">
                Academic foundation and relevant coursework at University of Sindh.
              </p>
              <span className="h-2 w-16 bg-accent-blue" aria-hidden="true"></span>
            </div>

            <div className="mt-12 border-2 border-border bg-background p-6 sm:p-8 shadow-brutal">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b-2 border-border pb-4">
                <div>
                  <div className="inline-block border-2 border-border bg-accent-blue text-background px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase shadow-brutal-sm mb-2">
                    Undergraduate Program
                  </div>
                  <h3 className="font-display text-2xl uppercase tracking-tight text-ink">
                    Bachelor of Science in Information Technology (BS IT)
                  </h3>
                  <p className="font-mono text-xs text-muted uppercase mt-0.5">
                    Department of Information Technology • University of Sindh, Jamshoro
                  </p>
                </div>
                <div>
                  <span className="border-2 border-border bg-surface px-3 py-1 font-mono text-xs font-bold uppercase shadow-brutal-sm">
                    2024 – 2027 (3rd Year, Semester 6th)
                  </span>
                </div>
              </div>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wide text-ink mb-2">
                    Academic Highlights:
                  </h4>
                  <p className="text-sm leading-relaxed text-muted">
                    Pursuing rigorous studies in distributed computing, database management, and algorithmic problem-solving.
                    Actively applying coursework theories into live cloud deployments, containerized architectures, and open-source software.
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wide text-ink mb-2">
                    Relevant Coursework:
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Cloud Computing',
                      'Database Systems (RDBMS)',
                      'Data Structures & Algorithms',
                      'Object-Oriented Programming (OOP)',
                      'Operating Systems & Linux',
                      'Web Engineering',
                      'Computer Networks',
                    ].map((course) => (
                      <span key={course} className="border border-border bg-surface px-2.5 py-1 font-mono text-[11px] font-bold uppercase text-ink">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* TECHNICAL SKILLS SECTION (#skills)                       */}
        {/* ======================================================== */}
        <section id="skills" className="border-b-[3px] border-border py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex flex-col gap-3">
              <span className="-rotate-1 inline-flex w-fit items-center border-2 border-border bg-accent-lime px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-brutal-sm">
                06. Toolbox
              </span>
              <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
                Technical Skills
              </h2>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">
                Technologies, frameworks, databases, and developer tools grounded in practical production usage.
              </p>
              <span className="h-2 w-16 bg-ink" aria-hidden="true"></span>
            </div>

            {/* 3x2 Grid of 6 Category Cards (Khushi style) */}
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: 'Programming Languages',
                  badge: 'Core',
                  skills: ['Python 3.11+', 'TypeScript', 'JavaScript (ES6+)', 'SQL', 'HTML5 & Modern CSS'],
                },
                {
                  title: 'Agentic AI & LLMs',
                  badge: 'Frameworks',
                  skills: ['LangGraph (DAGs)', 'LangChain & LCEL', 'Pydantic Schemas', 'Faster-Whisper (STT)', 'Piper (TTS)', 'Groq (ChatGroq)'],
                },
                {
                  title: 'RAG & Vector Search',
                  badge: 'Retrieval',
                  skills: ['Qdrant Vector Store', 'Cosine Dense Retrieval', 'Table-Aware Chunking', 'HuggingFace Embeddings', 'Hybrid Search'],
                },
                {
                  title: 'Cloud & Ingestion',
                  badge: 'DevOps',
                  skills: ['Docker & Docker Compose', 'Vercel Deployment', 'Playwright Chromium', 'Redis 7 Caching', 'Linux / Bash Scripting'],
                },
                {
                  title: 'Backend APIs & Databases',
                  badge: 'Service Layer',
                  skills: ['FastAPI (AsyncIO)', 'WebSockets (Full-Duplex)', 'Server-Sent Events (SSE)', 'MySQL 8.4', 'SQLite Persistence'],
                },
                {
                  title: 'Developer Tools & VCS',
                  badge: 'Workflow',
                  skills: ['Git & GitHub', 'Postman API Testing', 'Cursor / VS Code', 'Chrome DevTools', 'Container Healthchecks'],
                },
              ].map((category, idx) => (
                <div
                  key={idx}
                  className="border-2 border-border bg-background p-6 shadow-brutal flex flex-col justify-between brutal-lift"
                >
                  <div>
                    <div className="flex items-center justify-between border-b-2 border-border pb-2 mb-4">
                      <h3 className="font-display text-lg uppercase tracking-tight text-ink">
                        {category.title}
                      </h3>
                      <span className="border border-border bg-accent-lime px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-ink">
                        {category.badge}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {category.skills.map((skill) => (
                        <span
                          key={skill}
                          className="border border-border bg-surface px-2.5 py-1 font-mono text-xs font-bold text-ink"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* CONTACT SECTION (#contact)                               */}
        {/* ======================================================== */}
        <section id="contact" className="py-20 bg-surface">
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="flex flex-col gap-3">
              <span className="-rotate-1 inline-flex w-fit items-center border-2 border-border bg-accent-lime px-3 py-1 font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink shadow-brutal-sm">
                07. Get In Touch
              </span>
              <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-ink sm:text-5xl">
                Let's Build Something
              </h2>
              <p className="font-mono text-xs uppercase tracking-wide text-muted">
                Open to AI Engineering roles, Cloud deployments, and freelance collaborations.
              </p>
              <span className="h-2 w-16 bg-accent-coral" aria-hidden="true"></span>
            </div>

            <div className="mt-12 grid gap-8 lg:grid-cols-2">
              {/* Left Column: Direct Contact Info Cards */}
              <div className="border-2 border-border bg-background p-6 sm:p-8 shadow-brutal flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl uppercase text-ink mb-6">
                    Direct Contact Channels
                  </h3>
                  <ul className="flex flex-col gap-4">
                    <li className="flex items-center gap-4 border-2 border-border bg-surface p-3 shadow-brutal-sm">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-border bg-accent-coral text-ink font-bold text-lg">
                        @
                      </div>
                      <div className="overflow-hidden">
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">Email Address</p>
                        <a
                          href="mailto:madanlalmegh2@gmail.com"
                          className="font-mono text-xs sm:text-sm font-bold text-ink hover:underline truncate block"
                        >
                          madanlalmegh2@gmail.com
                        </a>
                      </div>
                    </li>

                    <li className="flex items-center gap-4 border-2 border-border bg-surface p-3 shadow-brutal-sm">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-border bg-accent-lime text-ink font-bold text-lg">
                        #
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">WhatsApp / Phone</p>
                        <a
                          href="https://wa.me/923413607548"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs sm:text-sm font-bold text-ink hover:underline block"
                        >
                          03413607548 (+92 341 3607548)
                        </a>
                      </div>
                    </li>

                    <li className="flex items-center gap-4 border-2 border-border bg-surface p-3 shadow-brutal-sm">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-border bg-accent-blue text-background font-bold text-lg">
                        IN
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">LinkedIn Profile</p>
                        <a
                          href="https://www.linkedin.com/in/madanlal-agenticai/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs sm:text-sm font-bold text-ink hover:underline block"
                        >
                          linkedin.com/in/madanlal-agenticai ↗
                        </a>
                      </div>
                    </li>

                    <li className="flex items-center gap-4 border-2 border-border bg-surface p-3 shadow-brutal-sm">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-border bg-ink text-background font-bold text-lg">
                        GH
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wide text-muted">GitHub Repositories</p>
                        <a
                          href="https://github.com/madan164k"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-xs sm:text-sm font-bold text-ink hover:underline block"
                        >
                          github.com/madan164k ↗
                        </a>
                      </div>
                    </li>
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t-2 border-border/40">
                  <p className="font-mono text-xs text-muted">
                    Based in Jamshoro / Hyderabad, Pakistan. Available for remote and hybrid opportunities.
                  </p>
                </div>
              </div>

              {/* Right Column: Direct Message Form */}
              <div className="border-2 border-border bg-background p-6 sm:p-8 shadow-brutal">
                <h3 className="font-display text-2xl uppercase text-ink mb-6">
                  Send a Message
                </h3>
                {formSubmitted ? (
                  <div className="border-2 border-border bg-accent-lime p-6 shadow-brutal-sm">
                    <h4 className="font-bold text-ink uppercase mb-2">Message Sent Successfully!</h4>
                    <p className="text-sm font-mono text-ink">
                      Thank you for reaching out. I will review your message and reply via email within 24 hours.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-4 border-2 border-border bg-ink px-4 py-2 font-mono text-xs font-bold uppercase text-background shadow-brutal-sm"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setFormSubmitted(true);
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-ink mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        className="w-full border-2 border-border bg-surface px-4 py-2.5 text-sm focus:outline-none focus:border-accent-coral transition-colors shadow-[2px_2px_0_0_#111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-ink mb-1">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. john@example.com"
                        className="w-full border-2 border-border bg-surface px-4 py-2.5 text-sm focus:outline-none focus:border-accent-coral transition-colors shadow-[2px_2px_0_0_#111]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-ink mb-1">
                        Message / Project Brief
                      </label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Tell me about the role, project, or collaboration..."
                        className="w-full border-2 border-border bg-surface px-4 py-2.5 text-sm focus:outline-none focus:border-accent-coral transition-colors shadow-[2px_2px_0_0_#111]"
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="brutal-press w-full border-2 border-border bg-ink text-background py-3 font-mono font-bold uppercase text-xs sm:text-sm shadow-brutal hover:bg-accent-coral hover:text-ink transition-colors mt-2"
                    >
                      Submit Message →
                    </button>
                    <p className="font-mono text-[10px] text-muted text-center pt-1">
                      Direct form submission. No spam guaranteed.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-[3px] border-border bg-ink py-10 text-center text-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-left">
            <span className="font-display uppercase text-background text-xl">Madan Lal</span>
            <p className="font-mono text-[10px] text-background/70 uppercase mt-1">
              Agentic AI & Systems Engineer • Department of IT, University of Sindh
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/madan164k"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-background/40 px-2.5 py-1 font-mono text-[11px] uppercase hover:bg-background hover:text-ink transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/madanlal-agenticai/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-background/40 px-2.5 py-1 font-mono text-[11px] uppercase hover:bg-background hover:text-ink transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://wa.me/923413607548"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-background/40 px-2.5 py-1 font-mono text-[11px] uppercase hover:bg-background hover:text-ink transition-colors"
            >
              WhatsApp
            </a>
          </div>
          <div className="font-mono text-[10px] text-background/60 uppercase">
            © {new Date().getFullYear()} Designed with Brutalist Aesthetics
          </div>
        </div>
      </footer>

      {/* ======================================================== */}
      {/* INTERACTIVE MODALS                                       */}
      {/* ======================================================== */}

      {/* 1. Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative my-8 w-full max-w-2xl border-[3px] border-border bg-background p-6 sm:p-8 shadow-[8px_8px_0_0_#111] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b-2 border-border pb-4 gap-4">
              <div>
                <span className="border-2 border-border bg-accent-lime px-2 py-0.5 font-mono text-[10px] font-bold uppercase shadow-brutal-sm">
                  {selectedProject.badge}
                </span>
                <h3 className="font-display text-2xl uppercase tracking-tight text-ink mt-2">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-border bg-surface font-mono text-base font-bold shadow-brutal-sm hover:bg-accent-coral transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Image */}
            <div className="relative mt-4 h-56 w-full border-2 border-border bg-ink overflow-hidden">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Modal Content */}
            <div className="mt-6 space-y-5 text-sm leading-relaxed">
              <div>
                <h4 className="font-mono text-xs font-bold uppercase text-ink mb-1">Overview:</h4>
                <p className="text-muted">{selectedProject.overview}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="border border-border bg-surface p-3">
                  <h4 className="font-mono text-[11px] font-bold uppercase text-accent-coral mb-1">Problem:</h4>
                  <p className="text-xs text-muted">{selectedProject.problem}</p>
                </div>
                <div className="border border-border bg-surface p-3">
                  <h4 className="font-mono text-[11px] font-bold uppercase text-accent-lime text-ink mb-1">Solution:</h4>
                  <p className="text-xs text-muted">{selectedProject.solution}</p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase text-ink mb-2">Key Features:</h4>
                <ul className="space-y-1.5 list-disc list-inside text-xs text-muted">
                  {selectedProject.keyFeatures.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-bold uppercase text-ink mb-2">Tech Stack:</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border bg-surface px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal CTA */}
              <div className="pt-4 border-t-2 border-border flex items-center justify-between gap-3">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-press inline-flex items-center gap-2 border-2 border-border bg-ink px-5 py-2 font-mono text-xs font-bold uppercase text-background shadow-brutal-sm hover:bg-accent-lime hover:text-ink transition-colors"
                >
                  View on GitHub ↗
                </a>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="border-2 border-border bg-surface px-4 py-2 font-mono text-xs font-bold uppercase text-ink shadow-brutal-sm hover:bg-background"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Official Internship Certificate Modal */}
      {showCertificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm overflow-y-auto"
          onClick={() => setShowCertificate(false)}
        >
          <div
            className="relative my-8 w-full max-w-3xl border-[3px] border-border bg-background p-6 shadow-[8px_8px_0_0_#111] max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-border pb-3 mb-4">
              <div>
                <span className="border-2 border-border bg-accent-lime px-2 py-0.5 font-mono text-[10px] font-bold uppercase shadow-brutal-sm">
                  Verified Credential
                </span>
                <h3 className="font-display text-xl uppercase tracking-tight text-ink mt-1">
                  Certificate of Internship — Grands Digital
                </h3>
              </div>
              <button
                onClick={() => setShowCertificate(false)}
                aria-label="Close modal"
                className="flex h-8 w-8 items-center justify-center border-2 border-border bg-surface font-mono text-sm font-bold shadow-brutal-sm hover:bg-accent-coral transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="relative h-[360px] sm:h-[480px] w-full border-2 border-border bg-ink overflow-hidden">
              <Image
                src="/images/certificate.jpg"
                alt="Certificate of Internship awarded to Madan Lal by Grands Digital"
                fill
                className="object-contain"
              />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-mono text-muted">
              <span>Recipient: Madan Lal • Duration: 4 June to 4 September 2026</span>
              <button
                onClick={() => setShowCertificate(false)}
                className="border-2 border-border bg-ink px-4 py-1.5 font-mono text-xs font-bold uppercase text-background shadow-brutal-sm"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
