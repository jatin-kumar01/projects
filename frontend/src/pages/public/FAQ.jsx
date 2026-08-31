import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Badge } from '../../components/ui/Badge.jsx';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { q: 'How does SkillBid escrow work?', a: 'When a client hires a freelancer, milestone funds are safely locked in an automated escrow vault. The funds are released to the freelancer only when the client approves the submitted deliverable.' },
    { q: 'What AI tools are included in SkillBid?', a: 'SkillBid includes 10 native AI tools: Proposal Generator, Skill Gap Analyzer, Resume Analyzer, Resume Builder, Portfolio Reviewer, Career Roadmap, Interview Prep, Salary Estimator, Profile Optimizer, and Job Recommendation Engine.' },
    { q: 'How is bidding concurrency handled?', a: 'Our Spring Boot backend utilizes single-node Redis Lua scripts and PostgreSQL transactional isolation to ensure zero over-bids and atomic bid execution under high concurrency.' },
    { q: 'Can clients request work revisions?', a: 'Yes! Clients can review submitted work and choose to either approve and release milestone payment or submit revision feedback directly to the freelancer.' },
    { q: 'How are disputes managed?', a: 'SkillBid administrators oversee the platform dispute panel to review milestone deliverables, communication history, and issue resolution.' }
  ];

  return (
    <div className="min-h-screen bg-dark-950 py-16 px-4 max-w-4xl mx-auto space-y-10 text-dark-100">
      <div className="text-center space-y-3">
        <Badge variant="primary">KNOWLEDGE BASE</Badge>
        <h1 className="text-4xl font-black text-white">Frequently Asked Questions</h1>
        <p className="text-dark-300 text-sm">Everything you need to know about bidding, escrow, and platform tools.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <Card key={idx} className="p-6 cursor-pointer" onClick={() => setOpenIndex(isOpen ? -1 : idx)}>
              <div className="flex items-center justify-between font-bold text-white text-base">
                <span>{faq.q}</span>
                {isOpen ? <ChevronUp className="w-5 h-5 text-indigo-400" /> : <ChevronDown className="w-5 h-5 text-dark-400" />}
              </div>
              {isOpen && <p className="mt-3 text-xs text-dark-300 leading-relaxed border-t border-dark-800 pt-3">{faq.a}</p>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
