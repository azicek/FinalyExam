import React from 'react';
import img from '../../assets/Map.png'
import { useTranslation } from 'react-i18next';
import { useState } from 'react';
const ContactSection = () => {
     const { t, i18n } = useTranslation();
        const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
        
        const changelanguage = (e) => {
          i18n.changeLanguage(e.target.value)
        }
  return (
    <section className="py-10 px-4 sm:px-6 lg:px-12 font-[Poppins] max-w-5xl mx-auto">

      <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">

        <div className="w-full md:w-2/3">
          <div className="bg-white p-4 md:p-6 rounded-lg ">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
                {t("Have a question? Let's get in touch with us.")}
              </h2>
              <p className="text-gray-600">
                {t("Fill up the Form and our team will get back to within 24 hrs")}
              </p>

              <div className="flex flex-col gap-4">
                <div className=" sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className=""></label>
                    <input id="firstName" name="firstName" type="text" placeholder="First Name" className="w-full px-4 py-3 border mb-5 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                  </div>
                  <div>
                    <label htmlFor="lastName" className=""></label>
                    <input id="lastName" name="lastName" type="text" placeholder="Last Name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />
                  </div>
                </div>

                <input type="email" placeholder="Email address" aria-label="Email address" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400" />

                <div>
                  <label htmlFor="message" className=""> </label>
                  <textarea id="message" name="message" placeholder="Type message" rows="5" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"></textarea>
                </div>

                <div>
                  <button type="submit" className="w-full sm:w-auto px-6 py-3 cursor-pointer bg-[#F58A07] text-white rounded-full hover:bg-orange-600 transition-colors" aria-label="Submit contact form">{t("Submit")}</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 w-1/2 md:w-1/3">

          <div className="flex grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Location</h3>
              <p className="text-gray-600">DLF Cybercity, Bhubaneswar,<br />India, &52050</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Contact Us</h3>
              <p className="text-gray-600">020 7993 2905<br />hi@finsweet.com</p>
            </div>
          </div>

          <div className="rounded-2xl w-1/1 mt-6 overflow-hidden">
            <img src={img} alt="Location Map" className="w-1/1 mt-7 h-40 sm:h-48 md:h-72 lg:h-100~ object-cover rounded-lg" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;