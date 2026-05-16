const TermsPage = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto prose prose-orange">
      <h1 className="text-4xl font-bold mb-8">Terms & Conditions</h1>
      <p className="text-gray-600 mb-6 italic">Last Updated: May 16, 2026</p>
      
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">1. Booking and Reservations</h2>
        <p className="text-gray-600 leading-relaxed">
          By making a reservation at Hotel Lunar, you agree to provide accurate and complete information. 
          Reservations are subject to availability and confirmation.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">2. Cancellation Policy</h2>
        <p className="text-gray-600 leading-relaxed">
          Cancellations must be made at least 48 hours before the scheduled check-in time to receive a full refund. 
          Late cancellations may be subject to a one-night stay fee.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">3. Guest Conduct</h2>
        <p className="text-gray-600 leading-relaxed">
          Guests are expected to behave in a respectful manner and comply with hotel rules. 
          The hotel reserves the right to terminate the stay of any guest whose conduct is deemed inappropriate.
        </p>
      </section>
    </div>
  );
};

export default TermsPage;
