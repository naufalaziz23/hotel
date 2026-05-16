const PrivacyPage = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto prose prose-orange">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
      <p className="text-gray-600 mb-6 italic">Last Updated: May 16, 2026</p>
      
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
        <p className="text-gray-600 leading-relaxed">
          At Hotel Lunar, we collect information that you provide directly to us when you make a reservation, 
          sign up for our newsletter, or contact us. This may include your name, email address, phone number, 
          and payment information.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          We use the information we collect to:
        </p>
        <ul className="list-disc pl-6 text-gray-600 space-y-2">
          <li>Process and manage your reservations</li>
          <li>Communicate with you about your stay</li>
          <li>Send you marketing communications (if you've opted in)</li>
          <li>Improve our services and website experience</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">3. Data Security</h2>
        <p className="text-gray-600 leading-relaxed">
          We implement appropriate technical and organizational measures to protect your personal data 
          against unauthorized or unlawful processing and against accidental loss, destruction, or damage.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">4. Contact Us</h2>
        <p className="text-gray-600 leading-relaxed">
          If you have any questions about this Privacy Policy, please contact us at privacy@hotellunar.com.
        </p>
      </section>
    </div>
  );
};

export default PrivacyPage;
