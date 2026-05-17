import { IoLocationOutline, IoCallOutline, IoMailOutline } from "react-icons/io5";

export default function ContactPage() {
  return (
    <div className="pt-24 min-h-screen bg-gray-50/30">
      <div className="max-w-screen-xl mx-auto px-4 py-16">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-xs font-black uppercase tracking-widest mb-4">
            Contact Support
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">Get In <span className="text-orange-500">Touch</span></h1>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto text-lg">
            Have questions or need assistance? Our dedicated team is here to help you 24/7.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          <ContactCard 
            title="Address" 
            content="123 Luxury Lane, Star City, SC 54321" 
            icon={<IoLocationOutline size={32} />}
          />
          <ContactCard 
            title="Phone" 
            content="+1 (234) 567-8900" 
            icon={<IoCallOutline size={32} />}
          />
          <ContactCard 
            title="Email" 
            content="hello@hotellunar.com" 
            icon={<IoMailOutline size={32} />}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Form Section */}
          <div className="bg-white rounded-[2.5rem] shadow-xl shadow-black/5 overflow-hidden border border-gray-100 p-10 md:p-12">
            <h2 className="text-2xl font-black text-gray-900 mb-8">Send Us a Message</h2>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest ml-1">Full Name</label>
                  <input type="text" className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:bg-white focus:border-orange-500 transition-all font-medium" placeholder="Your Name" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
                  <input type="email" className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:bg-white focus:border-orange-500 transition-all font-medium" placeholder="your@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest ml-1">Subject</label>
                <input type="text" className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:bg-white focus:border-orange-500 transition-all font-medium" placeholder="How can we help?" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest ml-1">Message</label>
                <textarea rows={4} className="w-full p-4 bg-gray-50 border border-transparent rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:bg-white focus:border-orange-500 transition-all resize-none font-medium" placeholder="Write your message here..."></textarea>
              </div>
              <button className="w-full py-4 bg-[#0f172a] text-white font-black rounded-2xl hover:bg-orange-500 transition-all shadow-xl hover:shadow-orange-500/20 transform active:scale-[0.98] uppercase tracking-widest text-sm">
                Send Message
              </button>
            </form>
          </div>

          {/* Map Section */}
          <div className="h-full min-h-[400px] bg-white rounded-[2.5rem] shadow-xl shadow-black/5 overflow-hidden border border-gray-100 p-4">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8354345093643!2d144.9537353153166!3d-37.81627977975124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad65d4c2b349649%3A0xb6899234e561db11!2sEnvato!5e0!3m2!1sen!2sau!4v1621254340542!5m2!1sen!2sau" 
              width="100%" 
              height="100%" 
              style={{ border: 0, borderRadius: '1.5rem' }} 
              allowFullScreen={true} 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactCard({ title, content, icon }: { title: string, content: string, icon: React.ReactNode }) {
  return (
    <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-gray-100 text-center hover:shadow-xl hover:-translate-y-1 transition-all group">
      <div className="text-orange-500 mb-6 bg-orange-50 w-16 h-16 flex items-center justify-center rounded-2xl mx-auto group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
        {icon}
      </div>
      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-[0.2em] mb-2">{title}</h3>
      <p className="text-xl font-black text-gray-900 tracking-tight">{content}</p>
    </div>
  );
}
