import React, { useState } from "react";
import { useQuote } from "../contexts/QuoteContext";
import { IMAGES } from "../constants/images";
import Icon from "../components/Icon";
import AnimatedSection from "../components/AnimatedSection";
import PageHero from "../components/PageHero";
import { API_ENDPOINTS } from "../config/api";

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const ContactPage: React.FC = () => {
  
  const contactData = {
    phone: {
      display: "+61 414 090 534",
      link: "tel:+61414090534"
    },
    email: {
      primary: "info@kpsolarenergy.com"
    },
    address: {
      full: "26 Winmalee Dr, Glen Waverley VIC 3150, Australia",
      googleMapsLink: "https://maps.google.com/?q=26+Winmalee+Dr+Glen+Waverley+VIC+3150+Australia"
    },
    businessHours: {
      weekdays: "Mon-Fri: 8AM-6PM",
      saturday: "Sat: 9AM-4PM",
      sunday: "Sun: Closed"
    },
    serviceAreas: [
      "Glen Waverley",
      "Melbourne",
      "Monash",
      "Eastern Suburbs",
      "Greater Melbourne"
    ]
  };

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[+]?[0-9\s\-()]{8,15}$/;
    return phoneRegex.test(phone);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      alert('Please fill in all required fields before submitting.');
      return;
    }

    if (!validateEmail(formData.email)) {
      alert('Please enter a valid email address.');
      return;
    }

    if (formData.phone && !validatePhone(formData.phone)) {
      alert('Please enter a valid phone number (8-15 digits).');
      return;
    }

    try {
      const response = await fetch(API_ENDPOINTS.CONTACTS, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log('✅ Contact form saved to database');
      } else {
        console.error('❌ Failed to save contact form to database');
      }
    } catch (error) {
      console.error('❌ Error saving contact form:', error);
    }

    const message = `📞 *CONTACT MESSAGE* 📞

👤 *Contact Information:*
• Name: ${formData.name}
• Email: ${formData.email}
• Phone: ${formData.phone || 'Not provided'}

📋 *Subject:* ${formData.subject}

💬 *Message:*
${formData.message}

---
Please respond to this inquiry. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/61414090534?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });

    alert("Thank you for your message! You're being redirected to WhatsApp to complete your inquiry.");
  };

  const contactInfo = [
    {
      icon: "phone",
      title: "Phone",
      details: [
        { text: contactData.phone.display, link: contactData.phone.link, type: "phone" }
      ],
      description: "Call us for immediate assistance"
    },
    {
      icon: "email",
      title: "Email",
      details: [
        { text: contactData.email.primary, link: `mailto:${contactData.email.primary}`, type: "email" }
      ],
      description: "Send us your questions anytime"
    },
    {
      icon: "location",
      title: "Address",
      details: [
        {
          text: contactData.address.full,
          link: contactData.address.googleMapsLink,
          type: "address"
        }
      ],
      description: "Visit our showroom and office"
    },
    {
      icon: "clock",
      title: "Business Hours",
      details: [
        { text: contactData.businessHours.weekdays, link: null, type: "text" },
        { text: contactData.businessHours.saturday, link: null, type: "text" },
        { text: contactData.businessHours.sunday, link: null, type: "text" }
      ],
      description: "We're here when you need us"
    }
  ];

  return (
    <div className="min-h-screen">
      <PageHero
        title="Contact KP Solar"
        subtitle="Ready to start your solar journey? Get in touch with our expert team for a free consultation and personalized quote."
        backgroundImage={IMAGES.backgrounds.solarBlueSky}
        gradientFrom="from-green-900/60"
        gradientTo="to-green-700/30"
        primaryButtonText="Get Instant Quote"
        subtitleColor="text-green-100"
      />

      <AnimatedSection animation="animate-fade-in-up" delay={200}>
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="bg-white rounded-xl shadow-lg p-8 animate-fade-in-left hover:shadow-xl transition-all duration-300">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="(555) 123-4567"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      >
                        <option value="">Select a subject</option>
                        <option value="residential-quote">Residential Solar Quote</option>
                        <option value="commercial-quote">Commercial Solar Quote</option>
                        <option value="battery-storage">Battery Storage Inquiry</option>
                        <option value="maintenance">Maintenance & Support</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Tell us about your solar needs..."
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105"
                  >
                    Send Message
                  </button>
                </form>
              </div>

              <div className="space-y-8 animate-fade-in-right">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-6">Get in Touch</h2>
                  <p className="text-lg text-gray-600 mb-8">
                    We're here to help you make the switch to clean, renewable energy. Contact us today for expert advice and personalized solutions.
                  </p>
                </div>

                <div className="grid gap-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                          <Icon
                            name={info.icon}
                            size={24}
                            className="text-white"
                          />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                          {info.details.map((detail, idx) => (
                            <div key={idx} className="mb-1">
                              {detail.link ? (
                                <a
                                  href={detail.link}
                                  target={detail.type === 'address' ? '_blank' : undefined}
                                  rel={detail.type === 'address' ? 'noopener noreferrer' : undefined}
                                  className="text-green-600 hover:text-green-700 transition-colors"
                                >
                                  {detail.text}
                                </a>
                              ) : (
                                <span className="text-gray-600">{detail.text}</span>
                              )}
                            </div>
                          ))}
                          <p className="text-sm text-gray-500 mt-2">{info.description}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection animation="animate-fade-in-up" delay={400}>
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Service Areas</h2>
              <p className="text-lg text-gray-600">
                We proudly serve the greater Melbourne area and surrounding suburbs
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {contactData.serviceAreas.map((area, index) => (
                <div
                  key={index}
                  className="bg-gray-50 rounded-lg p-4 text-center hover:bg-green-50 transition-colors duration-300"
                >
                  <span className="text-gray-700 font-medium">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>
    </div>
  );
};

export default ContactPage; 