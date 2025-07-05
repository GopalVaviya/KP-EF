  import React, { useState, useEffect } from "react";
  import Icon from "./Icon";

  interface QuoteModalProps {
    isOpen: boolean;
    onClose: () => void;
  }

  const QuoteModal: React.FC<QuoteModalProps> = ({ isOpen, onClose }) => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
      // Personal Info
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pinCode: "",

      // Property & Solar Info
      propertyType: "",
      roofType: "",
      monthlyBill: "",
      solarGoal: "",
      timeframe: "",
      additionalInfo: "",
    });

    useEffect(() => {
      if (isOpen) {
        document.body.style.overflow = "hidden";

        // Focus the modal for accessibility and keyboard navigation
        const modal = document.querySelector('.quote-modal');
        if (modal) {
          (modal as HTMLElement).focus();
        }

        // Prevent background scrolling and ensure modal content scrolling works
        const handleWheel = (e: WheelEvent) => {
          const modalContent = document.querySelector('.modal-form-content');
          if (modalContent && modalContent.contains(e.target as Node)) {
            // Allow scrolling within modal content
            return;
          }
          // Prevent scrolling outside modal content
          e.preventDefault();
        };

        document.addEventListener('wheel', handleWheel, { passive: false });

        // Handle keyboard events
        const handleKeyDown = (e: KeyboardEvent) => {
          if (e.key === 'Escape') {
            onClose();
          }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
          document.removeEventListener('wheel', handleWheel);
          document.removeEventListener('keydown', handleKeyDown);
        };
      } else {
        document.body.style.overflow = "unset";
      }

      return () => {
        document.body.style.overflow = "unset";
      };
    }, [isOpen]);

    const handleInputChange = (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

    const handleNext = () => {
      // Validate Step 1 required fields
      if (currentStep === 1) {
        if (
          !formData.firstName ||
          !formData.lastName ||
          !formData.email ||
          !formData.phone ||
          !formData.address ||
          !formData.city ||
          !formData.state ||
          !formData.pinCode
        ) {
          alert(
            "Please fill in all required fields before proceeding to the next step."
          );
          return;
        }

        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          alert("Please enter a valid email address.");
          return;
        }

        // Mobile number validation (basic format check)
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,15}$/;
        if (formData.phone && !phoneRegex.test(formData.phone)) {
          alert("Please enter a valid phone number (8-15 digits).");
          return;
        }
      }

      if (currentStep < 2) {
        setCurrentStep(currentStep + 1);
      }
    };

    const handlePrev = () => {
      if (currentStep > 1) {
        setCurrentStep(currentStep - 1);
      }
    };

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();

      // Validate Step 2 required fields
      if (
        !formData.propertyType ||
        !formData.roofType ||
        !formData.monthlyBill ||
        !formData.solarGoal
      ) {
        alert(
          "Please fill in all required fields before submitting your quote request."
        );
        return;
      }

      // Remove DB save logic, only send WhatsApp message

      // Format the form data for WhatsApp message
      const message = `🌞 *SOLAR QUOTE REQUEST* 🌞\n\n👤 *Personal Information:*\n• Name: ${formData.firstName} ${formData.lastName}\n• Email: ${formData.email}\n• Phone: ${formData.phone}\n• Address: ${formData.address}, ${formData.city}, ${formData.state} ${formData.pinCode}\n\n🏠 *Property Details:*\n• Property Type: ${formData.propertyType}\n• Roof Type: ${formData.roofType}\n• Monthly Bill: ${formData.monthlyBill}\n• Solar Goal: ${formData.solarGoal}\n• Timeframe: ${formData.timeframe}\n• Additional Info: ${formData.additionalInfo || 'N/A'}\n\n---\nPlease respond to this inquiry. Thank you!`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/61414090534?text=${encodedMessage}`;
      window.open(whatsappUrl, '_blank');
      onClose();
    };

    if (!isOpen) return null;

    const steps = [
      { number: 1, title: "Personal Information", icon: "👤" },
      { number: 2, title: "Property Details", icon: "🏠" },
    ];

    return (
      <>
        <style>{`
          .modal-form-content::-webkit-scrollbar {
            width: 12px;
          }
          .modal-form-content::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 6px;
            margin: 8px 0;
          }
          .modal-form-content::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 6px;
            border: 2px solid #f1f5f9;
          }
          .modal-form-content::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
          }
          .modal-form-content {
            scrollbar-width: auto;
            scrollbar-color: #cbd5e1 #f1f5f9;
          }

          /* Mobile-first responsive modal design */
          .modal-form-content {
            overflow-y: auto !important;
            overflow-x: hidden !important;
            max-height: calc(100vh - 160px);
          }

          .quote-modal {
            max-height: 95vh;
            display: flex;
            flex-direction: column;
            margin: 8px;
            max-width: calc(100vw - 16px);
          }

          /* Mobile 320px+ */
          @media (min-width: 320px) {
            .quote-modal {
              margin: 12px;
              max-width: calc(100vw - 24px);
            }
            .modal-form-content {
              max-height: calc(100vh - 180px);
            }
          }

          /* Small mobile 480px+ */
          @media (min-width: 480px) {
            .quote-modal {
              margin: 16px;
              max-width: calc(100vw - 32px);
            }
            .modal-form-content {
              max-height: calc(100vh - 200px);
            }
          }

          /* Tablet 640px+ */
          @media (min-width: 640px) {
            .quote-modal {
              max-height: 90vh;
              max-width: 600px;
              margin: auto;
            }
            .modal-form-content {
              max-height: calc(90vh - 180px);
            }
          }

          /* Compact form styling for mobile */
          .compact-input {
            padding: 6px 8px !important;
            font-size: 14px !important;
            min-height: 36px !important;
          }

          .compact-label {
            margin-bottom: 2px !important;
            font-size: 12px !important;
            font-weight: 500 !important;
          }

          .compact-spacing {
            gap: 8px !important;
          }

          /* Mobile specific adjustments */
          @media (min-width: 480px) {
            .compact-input {
              padding: 8px 12px !important;
              font-size: 14px !important;
            }
            .compact-label {
              font-size: 13px !important;
            }
            .compact-spacing {
              gap: 12px !important;
            }
          }

          /* Enhanced close button visibility for mobile */
          .modal-close-button {
            background: rgba(255, 255, 255, 0.9) !important;
            border: 1px solid rgba(255, 255, 255, 0.8) !important;
            backdrop-filter: blur(4px) !important;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3) !important;
          }

          .modal-close-button:hover {
            background: rgba(255, 255, 255, 1) !important;
            border-color: rgba(255, 255, 255, 1) !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4) !important;
            transform: scale(1.05) !important;
          }

          .modal-close-button svg,
          .modal-close-button img {
            color: #1f2937 !important;
            filter: none !important;
          }

          /* Mobile adjustments */
          @media (max-width: 640px) {
            .modal-close-button {
              width: 36px !important;
              height: 36px !important;
              top: 8px !important;
              right: 8px !important;
            }

            .modal-close-button svg,
            .modal-close-button img {
              width: 20px !important;
              height: 20px !important;
            }
          }
        `}</style>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-1 xs:p-2 sm:p-4 modal-container">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
          onClick={onClose}
        />

        {/* Modal */}
        <div
          className="quote-modal relative bg-white rounded-2xl shadow-2xl w-full transform transition-all duration-300 animate-slide-up"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
            {/* Header */}
            <div className="bg-solar-gradient text-white p-3 sm:p-4 rounded-t-2xl relative">
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0 pr-16 sm:pr-14">
                  <h2 id="modal-title" className="text-base sm:text-lg md:text-xl font-bold truncate">
                    Get Your Free Solar Quote
                  </h2>
                  <p className="text-primary-100 text-xs sm:text-sm">Step {currentStep} of 2</p>
                </div>
                <button
                  onClick={onClose}
                  className="modal-close-button absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 z-10"
                  aria-label="Close modal"
                >
                  <Icon name="close" size={20} className="w-5 h-5 text-gray-800" />
                </button>
              </div>

              {/* Progress Steps */}
              <div className="flex items-center justify-center mt-3 sm:mt-4 space-x-2 sm:space-x-4">
                {steps.map((step, index) => (
                  <div key={step.number} className="flex items-center">
                    <div
                      className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                        currentStep >= step.number
                          ? "bg-white text-primary-600"
                          : "bg-white/20 text-white"
                      }`}
                    >
                      {currentStep > step.number ? "✓" : step.number}
                    </div>
                    <div className="ml-1 sm:ml-2 hidden xs:block">
                      <div
                        className={`text-xs font-medium ${
                          currentStep >= step.number
                            ? "text-white"
                            : "text-primary-200"
                        }`}
                      >
                        <span className="hidden sm:inline">{step.title}</span>
                        <span className="sm:hidden">{step.title.split(' ')[0]}</span>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`hidden xs:block w-4 sm:w-8 h-0.5 mx-1 sm:mx-2 transition-colors duration-300 ${
                          currentStep > step.number ? "bg-white" : "bg-white/20"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="modal-form-content">
              <form onSubmit={handleSubmit} className="p-3 sm:p-4">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="compact-spacing space-y-2 sm:space-y-3 animate-slide-right">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                    Personal Information
                  </h3>

                  <div className="grid grid-cols-1 xs:grid-cols-2 compact-spacing">
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="Smith"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 xs:grid-cols-2 compact-spacing">
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Phone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="+61 414 090 534"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="compact-label block text-sm font-medium text-gray-700">
                      Address *
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      placeholder="123 Main Street"
                    />
                  </div>

                  <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 compact-spacing">
                    <div className="xs:col-span-2 sm:col-span-1">
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="Melbourne"
                      />
                    </div>
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        State *
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">State</option>
                        <option value="vic">VIC</option>
                        <option value="nsw">NSW</option>
                        <option value="qld">QLD</option>
                        <option value="wa">WA</option>
                        <option value="sa">SA</option>
                        <option value="tas">TAS</option>
                        <option value="act">ACT</option>
                        <option value="nt">NT</option>
                      </select>
                    </div>
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Postcode *
                      </label>
                      <input
                        type="text"
                        name="pinCode"
                        value={formData.pinCode}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                        placeholder="3150"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Property & Solar Details */}
              {currentStep === 2 && (
                <div className="compact-spacing space-y-2 sm:space-y-3 animate-slide-right">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 sm:mb-3">
                    Property Details
                  </h3>

                  <div className="grid grid-cols-1 xs:grid-cols-2 compact-spacing">
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Property Type *
                      </label>
                      <select
                        name="propertyType"
                        value={formData.propertyType}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Property type</option>
                        <option value="independent-house">House</option>
                        <option value="apartment">Apartment</option>
                        <option value="villa">Villa</option>
                        <option value="farmhouse">Farmhouse</option>
                        <option value="commercial">Commercial</option>
                        <option value="industrial">Industrial</option>
                      </select>
                    </div>
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Roof Type *
                      </label>
                      <select
                        name="roofType"
                        value={formData.roofType}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Roof type</option>
                        <option value="concrete">Concrete</option>
                        <option value="tile">Clay Tiles</option>
                        <option value="metal-sheet">Metal Sheet</option>
                        <option value="asbestos">Asbestos</option>
                        <option value="flat">Flat Roof</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="compact-label block text-sm font-medium text-gray-700">
                      Monthly Electric Bill *
                    </label>
                    <select
                      name="monthlyBill"
                      value={formData.monthlyBill}
                      onChange={handleInputChange}
                      required
                      className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                    >
                      <option value="">Monthly bill range</option>
                      <option value="under-50">Under $50</option>
                      <option value="50-100">$50 - $100</option>
                      <option value="100-150">$100 - $150</option>
                      <option value="150-200">$150 - $200</option>
                      <option value="200-300">$200 - $300</option>
                      <option value="over-300">Over $300</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 xs:grid-cols-2 compact-spacing">
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Solar Goal *
                      </label>
                      <select
                        name="solarGoal"
                        value={formData.solarGoal}
                        onChange={handleInputChange}
                        required
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Primary goal</option>
                        <option value="save-money">Reduce bills</option>
                        <option value="environmental">Environmental</option>
                        <option value="energy-independence">Independence</option>
                        <option value="backup-power">Backup power</option>
                        <option value="government-rebates">Rebates & STCs</option>
                      </select>
                    </div>
                    <div>
                      <label className="compact-label block text-sm font-medium text-gray-700">
                        Timeframe
                      </label>
                      <select
                        name="timeframe"
                        value={formData.timeframe}
                        onChange={handleInputChange}
                        className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200"
                      >
                        <option value="">Timeframe</option>
                        <option value="asap">ASAP</option>
                        <option value="1-3-months">1-3 months</option>
                        <option value="3-6-months">3-6 months</option>
                        <option value="6-12-months">6-12 months</option>
                        <option value="just-researching">Researching</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="compact-label block text-sm font-medium text-gray-700">
                      Additional Information
                    </label>
                    <textarea
                      name="additionalInfo"
                      value={formData.additionalInfo}
                      onChange={handleInputChange}
                      rows={2}
                      className="compact-input w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 resize-none"
                      placeholder="Any specific requirements or questions..."
                    />
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between items-center mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentStep === 1}
                  className={`px-4 sm:px-4 py-3 rounded-lg font-medium text-base sm:text-base transition-all duration-200 min-h-[48px] flex items-center justify-center ${
                    currentStep === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  Previous
                </button>

                {currentStep < 2 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 sm:px-6 py-3 bg-solar-gradient text-white rounded-lg font-medium text-base sm:text-base hover:scale-105 hover:shadow-lg transition-all duration-200 min-h-[48px] flex items-center justify-center"
                  >
                    Next Step
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="px-6 sm:px-6 py-3 bg-solar-gradient text-white rounded-lg font-medium text-base sm:text-base hover:scale-105 hover:shadow-lg transition-all duration-200 min-h-[48px] flex items-center justify-center"
                  >
                    Submit Quote
                  </button>
                )}
              </div>
              </form>
            </div>
          </div>
        </div>
      </>
    );
  };

  export default QuoteModal;
