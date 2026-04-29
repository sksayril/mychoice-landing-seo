import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone, Clock, Send } from "lucide-react";

export const metadata = {
  title: "Contact Us | MyChoice Premium Cooking Oils",
  description: "Get in touch with MyChoice. We'd love to hear from you regarding our premium cooking oils, bulk orders, or general inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-mychoice-cream/30">
      <Navbar />
      
      {/* Header */}
      <div className="pt-32 pb-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-mychoice-green font-serif mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have a question about our products, need health advice, or looking for bulk orders? 
            Our team is here to assist you with anything you need.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Information & Form */}
            <div>
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-mychoice-green font-serif mb-6">Get In Touch</h2>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and our customer support team will get back to you within 24 hours.
                </p>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-mychoice-green focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                      <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-mychoice-green focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                    <input type="text" id="subject" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-mychoice-green focus:border-transparent outline-none transition-all" placeholder="How can we help you?" />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                    <textarea id="message" rows="5" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-mychoice-green focus:border-transparent outline-none transition-all resize-none" placeholder="Write your message here..."></textarea>
                  </div>
                  
                  <button type="button" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-bold rounded-lg text-white bg-mychoice-green hover:bg-mychoice-darkgreen shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-mychoice-green">
                    Send Message
                    <Send className="ml-2 h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>

            {/* Google Maps & Details */}
            <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100 flex flex-col">
              <h2 className="text-2xl font-bold text-gray-900 mb-8 font-serif">Contact Information</h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-mychoice-cream p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-mychoice-green" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900">Head Office</h3>
                    <p className="text-gray-600 mt-1">123 Health Avenue, Nutrition City<br />New Delhi, India 110001</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-mychoice-cream p-3 rounded-full">
                    <Phone className="h-6 w-6 text-mychoice-green" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900">Phone</h3>
                    <p className="text-gray-600 mt-1">+91 98765 43210<br />Toll Free: 1800-123-4567</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-mychoice-cream p-3 rounded-full">
                    <Mail className="h-6 w-6 text-mychoice-green" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900">Email</h3>
                    <p className="text-gray-600 mt-1">info@mychoiceproducts.com<br />support@mychoiceproducts.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="flex-shrink-0 bg-mychoice-cream p-3 rounded-full">
                    <Clock className="h-6 w-6 text-mychoice-green" />
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-900">Working Hours</h3>
                    <p className="text-gray-600 mt-1">Monday - Saturday: 9:00 AM - 6:00 PM<br />Sunday: Closed</p>
                  </div>
                </div>
              </div>
              
              {/* Google Maps Embed */}
              <div className="flex-grow w-full h-64 md:h-auto rounded-xl overflow-hidden shadow-inner border border-gray-200">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d224346.54005852508!2d77.04417122114524!3d28.52721814144422!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x52c2b7494e204dce!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '300px' }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
