import React from 'react';

const Services = () => {
    // Premium Tech services no data
    const servicesList = [
        {
            id: 1,
            icon: "💻",
            title: "Web Development",
            desc: "Custom, ultra-fast, and responsive websites built with modern technologies like React and Tailwind CSS."
        },
        {
            id: 2,
            icon: "📱",
            title: "Mobile App Solutions",
            desc: "High-performance iOS and Android applications designed with smooth user experiences."
        },
        {
            id: 3,
            icon: "🎨",
            title: "UI/UX Creative Design",
            desc: "Beautiful, pixel-perfect digital interfaces that ensure your customers love staying on your platform."
        },
        {
            id: 4,
            icon: "📈",
            title: "Digital Marketing & SEO",
            desc: "Boost your online presence and rank higher on Google search results with our expert SEO strategies."
        },
        {
            id: 5,
            icon: "🔒",
            title: "Cyber Security",
            desc: "Advanced security integration to safeguard your business applications and user data from threats."
        },
        {
            id: 6,
            icon: "☁️",
            title: "Cloud Services",
            desc: "Scalable cloud infrastructure design and seamless migration for zero-downtime operations."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen text-gray-800">
            
            {/* Header Section */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-20 px-4 shadow-sm">
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4 animate-fade-in">
                    Our Premium Services
                </h1>
                <p className="text-blue-100 max-w-2xl mx-auto text-base sm:text-lg font-light">
                    We deliver top-notch digital solutions tailored to elevate your brand and accelerate your business growth.
                </p>
            </div>

            {/* Services Grid Section */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    
                    {servicesList.map((service) => (
                        <div 
                            key={service.id} 
                            className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col items-start group"
                        >
                            {/* Icon Container */}
                            <div className="w-14 h-14 bg-blue-50 text-blue-600 text-2xl rounded-xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-inner">
                                {service.icon}
                            </div>

                            {/* Service Title */}
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-200">
                                {service.title}
                            </h3>

                            {/* Service Description */}
                            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-grow">
                                {service.desc}
                            </p>

                            {/* Learn More Button */}
                            <button className="text-sm font-bold text-blue-600 group-hover:text-indigo-700 flex items-center gap-1.5 transition-colors">
                                Learn More 
                                <span className="transform group-hover:translate-x-1 transition-transform duration-200">→</span>
                            </button>
                        </div>
                    ))}

                </div>
            </div>

            {/* Bottom Call to Action Section */}
            <div className="bg-white border-t border-gray-100 py-12 text-center">
                <p className="text-gray-600 font-medium mb-4">Have a unique project mind?</p>
                <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-xl font-bold shadow-md hover:shadow-lg active:scale-95 transition-all duration-150 text-sm">
                    Let's Work Together
                </button>
            </div>

        </div>
    );
};

// 🔴 AA EXPORT LAKHYU CHHE JETHI REQESTED MODULE VALI ERROR NAHI AAVE
export default Services;
