"use client";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { IoTrashOutline, IoCalendarOutline, IoChevronForward, IoLockClosedOutline } from "react-icons/io5";

// Declare snap on window
declare global {
  interface Window {
    snap: any;
  }
}

const CheckoutContent = () => {
  const searchParams = useSearchParams();
  const [promoCode, setPromoCode] = useState("");
  const [cartItems, setCartItems] = useState<any[]>([]);
  
  // Customer details for payment
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    console.log("=== MIDTRANS DEBUG ===");
    console.log("Client Key from Env:", process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY);
    console.log("======================");
  }, []);

  useEffect(() => {
    const title = searchParams.get("title");
    const price = searchParams.get("price");
    const image = searchParams.get("image");

    if (title && price && image) {
      setCartItems([
        {
          id: Date.now(),
          title: title,
          image: image,
          price: parseInt(price),
          nights: 2, // Default nights
          checkIn: "2026-06-12",
          checkOut: "2026-06-14",
        }
      ]);
    }
  }, [searchParams]);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.nights), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handlePayment = async () => {
    if (cartItems.length === 0) return;
    setIsProcessing(true);

    const roomIdStr = searchParams.get("roomId");
    const roomId = roomIdStr ? parseInt(roomIdStr) : 0;

    try {
      const orderId = `LUNAR-${Date.now()}`;
      
      // Hit our API to generate Snap Token
      const response = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId,
          grossAmount: total,
          customerName,
          customerEmail,
          roomTitle: cartItems[0].title
        }),
      });

      const data = await response.json();

      if (data.token) {
        // Trigger Midtrans Snap Popup
        window.snap.pay(data.token, {
          onSuccess: async function (result: any) {
            alert("Payment success!");
            console.log(result);
            
            // Simpan ke database
            try {
              await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  checkIn: cartItems[0].checkIn,
                  checkOut: cartItems[0].checkOut,
                  status: "Confirmed",
                  amount: total,
                  roomId: roomId,
                  customerName: customerName,
                  customerEmail: customerEmail
                })
              });
            } catch (err) {
              console.error("Failed to save booking to db", err);
            }

            window.location.href = "/myreservations"; // Redirect after success
          },
          onPending: function (result: any) {
            alert("Waiting your payment!");
            console.log(result);
          },
          onError: function (result: any) {
            alert("Payment failed!");
            console.log(result);
          },
          onClose: function () {
            alert("You closed the popup without finishing the payment");
          }
        });
      } else {
        alert("Failed to get payment token: " + (data.error || "Unknown error"));
      }
    } catch (error) {
      console.error("Error initiating payment:", error);
      alert("Error initiating payment. Check console.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="pt-40 pb-20 px-4 text-center max-w-screen-xl mx-auto">
        <div className="bg-white p-12 rounded-3xl shadow-sm border border-dashed border-gray-200">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
          <p className="text-gray-500 mb-8">Looks like you haven't added any rooms to your booking yet.</p>
          <Link href="/rooms" className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-600 transition-all">
            Browse Our Rooms
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Load Midtrans Snap JS Script */}
      <Script 
        src="https://app.sandbox.midtrans.com/snap/snap.js" 
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
        strategy="lazyOnload"
      />
      
      <div className="pt-32 pb-20 px-4 max-w-screen-xl mx-auto">
        <h1 className="text-4xl font-black text-gray-900 mb-10">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row gap-6 relative group">
                <div className="relative w-full md:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src={item.image} fill alt={item.title} className="object-cover" />
                </div>
                
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1">{item.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                        <div className="flex items-center gap-1">
                          <IoCalendarOutline className="text-orange-500" />
                          <span>{item.checkIn} to {item.checkOut}</span>
                        </div>
                        <div className="font-medium text-orange-500">
                          {item.nights} Nights
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <IoTrashOutline size={20} />
                    </button>
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div className="text-sm text-gray-500">
                      Rp {item.price.toLocaleString('id-ID')} / night
                    </div>
                    <div className="text-xl font-black text-gray-900">
                      Rp {(item.price * item.nights).toLocaleString('id-ID')}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="bg-white p-6 rounded-2xl border border-gray-100 mt-6">
              <h3 className="font-bold text-gray-900 mb-4">Guest Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Full Name</label>
                  <input 
                    type="text" 
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Email Address</label>
                  <input 
                    type="email" 
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-6">
            <div className="bg-[#0f172a] text-white p-8 rounded-3xl shadow-xl">
              <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">Rp {subtotal.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Service Fee (10%)</span>
                  <span className="text-white font-medium">Rp {tax.toLocaleString('id-ID')}</span>
                </div>
                <div className="pt-4 border-t border-white/10 flex justify-between items-end">
                  <span className="text-lg font-bold">Total</span>
                  <span className="text-3xl font-black text-orange-400">Rp {total.toLocaleString('id-ID')}</span>
                </div>
              </div>
              
              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full py-4 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-2 group ${
                  isProcessing ? 'bg-gray-600 text-gray-300 cursor-not-allowed' : 'bg-orange-500 text-white hover:bg-orange-600'
                }`}
              >
                {isProcessing ? 'Processing...' : 'Complete Payment'}
                {!isProcessing && <IoChevronForward className="group-hover:translate-x-1 transition-transform" />}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500">
                <IoLockClosedOutline />
                Secure payment by Midtrans
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const CheckoutPage = () => {
  return (
    <Suspense fallback={<div className="pt-40 text-center">Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
};

export default CheckoutPage;
