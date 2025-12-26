import React from 'react'
const About = () => {
return (
    <div className="
                    flex items-center justify-center px-4">

      <div className="max-w-3xl bg-white/90 backdrop-blur-md 
                      border border-blue-200 shadow-xl rounded-2xl 
                      p-8 sm:p-10 text-center">

        <h1 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mb-4">
          About This Application
        </h1>

        <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-4">
          This React application demonstrates the core concepts of
          <span className="font-semibold text-blue-700">
            {" "}React Router
          </span>, including multi-page navigation, parameterized routes,
          and dynamic content rendering.
        </p>

        <p className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
          The application consists of three main pages: 
          <span className="font-semibold"> Home</span>, 
          <span className="font-semibold"> About</span>, and 
          <span className="font-semibold"> User</span>. 
          It provides a smooth and user-friendly experience with clear
          navigation and well-structured UI components.
        </p>

        <div className="border-t border-blue-200 pt-4 text-sm text-gray-600">
          <p>
            Technologies used: <span className="font-medium">
              React, React Router, Tailwind CSS
            </span>
          </p>
        </div>

      </div>
    </div>
  );

}

export default About