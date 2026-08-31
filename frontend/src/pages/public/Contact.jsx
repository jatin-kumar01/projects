import React, { useState } from 'react';
import { Mail, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card.jsx';
import { Button } from '../../components/ui/Button.jsx';
import { Input } from '../../components/ui/Input.jsx';
import { Textarea } from '../../components/ui/Textarea.jsx';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-dark-950 py-16 px-4 max-w-4xl mx-auto space-y-10 text-dark-100">
      <div className="text-center space-y-3">
        <h1 className="text-4xl font-black text-white">Contact Platform Support</h1>
        <p className="text-dark-300 text-sm">Have questions or need enterprise assistance? Get in touch with our team.</p>
      </div>

      <Card className="p-8">
        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bold text-white">Message Delivered</h3>
            <p className="text-xs text-dark-300">Thank you for contacting SkillBid support. Our team will respond within 24 hours.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input label="Your Name" placeholder="Jane Doe" required />
            <Input label="Email Address" type="email" placeholder="jane@company.com" icon={Mail} required />
            <Textarea label="Message" placeholder="Describe your inquiry..." rows={5} required />
            <Button type="submit" icon={Send} className="w-full">Send Inquiry</Button>
          </form>
        )}
      </Card>
    </div>
  );
}
