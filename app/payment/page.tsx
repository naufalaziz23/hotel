import { FaCreditCard, FaPaypal, FaApplePay, FaGooglePay } from "react-icons/fa";

const PaymentMethodsPage = () => {
  const methods = [
    { name: "Credit Card", icon: <FaCreditCard className="text-3xl" />, desc: "Visa, Mastercard, American Express" },
    { name: "PayPal", icon: <FaPaypal className="text-3xl" />, desc: "Quick and secure online payment" },
    { name: "Apple Pay", icon: <FaApplePay className="text-3xl" />, desc: "Secure payment for iOS users" },
    { name: "Google Pay", icon: <FaGooglePay className="text-3xl" />, desc: "Fast checkout for Android users" },
  ];

  return (
    <div className="pt-32 pb-20 px-4 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">Payment Methods</h1>
      <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">
        We offer various secure payment options to make your booking process as smooth as possible.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {methods.map((m, idx) => (
          <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-6">
            <div className="text-orange-500">{m.icon}</div>
            <div>
              <h3 className="font-bold text-gray-900">{m.name}</h3>
              <p className="text-gray-500 text-sm">{m.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default PaymentMethodsPage;
