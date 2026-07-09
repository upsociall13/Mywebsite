import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  Check, 
  Clock, 
  MessageCircle, 
  ArrowRight, 
  Award, 
  Code, 
  Database, 
  CreditCard, 
  Smartphone, 
  Sparkles, 
  ChevronRight,
  BookOpen,
  User,
  Users,
  ShieldCheck,
  Send,
  Copy,
  Linkedin
} from 'lucide-react';
import Navbar from './components/Navbar';
import TerminalReplay from './components/TerminalReplay';
import CountdownTimer from './components/CountdownTimer';
import FaqAccordion from './components/FaqAccordion';
import RegisterForm from './components/RegisterForm';
import SalaryGrowthChart from './components/SalaryGrowthChart';
import StudentShowcase from './components/StudentShowcase';
import MentorChatWidget from './components/MentorChatWidget';
import { 
  BUILD_CARDS, 
  CURRICULUM_WEEKS, 
  AUDIENCE_CARDS, 
  TESTIMONIALS 
} from './types';

export default function App() {
  const [copied, setCopied] = useState(false);
  const inviteUrl = "https://codeinindia.in/?ref=invite";
  const [seatsLeft, setSeatsLeft] = useState(14);

  useEffect(() => {
    // Occasional simulated seat purchase to create a live sense of urgency
    const interval = setInterval(() => {
      setSeatsLeft((prev) => {
        if (prev <= 4) {
          // Keep it at a low but non-zero number to allow registrations
          return 4;
        }
        // 40% chance of dropping a seat every 15 seconds
        if (Math.random() > 0.6) {
          return prev - 1;
        }
        return prev;
      });
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const handleCopyInvite = () => {
    navigator.clipboard.writeText(inviteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollToRegister = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#register');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToCurriculum = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector('#curriculum');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-marigold/30 overflow-x-hidden" id="app-root">
      {/* ============ NAVIGATION ============ */}
      <Navbar />

      {/* ============ HERO SECTION ============ */}
      <header className="hero relative overflow-hidden py-14 md:py-20 lg:py-24" id="top">
        {/* Aesthetic background glow effect */}
        <div className="absolute top-[-220px] right-[-180px] w-[560px] h-[560px] rounded-full bg-gradient-to-br from-marigold/10 to-transparent pointer-events-none blur-3xl" />
        
        <div className="wrap hero-grid grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Badge rows */}
            <div className="flex flex-wrap gap-2 mb-6" id="hero-badge-row">
              <span className="pill font-mono text-[0.74rem] font-semibold py-1.5 px-3.5 rounded-full border border-ink bg-ink text-[#FFD98A] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#5BE3A8] animate-pulse-fast"></span>
                New batch — Sun, 19 July 2026
              </span>
              <span className="pill font-mono text-[0.74rem] font-medium py-1.5 px-3.5 rounded-full border border-border-custom bg-card text-ink-soft">
                Hindi + English
              </span>
              <span className="pill font-mono text-[0.74rem] font-medium py-1.5 px-3.5 rounded-full border border-border-custom bg-card text-ink-soft">
                Live on Zoom
              </span>
            </div>

            {/* Display heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight mb-6 text-ink">
              Stop watching tutorials.<br />
              <span className="relative inline-block mt-1">
                <span className="relative z-10">Start shipping</span>
                <span className="absolute left-[-2%] bottom-[6%] w-[104%] h-[32%] bg-marigold/35 rounded-sm z-0"></span>
              </span> real products.
            </h1>

            {/* Subtext description */}
            <p className="text-ink-soft text-lg md:text-xl font-normal max-w-[530px] mb-8 leading-relaxed">
              Learn to build dynamic websites, SaaS platforms and mobile apps with AI-assisted coding — live, step by step, in a language you think in. By the end of week one, your first project is on the internet.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-3.5 items-center mb-6">
              <a 
                href="#register" 
                onClick={handleScrollToRegister}
                className="btn btn-primary text-[1.02rem]"
                id="hero-primary-cta"
              >
                Reserve my seat — ₹199
              </a>
              <a 
                href="#curriculum" 
                onClick={handleScrollToCurriculum}
                className="btn btn-ghost text-[1.02rem] group"
                id="hero-secondary-cta"
              >
                <span>See the curriculum</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Pricing notes */}
            <p className="text-[0.9rem] text-muted mb-8 font-normal">
              Intro masterclass <strong className="text-ink font-bold">₹199</strong> <s className="text-muted/70 decoration-1">₹1,499</s> · Certificate + recording included
            </p>

            {/* Stats list */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-border-custom/50 max-w-[480px]">
              <div>
                <strong className="block font-display text-2xl font-bold text-ink leading-tight">1,200+</strong>
                <span className="text-xs text-ink-soft font-medium">builders trained</span>
              </div>
              <div>
                <strong className="block font-display text-2xl font-bold text-ink leading-tight flex items-center gap-1">
                  4.8 <Star className="w-4 h-4 fill-marigold text-marigold" />
                </strong>
                <span className="text-xs text-ink-soft font-medium">average rating</span>
              </div>
              <div>
                <strong className="block font-display text-2xl font-bold text-ink leading-tight">3 hrs</strong>
                <span className="text-xs text-ink-soft font-medium">live session</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column (Terminal Sign) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col items-center justify-center w-full"
          >
            <TerminalReplay />
            <p className="text-center font-sans text-[0.84rem] text-muted mt-4 select-none">
              This is a replay of what students ship in their first week.
            </p>
          </motion.div>
        </div>
      </header>

      {/* ============ TRUST STRIP ============ */}
      <section className="bg-ink text-[#EDEFF8] py-6 border-y border-border-custom/10" id="trust-strip-sec">
        <div className="wrap flex flex-wrap justify-between gap-y-4 gap-x-6 text-[0.92rem] font-medium">
          <div className="flex items-center gap-2.5">
            <Star className="w-4 h-4 fill-marigold text-marigold flex-none" />
            <span>Beginner friendly — zero coding needed</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Award className="w-4 h-4 text-[#5BE3A8] flex-none" />
            <span>Certificate of completion</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-marigold flex-none" />
            <span>Lifetime access to recordings</span>
          </div>
          <div className="flex items-center gap-2.5">
            <MessageCircle className="w-4 h-4 text-[#5BE3A8] flex-none" />
            <span>WhatsApp community support</span>
          </div>
        </div>
      </section>

      {/* ============ WHAT YOU'LL BUILD SECTION ============ */}
      <section id="build" className="py-20 md:py-24">
        <div className="wrap">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-line">Portfolio, not certificates</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink mb-4 leading-tight mt-1">
              Three real products. Built by you.
            </h2>
            <p className="text-muted text-[1.08rem] leading-relaxed">
              Every class ends with something live on the internet — a link you can send to a client, an employer, or your first customer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px] mt-11" id="build-cards-grid">
            {BUILD_CARDS.map((card, idx) => (
              <motion.article 
                key={card.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-card border border-border-custom rounded-custom p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-custom flex flex-col justify-between"
              >
                <div>
                  {/* Dynamic Device Mockup Representation */}
                  <div className="h-[135px] rounded-custom-sm mb-6 flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-[#EEF0F8] to-[#E2E6F2]">
                    {card.type === 'web' && (
                      <div className="w-full h-full relative" aria-hidden="true">
                        <div className="absolute top-[14px] left-[14px] right-[14px] height-[16px] bg-white rounded-md shadow-sm h-4"></div>
                        <div className="absolute top-[42px] left-[14px] w-[56%] h-[52px] bg-white rounded-md shadow-sm"></div>
                        <div className="absolute top-[42px] right-[14px] w-[32%] h-[52px] bg-marigold rounded-md shadow-sm"></div>
                        <div className="absolute top-[104px] left-[14px] right-[14px] h-[12px] bg-white rounded-md shadow-sm"></div>
                      </div>
                    )}

                    {card.type === 'saas' && (
                      <div className="w-full h-full relative" aria-hidden="true">
                        <div className="absolute top-[14px] left-[14px] w-[26%] bottom-[14px] bg-white rounded-md shadow-sm"></div>
                        <div className="absolute top-[14px] left-[calc(26%+26px)] right-[14px] h-[34px] bg-white rounded-md shadow-sm"></div>
                        <div className="absolute top-[60px] left-[calc(26%+26px)] w-[30%] h-[56px] bg-peacock rounded-md shadow-sm"></div>
                        <div className="absolute top-[60px] left-[calc(26%+26px+30%+12px)] right-[14px] h-[56px] bg-white rounded-md shadow-sm"></div>
                      </div>
                    )}

                    {card.type === 'app' && (
                      <div className="w-full h-full flex items-center justify-center relative" aria-hidden="true">
                        <div className="w-16 h-28 bg-white rounded-xl shadow-md border border-border-custom/20 relative overflow-hidden">
                          <div className="absolute top-2.5 left-2.5 right-2.5 h-8 bg-marigold rounded-[7px]"></div>
                          <div className="absolute top-12 left-2.5 right-2.5 bottom-2 bg-[#EEF0F8] rounded-[7px]"></div>
                        </div>
                      </div>
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-ink mb-2">{card.title}</h3>
                  <p className="text-muted text-[0.94rem] leading-relaxed mb-4">{card.description}</p>
                </div>

                <div className="flex flex-wrap gap-2 mt-auto pt-3">
                  {card.tags.map(tag => (
                    <span key={tag} className="font-mono text-[0.72rem] font-semibold text-peacock bg-peacock/10 py-1 px-2.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CURRICULUM SECTION ============ */}
      <section id="curriculum" className="py-20 md:py-24 bg-card border-y border-border-custom">
        <div className="wrap">
          <div className="max-w-2xl mb-14">
            <span className="eyebrow-line">4 weeks, 4 launches</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink mb-4 mt-1">
              The curriculum is a shipping schedule.
            </h2>
            <p className="text-muted text-[1.08rem] leading-relaxed">
              Weeks are numbered because each one depends on the last — and each one ends with a deploy.
            </p>
          </div>

          <div className="mt-12 flex flex-col" id="curriculum-timeline">
            {CURRICULUM_WEEKS.map((week, idx) => {
              const getSkillBadgeColor = (level: 'Beginner' | 'Intermediate' | 'Advanced') => {
                switch (level) {
                  case 'Beginner':
                    return 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20';
                  case 'Intermediate':
                    return 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border border-blue-500/20';
                  case 'Advanced':
                    return 'bg-rose-500/10 text-rose-700 dark:text-rose-400 border border-rose-500/20';
                  default:
                    return 'bg-muted/10 text-muted border border-muted/20';
                }
              };

              return (
                <motion.div 
                  key={week.weekNo}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="grid grid-cols-1 md:grid-cols-[110px_1fr] gap-4 md:gap-7 py-8 border-b border-border-custom last:border-b-0"
                >
                  <div className="flex flex-col md:text-left">
                    <span className="font-display font-extrabold text-xl text-marigold-deep">Week {week.weekNo}</span>
                    <span className="font-mono text-[0.72rem] text-muted tracking-wider uppercase mt-1 md:mt-2">
                      {week.phase}
                    </span>
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <h3 className="font-display text-xl md:text-2xl font-bold text-ink leading-tight">{week.title}</h3>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-md text-[0.68rem] font-mono font-semibold tracking-wide border ${getSkillBadgeColor(week.skillLevel)}`}>
                        {week.skillLevel}
                      </span>
                    </div>
                    <p className="text-muted text-[0.97rem] max-w-3xl leading-relaxed mb-4">{week.description}</p>
                    <div className="flex items-center gap-2 text-[0.86rem] font-semibold text-peacock font-sans">
                      <ArrowRight className="w-4 h-4 text-marigold-deep flex-none" />
                      <span>You ship: {week.shipProject}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ STUDENT SHOWCASE SECTION ============ */}
      <StudentShowcase />

      {/* ============ AUDIENCE SECTION ============ */}
      <section className="py-20 md:py-24 bg-paper" id="audience-sec">
        <div className="wrap">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-line">Who this is for</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink mb-4 mt-1">
              Built for people who want to build.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {AUDIENCE_CARDS.map((aud, idx) => (
              <motion.div
                key={aud.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-card border border-border-custom rounded-custom-sm p-6 flex flex-col justify-between hover:border-ink/10 hover:shadow-custom-sm transition-all"
              >
                <div>
                  <span className="text-3xl block mb-4 select-none">{aud.emoji}</span>
                  <b className="block font-display text-[1.02rem] font-bold text-ink mb-1.5">{aud.title}</b>
                  <span className="text-[0.88rem] text-muted leading-relaxed block">{aud.description}</span>
                </div>
              </motion.div>
            ))}
          </div>

          <SalaryGrowthChart />
        </div>
      </section>

      {/* ============ MENTOR SECTION ============ */}
      <section id="about" className="py-10 md:py-16">
        <div className="wrap">
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-ink text-[#EDEFF8] rounded-3xl p-8 md:p-14 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10 lg:gap-14 items-center"
          >
            {/* Avatar Circle */}
            <div className="w-48 h-48 rounded-full bg-gradient-to-br from-marigold to-marigold-deep mx-auto flex items-center justify-center font-display text-7xl font-extrabold text-ink select-none shadow-lg">
              M
            </div>

            <div>
              <span className="eyebrow-line mb-3" style={{ color: 'var(--color-marigold)' }}>About me</span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white mb-4 leading-tight">
                Hi, I'm Manav.
              </h2>
              <p className="text-[#B9C1DC] text-[1.05rem] leading-relaxed max-w-3xl mb-8">
                I have 20 years of experience in software and currently work as an AI Solution Architect at one of the world's top 50 companies. By day I design enterprise AI systems; through CodeInIndia I teach you the exact modern, AI-assisted workflow the industry uses — so you learn to build dynamic websites, SaaS products and apps the way it's actually done in 2026, not the way tutorials taught it in 2015.
              </p>

              {/* Credentials stats */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#233052]">
                <div>
                  <strong className="block font-display text-2xl font-bold text-marigold leading-tight">20 yrs</strong>
                  <span className="text-xs text-[#8A93B5] font-medium uppercase tracking-wide">Industry experience</span>
                </div>
                <div>
                  <strong className="block font-display text-2xl font-bold text-marigold leading-tight">AI Architect</strong>
                  <span className="text-xs text-[#8A93B5] font-medium uppercase tracking-wide">At a world top-50 company</span>
                </div>
                <div>
                  <strong className="block font-display text-2xl font-bold text-marigold leading-tight">1,200+</strong>
                  <span className="text-xs text-[#8A93B5] font-medium uppercase tracking-wide">Students mentored</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ TESTIMONIALS SECTION ============ */}
      <section className="py-20 md:py-24 bg-paper" id="testimonials-sec">
        <div className="wrap">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-line">Student results</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink mb-4 mt-1">
              They started exactly where you are.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[22px]">
            {TESTIMONIALS.map((test, idx) => (
              <motion.article 
                key={test.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="bg-card border border-border-custom rounded-custom p-6.5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  {/* Five stars */}
                  <div className="flex gap-0.5 text-marigold mb-4" aria-label="5 stars rating">
                    {[...Array(test.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current text-marigold" />
                    ))}
                  </div>
                  <p className="text-ink-soft text-[0.95rem] italic leading-relaxed mb-6 font-medium">
                    "{test.quote}"
                  </p>
                </div>

                <div className="flex items-center gap-3.5 border-t border-border-custom/40 pt-4 mt-auto">
                  <div className="w-[42px] h-[42px] rounded-full bg-peacock text-white flex items-center justify-center font-display font-bold text-sm select-none">
                    {test.initials}
                  </div>
                  <div>
                    <b className="block font-sans text-[0.92rem] text-ink font-bold leading-tight">{test.name}</b>
                    <span className="text-[0.8rem] text-muted block mt-0.5">
                      {test.location} · {test.project}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Copyable Invite link widget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 max-w-2xl mx-auto bg-card border border-border-custom rounded-custom p-6 sm:p-8 text-center relative overflow-hidden shadow-sm hover:shadow-custom-sm transition-all"
            id="invite-share-card"
          >
            {/* Subtle background glow */}
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-marigold/5 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-peacock/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 bg-marigold/10 text-marigold-deep dark:text-marigold font-mono text-[0.72rem] font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
                <Users className="w-3.5 h-3.5 animate-pulse" /> Invite Friends & Colleagues
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-ink mb-2">Know someone who wants to learn coding?</h3>
              <p className="text-muted text-[0.92rem] leading-relaxed mb-6 max-w-lg mx-auto">
                Share CodeInIndia with friends, classmates, or colleagues so they can secure their seats in the next batch!
              </p>

              <div className="flex flex-col lg:flex-row items-stretch gap-3.5 max-w-2xl mx-auto">
                <div className="flex-1 bg-paper border border-border-custom px-4 py-2.5 rounded-custom-sm font-mono text-xs text-ink-soft select-all flex items-center justify-between overflow-x-auto whitespace-nowrap min-h-[42px] scrollbar-none">
                  <span>{inviteUrl}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={handleCopyInvite}
                    className="btn btn-primary font-semibold py-2.5 px-5 flex items-center justify-center gap-2 text-sm cursor-pointer whitespace-nowrap flex-1 sm:flex-none"
                    id="copy-invite-link-btn"
                    type="button"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4.5 h-4.5 text-white" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4.5 h-4.5 text-white" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(inviteUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-[#0077b5] hover:bg-[#006297] text-white hover:text-white font-semibold py-2.5 px-5 flex items-center justify-center gap-2 text-sm cursor-pointer whitespace-nowrap transition-all hover:shadow-md flex-1 sm:flex-none"
                    id="share-linkedin-btn"
                  >
                    <Linkedin className="w-4.5 h-4.5 text-white fill-current" />
                    <span>Share on LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ COUNTDOWN BAND SECTION ============ */}
      <section className="py-10 md:py-14" id="countdown-banner">
        <div className="wrap">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-marigold to-marigold-deep rounded-[22px] py-10 px-8 md:px-12 flex flex-wrap justify-between items-center gap-8 shadow-lg text-ink"
          >
            <div className="max-w-md">
              <h3 className="font-display text-2xl md:text-3xl font-extrabold text-ink leading-tight">
                Next live batch starts Sunday, 19 July
              </h3>
              <p className="text-[0.94rem] text-ink/75 font-medium mt-2 leading-relaxed">
                Seats are capped so every student gets doubt-solving time. {seatsLeft} of 200 left.
              </p>
            </div>

            {/* Live interactive countdown timer */}
            <CountdownTimer />

            <div>
              <a 
                href="#register" 
                onClick={handleScrollToRegister}
                className="btn btn-dark w-full sm:w-auto px-8 py-4.5 rounded-full font-bold shadow-md hover:bg-ink/90 transition-colors"
                id="countdown-band-cta"
              >
                Reserve my seat
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ PRICING SECTION ============ */}
      <section id="pricing" className="py-20 md:py-24 bg-card border-y border-border-custom">
        <div className="wrap">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow-line">Simple pricing</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink mb-4 mt-1">
              Start for less than a pizza.
            </h2>
            <p className="text-muted text-[1.08rem] leading-relaxed">
              Try the live masterclass first. Upgrade to the full cohort only if it clicks — most students do.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mt-11">
            {/* Standard Masterclass Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-paper/50 border border-border-custom rounded-custom p-8 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-xl font-bold text-ink mb-1.5">Live Masterclass</h3>
                <p className="text-muted text-[0.9rem] leading-relaxed mb-6">
                  One 3-hour session — build & deploy your first dynamic site.
                </p>
                <div className="font-display text-4xl font-extrabold text-ink mb-1 flex items-baseline gap-2.5">
                  ₹199 
                  <s className="text-lg text-muted font-normal decoration-1">₹1,499</s>
                </div>
                <p className="text-[0.85rem] text-muted font-medium mb-8">One-time · GST included</p>
                
                <ul className="flex flex-col gap-3.5 mb-8 text-[0.94rem] text-ink-soft" id="masterclass-features">
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>3-hour live, hands-on session</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Build + deploy a real website in class</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Certificate of participation</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Recording — lifetime access</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>WhatsApp community access</span>
                  </li>
                </ul>
              </div>

              <a 
                href="#register" 
                onClick={handleScrollToRegister}
                className="btn btn-ghost w-full py-4 text-center justify-center font-bold"
                id="masterclass-purchase-btn"
              >
                Join the masterclass
              </a>
            </motion.div>

            {/* Full 2-Day Workshop Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-card border border-peacock/40 rounded-custom p-8 flex flex-col justify-between relative shadow-sm hover:shadow-md transition-all"
              id="workshop-2day-plan"
            >
              <span className="absolute top-[-14px] left-8 bg-peacock text-white font-mono text-[0.7rem] font-bold py-1.5 px-3.5 rounded-full uppercase tracking-wider shadow-sm select-none">
                BEST FOR SPRINT BUILDERS
              </span>

              <div>
                <h3 className="font-display text-xl font-bold text-ink mb-1.5 mt-2">Full 2-Day Workshop</h3>
                <p className="text-muted text-[0.9rem] leading-relaxed mb-6">
                  Intense weekend builder sprint on 18th and 19th July.
                </p>
                <div className="font-display text-4xl font-extrabold text-ink mb-1 flex items-baseline gap-2.5">
                  ₹2,999 
                  <s className="text-lg text-muted font-normal decoration-1">₹8,999</s>
                </div>
                <p className="text-[0.85rem] text-muted font-medium mb-8">Weekend live · GST included</p>
                
                <ul className="flex flex-col gap-3.5 mb-8 text-[0.94rem] text-ink-soft" id="workshop-features">
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>2 full days (10+ hours of live building)</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Ship & deploy 2 real apps in 48 hours</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Advanced database + payment setup live</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>1-on-1 Q&A during building sessions</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Certificate of Workshop Excellence</span>
                  </li>
                </ul>
              </div>

              <a 
                href="#register" 
                onClick={handleScrollToRegister}
                className="btn btn-ghost w-full py-4 text-center justify-center font-bold border border-peacock text-peacock hover:bg-peacock/5"
                id="workshop-enroll-btn"
              >
                Join 2-Day Workshop
              </a>
            </motion.div>

            {/* Featured Cohort Plan */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card border-2 border-marigold rounded-custom p-8 flex flex-col justify-between relative shadow-lg"
              id="featured-cohort-plan"
            >
              {/* Popular badge */}
              <span className="absolute top-[-14px] left-8 bg-marigold text-ink font-mono text-[0.7rem] font-bold py-1.5 px-3.5 rounded-full uppercase tracking-wider shadow-sm select-none">
                MOST POPULAR
              </span>

              <div>
                <h3 className="font-display text-xl font-bold text-ink mb-1.5 mt-2">2 Weekends Cohort</h3>
                <p className="text-muted text-[0.9rem] leading-relaxed mb-6">
                  Everything: websites, SaaS, apps — with mentor reviews.
                </p>
                <div className="font-display text-4xl font-extrabold text-ink mb-1 flex items-baseline gap-2.5">
                  ₹4,999 
                  <s className="text-lg text-muted font-normal decoration-1">₹14,999</s>
                </div>
                <p className="text-[0.85rem] text-muted font-medium mb-8">One-time · EMI available · GST included</p>
                
                <ul className="flex flex-col gap-3.5 mb-8 text-[0.94rem] text-ink-soft animate-pulse-once" id="cohort-features">
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>8 live classes + weekly doubt sessions</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Ship 4 real projects, reviewed by mentors</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>SaaS payments setup (Razorpay) done with you</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Play Store publishing walkthrough</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span>Freelance pricing & client-hunting playbook</span>
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <Check className="w-5 h-5 text-peacock flex-none mt-0.5" />
                    <span className="font-semibold text-ink">Verified certificate + LinkedIn badge</span>
                  </li>
                </ul>
              </div>

              <a 
                href="#register" 
                onClick={handleScrollToRegister}
                className="btn btn-primary w-full py-4 text-center justify-center font-bold"
                id="cohort-enroll-btn"
              >
                Enroll in the cohort
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ============ FAQ SECTION ============ */}
      <section id="faq" className="py-20 md:py-24 bg-paper">
        <div className="wrap">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="eyebrow-line">Questions</span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-ink mb-4 mt-1">
              Everything people ask before joining.
            </h2>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* ============ REGISTER SECTION ============ */}
      <section id="register" className="py-14 md:py-20 bg-paper">
        <div className="wrap">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border-custom rounded-3xl p-8 md:p-14 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start shadow-sm"
          >
            <div>
              <span className="eyebrow-line">Reserve your seat</span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-ink mb-6 mt-1 leading-tight">
                Your first project goes live on 19 July.
              </h2>
              
              <ul className="flex flex-col gap-4 mt-6 text-[0.97rem] text-ink-soft">
                <li className="flex gap-3 items-start">
                  <span className="w-5 h-5 rounded-full bg-peacock/10 text-peacock flex items-center justify-center text-xs font-extrabold mt-0.5 flex-none">✓</span>
                  <span>Instant confirmation on WhatsApp</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-5 h-5 rounded-full bg-peacock/10 text-peacock flex items-center justify-center text-xs font-extrabold mt-0.5 flex-none">✓</span>
                  <span>Zoom link + prep checklist sent immediately</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-5 h-5 rounded-full bg-peacock/10 text-peacock flex items-center justify-center text-xs font-extrabold mt-0.5 flex-none">✓</span>
                  <span>₹199 masterclass fully adjustable against the cohort fee</span>
                </li>
                <li className="flex gap-3 items-start">
                  <span className="w-5 h-5 rounded-full bg-peacock/10 text-peacock flex items-center justify-center text-xs font-extrabold mt-0.5 flex-none">✓</span>
                  <span>Batch capped at 200 — {seatsLeft} seats left</span>
                </li>
              </ul>
            </div>

            {/* Dynamic, validated React Register Form */}
            <div className="w-full bg-paper/30 border border-border-custom/50 rounded-2xl p-4 sm:p-6 lg:p-8">
              {seatsLeft < 20 && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-400 flex items-start gap-3"
                  id="almost-full-banner"
                >
                  <span className="relative flex h-3 w-3 mt-1.5 flex-none">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                  </span>
                  <div>
                    <div className="font-display font-bold text-sm text-rose-800 dark:text-rose-300 flex items-center gap-1.5 flex-wrap">
                      <span>ALMOST FULL: Only {seatsLeft} seats left!</span>
                      <span className="bg-rose-500 text-white font-mono text-[0.62rem] px-1.5 py-0.5 rounded uppercase font-extrabold tracking-wide">
                        Urgent
                      </span>
                    </div>
                    <p className="text-xs text-rose-700/80 dark:text-rose-400/80 mt-1 leading-relaxed">
                      Due to 1-on-1 mentor reviews and live doubt solving, we strictly limit batch size. Complete your registration below to guarantee your spot.
                    </p>
                  </div>
                </motion.div>
              )}
              <RegisterForm />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ FOOTER SECTION ============ */}
      <footer className="bg-ink text-[#8A93B5] pt-14 pb-24 md:pb-12 border-t border-[#233052]" id="app-footer">
        <div className="wrap">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#232C4A]">
            <div>
              <a 
                href="#top" 
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#top')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="font-display font-extrabold text-[1.32rem] no-underline flex items-center gap-2.5 text-white"
                id="footer-logo"
              >
                <span className="w-3 h-3 rounded-[3px] bg-gradient-to-br from-marigold to-marigold-deep transform rotate-45"></span>
                <span>Code<em className="not-italic text-marigold-deep">In</em>India</span>
              </a>
              <p className="text-sm text-[#8A93B5]/80 mt-4 leading-relaxed max-w-[280px]">
                Live classes that turn beginners into builders — dynamic websites, SaaS products and apps, taught in Hindi + English.
              </p>
            </div>

            <div>
              <h4 className="font-display text-white text-[0.92rem] font-bold mb-4 uppercase tracking-wider">Course</h4>
              <ul className="flex flex-col gap-2.5 text-sm">
                <li>
                  <a href="#build" onClick={(e) => { e.preventDefault(); document.querySelector('#build')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                    What you'll build
                  </a>
                </li>
                <li>
                  <a href="#curriculum" onClick={(e) => { e.preventDefault(); document.querySelector('#curriculum')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                    Curriculum
                  </a>
                </li>
                <li>
                  <a href="#pricing" onClick={(e) => { e.preventDefault(); document.querySelector('#pricing')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#faq" onClick={(e) => { e.preventDefault(); document.querySelector('#faq')?.scrollIntoView({ behavior: 'smooth' }); }} className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-white text-[0.92rem] font-bold mb-4 uppercase tracking-wider">Contact</h4>
              <ul className="flex flex-col gap-2.5 text-sm">
                <li>
                  <a href="mailto:hello@codeinindia.in" className="hover:text-white transition-colors">
                    hello@codeinindia.in
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    WhatsApp us
                  </a>
                </li>
                <li>
                  <a href="#register" onClick={handleScrollToRegister} className="hover:text-white transition-colors">
                    Reserve a seat
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-white text-[0.92rem] font-bold mb-4 uppercase tracking-wider">Legal</h4>
              <ul className="flex flex-col gap-2.5 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Terms of use</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Refund policy</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap justify-between gap-4 pt-6 text-[0.82rem] text-[#8A93B5]/60 font-medium font-sans">
            <span>© 2026 CodeInIndia. Made with ☕ in Delhi.</span>
            <span>codeinindia.in</span>
          </div>
        </div>
      </footer>

      {/* ============ FLOATING WHATSAPP BUTTON ============ */}
      <a 
        className="fixed bottom-6 right-24 z-40 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer"
        href="https://wa.me/919999999999?text=Hi!%20I%20want%20to%20know%20more%20about%20CodeInIndia%20classes."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        id="floating-wa-btn"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="#ffffff" className="w-7 h-7 flex-none">
          <path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4 0-.5.2-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3z"/>
        </svg>
      </a>

      {/* ============ FLOATING MENTOR CHAT WIDGET ============ */}
      <MentorChatWidget />

      {/* ============ STICKY MOBILE CTA BANNER ============ */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-40 bg-ink py-3 px-5 flex md:hidden items-center justify-between gap-4 border-t border-[#233052] shadow-[0_-4px_16px_rgba(23,30,51,0.15)]"
        id="sticky-mobile-cta-banner"
      >
        <span className="text-white text-[0.85rem] font-bold">
          Batch starts 19 July · ₹199
        </span>
        <a 
          className="btn btn-primary px-5 py-2.5 text-xs font-extrabold shadow-sm"
          href="#register"
          onClick={handleScrollToRegister}
        >
          Reserve seat
        </a>
      </div>
    </div>
  );
}
