const LegalNoticePage = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto prose prose-orange">
      <h1 className="text-4xl font-bold mb-8">Legal Notice</h1>
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Company Information</h2>
        <p className="text-gray-600 leading-relaxed">
          Hotel Lunar is operated by Lunar Hospitality Group.
          Registered Office: Jl. Kemang Raya No. 10, Jakarta Selatan, Indonesia.
          Business Registration Number: 1234567890
        </p>
      </section>
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
        <p className="text-gray-600 leading-relaxed">
          All content on this website, including text, graphics, logos, and images, is the property of Hotel Lunar or its content suppliers and is protected by international copyright laws.
        </p>
      </section>
    </div>
  );
};
export default LegalNoticePage;
