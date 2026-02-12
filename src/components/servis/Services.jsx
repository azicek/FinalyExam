import React from 'react'
import img from '../../assets/Image (9).png'
import image from '../../assets/Image (8).png'
import { useTranslation } from 'react-i18next'
import { useState } from 'react'
export default function Services() {
     const { t, i18n } = useTranslation();
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
      
      const changelanguage = (e) => {
        i18n.changeLanguage(e.target.value)
      }
  return (
    <div className='font-[Poppins]'>
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <img src={img} alt="Image" className="w-full h-auto rounded-lg object-cover" />
        <div className="mt-8 text-left max-w-prose mx-auto">
          <div className="flex items-center text-sm text-gray-500 mb-4 justify-center md:justify-start gap-3">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center overflow-hidden">
              <img src={image} alt="Profile" className="w-6 h-6 object-cover" />
            </div>
            <span className="font-medium">Andrew Janson</span>
            <span className="mx-2">•</span>
            <span>Posted on 27th January 2023</span>
          </div>

          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 leading-tight">{t("Breaking the code — How did we build our Figma plugin")}</h1>

          <div className="mt-4 space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p>{t("Writing UX copies can be a little frustrating and confusing, and sometimes we are unsure about how to get the right word. To crack the code for the UX copies, we at Zeta Design wanted to build a Figma plugin for the larger design community. The plugin is called the Ghost UXWriter and has a set of UX copies cataloged and categorized with a voice and tone variation ranging from plain, casual to playful. The intention to build this Figma plugin originated from our Medium blog post, ‘Designing voice and tone for error messages.")}</p>
            <p>{t("Writing UX copies can be a little frustrating and confusing, and sometimes we are unsure about how to get the right word. To crack the code for the UX copies, we at Zeta Design wanted to build a Figma plugin for the larger design community. The plugin is called the Ghost UXWriter and has a set of UX copies cataloged.")}</p>
            <p>{t("Writing UX copies can be a little frustrating and confusing, and sometimes we are unsure about how to get the right word. To crack the code for the UX copies, we at Zeta Design wanted to build a Figma plugin for the larger design community. The plugin is called the Ghost UXWriter and has a set of UX copies cataloged and categorized with a voice and tone variation ranging from plain, casual to playful. The intention to build this Figma plugin originated from our Medium blog post, ‘Designing voice.")}</p>
          </div>

          <h2 className="text-xl md:text-3xl font-bold text-gray-800 mt-8">{t("Transform Your Idea Into Reality with Ether — a Leading Digital Agency")}</h2>
          <div className="mt-4 space-y-4 text-gray-700 text-sm sm:text-base leading-relaxed">
            <p>{t("Writing UX copies can be a little frustrating and confusing, and sometimes we are unsure about how to get the right word. To crack the code for the UX copies, we at Zeta Design wanted to build a Figma plugin for the larger design community. The plugin is called the Ghost UXWriter and has a set of UX copies cataloged.")}</p>
            <p>{t("Writing UX copies can be a little frustrating and confusing, and sometimes we are unsure about how to get the right word. To crack the code for the UX copies, we at Zeta Design wanted to build a Figma plugin for the larger design community. The plugin is called the Ghost UXWriter and has a set of UX copies cataloged and categorized with a voice and tone variation ranging from plain, casual to playful. The intention to build this Figma plugin originated from our Medium blog post, ‘Designing voice.")}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

