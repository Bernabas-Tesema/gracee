import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">Legal</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#003E86]">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#4A627D]">
          Grace Software Development &amp; Skill Center PLC respects your privacy and is committed to protecting the personal information you share with us.
        </p>
        <div className="space-y-4 text-sm text-[#0D2444] leading-relaxed">
          <h2 className="font-display text-lg font-bold text-[#003E86]">1. Information We Collect</h2>
          <p className="text-[#4A627D]">
            When you submit a contact inquiry or register for a course at Grace Skill Center, we collect only the details you provide (such as your name, email address, phone number, and inquiry or training preferences).
          </p>
          <h2 className="font-display text-lg font-bold text-[#003E86]">2. How We Use Information</h2>
          <p className="text-[#4A627D]">
            We use your information strictly to respond to your project inquiries, coordinate training registrations, and deliver requested services. We never sell or rent personal data to third parties.
          </p>
          <h2 className="font-display text-lg font-bold text-[#003E86]">3. Data Security &amp; Retention</h2>
          <p className="text-[#4A627D]">
            Access to submitted inquiries and student registrations is restricted to authorized Grace personnel using role-based access controls.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs font-bold uppercase tracking-widest text-[#0087CD]">Legal</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#003E86]">
          Terms and Conditions
        </h1>
        <div className="space-y-4 text-sm text-[#0D2444] leading-relaxed">
          <h2 className="font-display text-lg font-bold text-[#003E86]">1. Services &amp; Proposals</h2>
          <p className="text-[#4A627D]">
            All software development, consulting, and digital service engagements are governed by mutually agreed project scopes, timelines, and written agreements.
          </p>
          <h2 className="font-display text-lg font-bold text-[#003E86]">2. Grace Skill Center Training</h2>
          <p className="text-[#4A627D]">
            Course schedules, formats, and enrollment availability are managed by the Grace Skill Center administration. Submitting a registration form initiates enrollment review and confirmation.
          </p>
          <h2 className="font-display text-lg font-bold text-[#003E86]">3. Intellectual Property</h2>
          <p className="text-[#4A627D]">
            All brand assets, course materials, and platform content on this website belong to Grace Software Development &amp; Skill Center PLC unless otherwise stated.
          </p>
        </div>
      </div>
    </div>
  );
};
