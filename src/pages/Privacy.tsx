import React from 'react';

export default function Privacy() {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-serif text-[#0A192F] mb-8">Privacy Policy</h1>
        <div className="prose prose-lg text-gray-600">
          <p className="mb-6">Last updated: March 18, 2026</p>
          
          <h2 className="text-2xl font-serif text-[#0A192F] mt-12 mb-4">1. Information We Collect</h2>
          <p className="mb-6">
            BAID HOTEL Mohammedia collects personal information that you provide directly to us when you make a reservation, register for an account, or contact us. This may include your name, email address, phone number, and payment information.
          </p>

          <h2 className="text-2xl font-serif text-[#0A192F] mt-12 mb-4">2. How We Use Your Information</h2>
          <p className="mb-6">
            We use the information we collect to process your bookings, provide customer support, send you administrative messages, and improve our services. We do not sell your personal information to third parties.
          </p>

          <h2 className="text-2xl font-serif text-[#0A192F] mt-12 mb-4">3. Data Security</h2>
          <p className="mb-6">
            We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, or destruction.
          </p>

          <h2 className="text-2xl font-serif text-[#0A192F] mt-12 mb-4">4. Your Rights</h2>
          <p className="mb-6">
            You have the right to access, correct, or delete your personal information. Please contact our concierge team if you wish to exercise these rights.
          </p>
        </div>
      </div>
    </div>
  );
}
