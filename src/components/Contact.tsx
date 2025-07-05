import React, { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

interface FormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
}

const contactData = {
  phone: {
    primary: "+61414090534",
    display: "+61 414 090 534"
  },
  address: {
    street: "26 Winmalee Dr",
    suburb: "Glen Waverley",
    state: "VIC",
    postcode: "3150",
    country: "Australia"
  },
  businessHours: {
    weekdays: "Mon-Fri: 8AM-6PM"
  },
  email: {
    primary: "info@kpsolarenergy.com"
  }
};

const faqs = [
  {
    question: "How much can I save with solar panels?",
    answer: "Most homeowners save 70-90% on their electricity bills. Savings depend on your current usage, roof size, and local electricity rates.",
  },
  {
    question: "How long does installation take?",
    answer: "Typical residential installations take 1-3 days. The entire process from consultation to activation usually takes 4-8 weeks.",
  },
  {
    question: "What warranty do you provide?",
    answer: "We offer 25-year warranties on solar panels, 12-25 years on inverters, and 10 years on installation workmanship.",
  },
  {
    question: "Do solar panels work in cloudy weather?",
    answer: "Yes! Solar panels still generate electricity on cloudy days, though at reduced efficiency. They work with diffused sunlight.",
  },
];

const Contact: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
  });
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "50px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[+]?[0-9\s\-()]{8,15}$/;
    return phoneRegex.test(phone);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert('Please fill in all required fields (Name and Email) before submitting.');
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

    const message = `🌞 *FREE QUOTE REQUEST* 🌞

👤 *Contact Information:*
• Name: ${formData.name}
• Email: ${formData.email}
• Phone: ${formData.phone || 'Not provided'}
• Property Address: ${formData.address || 'Not provided'}

💬 *Message:*
${formData.message || 'No additional message provided'}

---
Please provide a free solar quote. Thank you!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${contactData.phone.primary.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setFormData({
      name: "",
      email: "",
      phone: "",
      address: "",
      message: "",
    });
  };

  const contactInfo = [
    {
      icon: <Icon name="location" size={24} className="text-white" />,
      title: "Visit Our Office",
      details: [contactData.address.street, `${contactData.address.suburb}, ${contactData.address.state} ${contactData.address.postcode}`, contactData.address.country],
      action: "Get Directions",
    },
    {
      icon: <Icon name="phone" size={24} className="text-white" />,
      title: "Call Us",
      details: [contactData.phone.display, "Direct Phone Call", contactData.businessHours.weekdays],
      action: "Call Now",
    },
    {
      icon: <Icon name="whatsapp" size={24} className="text-white" />,
      title: "WhatsApp",
      details: [contactData.phone.display, "Quick Response", contactData.businessHours.weekdays],
      action: "Message Now",
    },
    {
      icon: <Icon name="email" size={24} className="text-white" />,
      title: "Email Us",
      details: [contactData.email.primary, "24/7 Support", "Quick Response"],
      action: "Send Email",
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold mb-4 sm:mb-6">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            Ready to start your solar journey? Contact us for a free consultation and personalized quote.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16">
          <div className={`${isVisible ? "animate-slide-right" : "opacity-0"}`}>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/20">
              <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">
                Request Free Quote
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-300"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-300"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-300"
                      placeholder="+61 400 000 000"
                    />
                  </div>
                  <div>
                    <label htmlFor="address" className="block text-sm font-medium mb-2">
                      Property Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-300"
                      placeholder="123 Solar Street, Melbourne VIC"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Additional Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-white placeholder-gray-300"
                    placeholder="Tell us about your solar needs..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
                >
                  Send Quote Request
                </button>
              </form>
            </div>
          </div>

          <div className={`${isVisible ? "animate-slide-left" : "opacity-0"}`}>
            <div className="space-y-6 sm:space-y-8">
              {contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      {info.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold mb-2">{info.title}</h4>
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-300 text-sm mb-1">
                          {detail}
                        </p>
                      ))}
                      <button className="text-primary-400 hover:text-primary-300 text-sm font-medium transition-colors mt-2">
                        {info.action}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className={`mt-16 lg:mt-20 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h3>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Get answers to common questions about solar installation and our services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
              >
                <h4 className="text-lg font-semibold mb-3 text-primary-300">
                  {faq.question}
                </h4>
                <p className="text-gray-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
