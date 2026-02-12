import React from 'react'
import img from '../../assets/devil.png'
import vector from '../../assets/Icon (1).png'
import image from '../../assets/Image (8).png'
import images from '../../assets/Image (1).png'
import png from '../../assets/Image (2).png'
import jpg from '../../assets/Image (3).png'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
export default function Blog() {
     const { t, i18n } = useTranslation();
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
      
      const changelanguage = (e) => {
        i18n.changeLanguage(e.target.value)
      }
  return (
    <div>
       <div className="bg-sky-50 py-12 px-4 font-[Poppins]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start gap-8">
        <div className="md:w-1/2 p-6 md:p-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <div className="w-8 h-8 rounded-full bg-gray-300 mr-2 flex items-center justify-center">
              <span className="">
                <img src={image} alt="Profile" className="w-6 h-6 rounded-full" />
              </span>
            </div>
            <span>Andrew Janson</span>
            <span className="mx-2">•</span>
            <span>Posted on 27th January 2023</span>
          </div>
          
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 ">
            {t("Our internal process and longer-term vision")}
          </h2>
          
          <p className="text-gray-700 mt-4 text-base md:text-lg">
            {t("It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The Motor is a decentralized. We aim to attain the")}
          </p>
          
          <a 
            href="#" 
            className="text-[#F58A07] font-medium mt-6 flex items-center "
          >
            {t("Read More")} <img src={vector} alt="Read More Icon" className="ml-2 w-4 h-4" />
          </a>
        </div>
        <div className="md:w-1/2 p-2">
          <div className="rounded-xl cursor-pointer overflow-hidden shadow-xl border border-gray-100">
            <img 
              src={img} 
              alt="Blog Post Image" 
              className="w-full object-cover transition-transform hover:scale-105 duration-300"
            />
          </div>
        </div>
      </div>
    </div>
      <section className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">
          {t("All Posts")}
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <div className="h-48 overflow-hidden">
              <img 
                src={images}
                alt="Digital transformation" 
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("Why you have to digitalize in 2021")}
              </h3>
              <p className="text-gray-600 mb-4 text-base">
                {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}
              </p>
              <a 
                href="#" 
                className="text-[#F58A07] font-medium inline-flex items-center hover:underline"
              >
                {t("Learn More")} →
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <div className="h-48 overflow-hidden">
              <img 
                src={png}
                alt="Internal process" 
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("Our internal process and longer-term vision")}
              </h3>
              <p className="text-gray-600 mb-4 text-base leading-relaxed">
                {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}
              </p>
              <a 
                href="#" 
                className="text-[#F58A07] font-medium inline-flex items-center hover:underline"
              >
                {t("Learn More")} →
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <div className="h-48 overflow-hidden">
              <img 
                src={jpg}
                alt="Leadership development" 
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("Helping the next generation of leaders")}
              </h3>
              <p className="text-gray-600 mb-4 text-base leading-relaxed">
                {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}
              </p>
              <a 
                href="#" 
                className="text-[#F58A07] font-medium inline-flex items-center hover:underline"
              >
                {t("Learn More")} →
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <div className="h-48 overflow-hidden">
              <img 
                src={jpg}
                alt="Digital transformation" 
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("Why you have to digitalize in 2021")}
              </h3>
              <p className="text-gray-600 mb-4 text-base leading-relaxed">
                {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}
              </p>
              <a 
                href="#" 
                className="text-[#F58A07] font-medium inline-flex items-center hover:underline"
              >
                {t("Learn More")} →
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <div className="h-48 overflow-hidden">
              <img 
                src={images}
                alt="Internal process" 
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("Our internal process and longer-term vision")}
              </h3>
              <p className="text-gray-600 mb-4 text-base leading-relaxed">
                {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}
              </p>
              <a 
                href="#" 
                className="text-[#F58A07] font-medium inline-flex items-center hover:underline"
              >
                {t("Learn More")} →
              </a>
            </div>
          </div>
          <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
            <div className="h-48 overflow-hidden">
              <img 
                src={png}
                alt="Leadership development" 
                className="w-full h-full object-cover transition-transform hover:scale-105 duration-300"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("Helping the next generation of leaders")}
              </h3>
              <p className="text-gray-600 mb-4 text-base leading-relaxed">
                {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}
              </p>
              <a 
                href="#" 
                className="text-[#F58A07] font-medium inline-flex items-center hover:underline"
              >
                {t("Learn More")} →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
    </div>
  )
}
