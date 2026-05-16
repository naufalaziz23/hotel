const CookiesPage = () => {
  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto prose prose-orange">
      <h1 className="text-4xl font-bold mb-8">Cookie Policy</h1>
      <p className="text-gray-600 mb-10 leading-relaxed">
        Hotel Lunar uses cookies to enhance your browsing experience, serve personalized ads or content, 
        and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
      </p>
      
      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">What are Cookies?</h2>
        <p className="text-gray-600 leading-relaxed">
          Cookies are small text files that are stored on your computer or mobile device when you visit a website. 
          They are widely used to make websites work more efficiently and provide information to the owners of the site.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-2xl font-bold mb-4">How We Use Cookies</h2>
        <ul className="list-disc pl-6 text-gray-600 space-y-2">
          <li><strong>Essential Cookies:</strong> Necessary for the website to function properly.</li>
          <li><strong>Analytics Cookies:</strong> Help us understand how visitors interact with the website.</li>
          <li><strong>Marketing Cookies:</strong> Used to track visitors across websites to display relevant ads.</li>
        </ul>
      </section>
    </div>
  );
};
export default CookiesPage;
