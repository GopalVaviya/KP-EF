import React, { useRef } from "react";

const Products: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);


  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-20 bg-gradient-to-br from-neutral-50 via-white to-primary-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-secondary-400 rounded-full blur-2xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-accent-300 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Header */}
        {/* <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Premium solar equipment from leading manufacturers, ensuring maximum
            performance and reliability.
          </p>
        </div>

        Product Category Tabs
        <div className="flex flex-wrap justify-center mb-12">
          {productCategories.map((category, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`flex items-center space-x-2 px-6 py-3 m-2 rounded-full font-semibold transition-all duration-300 ${
                activeTab === index
                  ? "bg-solar-gradient text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600 shadow-md"
              }`}
            >
              {category.icon}
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        Products Grid
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {productCategories[activeTab].products.map((product, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl shadow-lg overflow-hidden hover-lift ${
                isVisible ? "animate-slide-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative h-40 sm:h-48 card-image-fix">
                <img
                  src={product.image}
                  alt={product.name}
                  className="card-image"
                />
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-solar-gradient text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
                  {product.price}
                </div>
              </div>

              <div className="p-4 sm:p-5 lg:p-6">
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 sm:mb-3">
                  {product.name}
                </h3>

                <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4 text-xs sm:text-sm">
                  <div>
                    <span className="text-gray-500">Power:</span>
                    <div className="font-semibold text-gray-900">
                      {product.power}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-500">Efficiency:</span>
                    <div className="font-semibold text-gray-900">
                      {product.efficiency}
                    </div>
                  </div>
                  <div className="col-span-2">
                    <span className="text-gray-500">Warranty:</span>
                    <div className="font-semibold text-gray-900">
                      {product.warranty}
                    </div>
                  </div>
                </div>

                <div className="space-y-1 sm:space-y-2 mb-4 sm:mb-6">
                  {product.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="flex items-center text-xs sm:text-sm text-gray-600"
                    >
                      <svg
                        className="w-3 h-3 sm:w-4 sm:h-4 text-accent-500 mr-2 flex-shrink-0"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>

                <button
                  onClick={openQuoteModal}
                  className="w-full py-3 sm:py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transition-all duration-300 hover:scale-105 text-base sm:text-base min-h-[48px] flex items-center justify-center"
                >
                  Get Quote
                </button>
              </div>
            </div>
          ))}
        </div> */}

        {/* Enhanced Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
            Premium <span className="bg-gradient-to-r from-primary-500 via-primary-600 to-primary-700 bg-clip-text text-transparent">Solar Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Industry-leading solar equipment from trusted manufacturers, ensuring maximum
            performance and reliability for your investment.
          </p>
          {/* Decorative line */}
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-primary-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Enhanced Why Choose Our Products */}
        <div className="mt-12 lg:mt-20 bg-white/80 backdrop-blur-sm rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-strong border border-white/20">
          <div className="text-center mb-8 lg:mb-12">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold text-gray-900 mb-3 sm:mb-4">
              Why Choose Our Products?
            </h3>
            <p className="text-base sm:text-lg text-gray-600 px-4 leading-relaxed">
              We partner with industry-leading manufacturers to bring you the
              best solar technology available in the market.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
