import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12">

      <div className="max-w-6xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10 mb-8">

          <div>
            <h2 className="text-2xl font-bold mb-4">
              CareerForge Pro
            </h2>
            <p className="text-gray-400">
              Build ATS-optimized resumes with AI and land your dream job faster.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Features</a></li>
              <li><a href="#" className="hover:text-white">How It Works</a></li>
              <li><a href="#" className="hover:text-white">Templates</a></li>
              <li><a href="#" className="hover:text-white">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Contact</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-700 py-3 text-center text-gray-400">
          © 2026 CareerForge Pro. All rights reserved.
        </div>

      </div>

    </footer>
  );
};

export default Footer;