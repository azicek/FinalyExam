import React from 'react'
import svg from '../../assets/Image (1).png'
import svgg from '../../assets/Image (2).png'
import jpg from '../../assets/Image (3).png'
import vector from '../../assets/Icon (1).png'
import font from '../../assets/font.png'
import heyt from '../../assets/Image (5).png'
import hack from '../../assets/Image (7).png'
import about from '../../assets/about Image (1).png'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function Careers() {
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const changelanguage = (e) => {
    i18n.changeLanguage(e.target.value)
  }

  return (
    <>

      <section className="font-[Poppins] px-4 md:px-16 py-12">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-8">
          <div className="w-full md:w-1/2">
            <h1 className="text-2xl md:text-5xl font-bold text-[#1D3444] leading-tight mb-4">
              {t("We value human, organizational, and operational intelligence, not just artificial")}
            </h1>
            <p className="text-gray-500 mb-6 text-sm md:text-base max-w-lg">
              {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam leo odio, sagittis quis ornare quis.")}
            </p>
            <button className="bg-[#F58A07] text-white px-6 py-3 rounded-full inline-block hover:scale-105 transition text-sm md:text-base">
              {t("Work with us")}
            </button>
          </div>

          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <div className="w-full max-w-xs md:max-w-md rounded-2xl overflow-hidden">
              <img src={font} alt="Font" className="w-full h-auto object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className=" md:flex-row items-start md:items-center gap-6 md:gap-10">
          <div className="w-full gap-50 flex lg:flex-row lg:w-full md:w-1/2 items-center md:items-start">
            <h2 className="text-2xl md:text-4xl font-semibold text-[#1D3444] mb-3">{t("We help more than 1500 companies from all sectors")}</h2>
            <p className="text-[#5B5B5B] text-sm md:text-base max-w-lg">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.")}</p>
          </div>
          <div className="w-full mt-10 mb-10 lg:w-full flex gap-10 md:w-1/2">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-4">
              <div>
                <h3 className="text-[#F58A07] text-2xl md:text-3xl font-bold">15+</h3>
                <p className="text-base md:text-lg font-medium">{t("Awards received")}</p>
                <p className="text-sm text-[#5B5B5B]">{t("Lorem ipsum dolor sit amet, consectetur adipiscin.")}</p>
              </div>
              <div>
                <h3 className="text-[#F58A07] text-2xl md:text-3xl font-bold">500+</h3>
                <p className="text-base md:text-lg font-medium">{t("Clients served")}</p>
                <p className="text-sm text-[#5B5B5B]">{t("Lorem ipsum dolor sit amet, consectetur adipiscin.")}</p>
              </div>
              <div>
                <h3 className="text-[#F58A07] text-2xl md:text-3xl font-bold">34</h3>
                <p className="text-base md:text-lg font-medium">{t("Employees")}</p>
                <p className="text-sm text-[#5B5B5B]">{t("Lorem ipsum dolor sit amet, consectetur adipiscin.")}</p>
              </div>
              <div>
                <h3 className="text-[#F58A07] text-2xl md:text-3xl font-bold">130+</h3>
                <p className="text-base md:text-lg font-medium">{t("Custom solutions")}</p>
                <p className="text-sm text-[#5B5B5B]">{t("Lorem ipsum dolor sit amet, consectetur adipiscin.")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 bg-white p-6 rounded-xl">
          <div className="w-full md:w-1/2">
            <h3 className="text-xl md:text-3xl font-bold mb-4">{t("We want to get local identification in every corner of the world in this era of global citizenship.")}</h3>
            <p className="text-sm md:text-base text-[#333]">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.")}</p>
          </div>
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <img src={about} alt="About Us" className="w-full max-w-sm h-auto rounded-lg object-cover" />
          </div>
        </div>
      </section>

     
      <section className="max-w-7xl mx-auto px-4 mt-8">
        <div className="flex flex-col md:flex-row items-start gap-8 py-8">
          <div className="w-full md:w-1/2">
            <h2 className="text-2xl md:text-4xl font-semibold mb-4">{t("Finsweet was a dream to work with")}</h2>
            <p className="text-sm md:text-base text-[#5B5B5B]">{t("Maecenas efficitur scelerisque lorem, et varius lacus tincidunt vel. Pellentesque a arcu vitae diam dapibus mattis vel vel orci. Vivamus eleifend nec felis vel auctor.")}</p>
            <div className="flex items-center gap-4 mt-4">
              <img src={hack} alt="" className="h-12 w-12 object-cover rounded-full" />
              <div>
                <h4 className="text-[#063255] font-semibold">{t("Chikelu Neo")}</h4>
                <p className="text-[#F58A07]">{t("CEO at MazeAI")}</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center">
            <img src={heyt} alt="" className="w-full max-w-sm h-auto rounded-lg object-cover" />
          </div>
        </div>
      </section>

      <section className="bg-[#DCEAF5] py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl md:text-3xl font-semibold mb-6">{t("Latest Blog & News")}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white rounded-2xl overflow-hidden shadow">
              <img src={svg} alt="" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-[#063255] font-semibold">{t("Why you have to digitalize in 2021")}</h3>
                <p className="text-sm text-[#5B5B5B] mt-2">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}</p>
                <div className="mt-3 text-[#F58A07] flex items-center gap-2 cursor-pointer">{t("Learn More ")}<img src={vector} alt="" className="h-4" /></div>
              </div>
            </article>
            <article className="bg-white rounded-2xl overflow-hidden shadow">
              <img src={svgg} alt="" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-[#063255] font-semibold">{t("Our internal process and longerm vision")}</h3>
                <p className="text-sm text-[#5B5B5B] mt-2">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}</p>
                <div className="mt-3 text-[#F58A07] flex items-center gap-2 cursor-pointer">{t("Learn More ")}<img src={vector} alt="" className="h-4" /></div>
              </div>
            </article>
            <article className="bg-white rounded-2xl overflow-hidden shadow">
              <img src={jpg} alt="" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-[#063255] font-semibold">{t("Helping the next generation of leaders")}</h3>
                <p className="text-sm text-[#5B5B5B] mt-2">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}</p>
                <div className="mt-3 text-[#F58A07] flex items-center gap-2 cursor-pointer">{t("Learn More ")}<img src={vector} alt="" className="h-4" /></div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}
