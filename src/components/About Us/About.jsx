import React, { useState } from 'react'
import img from '../../assets/logo (1).svg'
import imge from '../../assets/logo (2).svg'
import imges from '../../assets/logo (3).svg'
import png from '../../assets/Image.png'
import svg from '../../assets/Image (1).png'
import svgg from '../../assets/Image (2).png'
import jpg from '../../assets/Image (3).png'
import letter from '../../assets/Image (4).png'
import heyt from '../../assets/Image (5).png'
import hack from '../../assets/Image (7).png'
import vector from '../../assets/Icon (1).png'
import pro from '../../assets/Icon (2).png'
import free from '../../assets/Icon (3).png'
import old from '../../assets/Icon (8).png'
import bg from '../../assets/bg.png'
import svd from '../../assets/svd.png'
import { useTranslation } from 'react-i18next';

export default function About() {
   const { t, i18n } = useTranslation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    
    const changelanguage = (e) => {
      i18n.changeLanguage(e.target.value)
    }
  return (
    <>
    <div className="bg-[#DCEAF5] font-[Poppins] w-full mx-auto flex flex-col md:flex-row items-center gap-10 py-12">
      <div className="justify-center flex flex-col md:flex-row items-center mx-auto max-w-7xl w-full gap-6 px-4">

      <div className="w-full md:w-1/2 items-start">
   <h1 className="text-3xl md:text-5xl font-semibold mb-3">{t("Prosper with our bespoke solutions")}</h1>
   <p className="text-[#5B5B5B] mb-8 text-sm md:text-base">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique")}</p>
   <div className="mb-6 flex flex-wrap gap-4 items-center">
    <button className="px-6 py-2 bg-[#F58A07] text-white rounded-full cursor-pointer hover:bg-[#F58A0740] transform transition hover:scale-105 text-sm">
      {t("See our services")}
    </button>
    <button className="text-[#1D3444] text-sm">{t("See All Services")}</button>
   </div>
   <p className="mb-4 text-sm">{t("Worked with 100+ Companies")}</p>
   <div className="flex gap-4 items-center">
      <img src={img} alt="Airbnb" className="h-6" />
      <img src={imge} alt="Google" className="h-6" />
      <img src={imges} alt="Google" className="h-6" />
   </div>
      </div>
   <div className="w-full lg:w-1/2  md:w-1/2 md:mt-0 flex justify-center">
    <img src={png} alt="Image" className="w-full -mb-23 max-w-xs md:max-w-md" />
   </div>
      </div>
    
    </div>
      <div className="max-w-7xl font-[Poppins] mx-auto mt-12 px-4">
        <h1 className="text-2xl md:text-[48px] mb-4 md:mb-7 w-full md:w-1/2 font-semibold text-[#1D3444]">{t("We help more than 1500 companies from all sectors")}</h1>
        <p className="text-[#5B5B5B] w-full md:w-1/2 mb-8 text-sm md:text-base">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.")}</p>
        <div className="flex flex-col md:flex-row gap-8 mb-12">
 <div className="flex-1">
<img src={svg} className='mb-4 w-full max-w-xs' alt="Image" />
<h2 className="mb-2 text-xl font-medium">{t("Business strategy")}</h2>
<p className="mb-4 text-sm text-[#5B5B5B]">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et")}</p>
<div className="flex items-center gap-2 cursor-pointer text-[#F58A07]">{t("Learn More ")} <img src={vector} alt="Vector" /> </div>
        </div>
         <div className="flex-1">
<img src={svgg} className='mb-4 w-full max-w-xs' alt="Image" />
<h2 className="mb-2 text-xl font-medium">{t("Digitalization")}</h2>
<p className="mb-4 text-sm text-[#1D3444]">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, ")}</p>
<div className="flex items-center gap-2 cursor-pointer text-[#F58A07]">{t("Learn More")} <img src={vector} alt="Vector" /> </div>
        </div>
         <div className="flex-1">
<img src={jpg} className='mb-4 w-full max-w-xs' alt="Image" />
<h2 className="mb-2 text-xl font-medium">{t("Risk assessment")}</h2>
<p className="mb-4 text-sm text-[#5B5B5B]">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, ")}</p>
<div className="flex items-center gap-2 cursor-pointer text-[#F58A07]">{t("Learn More")} <img src={vector} alt="Vector" /> </div>
        </div>

        </div>
       
      </div>
      <div className="w-full font-[Poppins]  mt-12 py-8">
<div className="items-center max-w-7xl mx-auto px-4">
  <div className="flex flex-col md:flex-row gap-6 md:gap-20">
 <h1 className="text-xl md:text-[36px] w-full md:w-1/2 font-semibold">
   {t("We are building software solution that solves your business challenges")}
  </h1>
  <p className="text-[#5B5B5B] w-full md:w-1/2 text-sm md:text-base">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.")}</p>
  </div>
 <div className="flex flex-col md:flex-row gap-6 mt-6">
  <div className="bg-white rounded-2xl p-6 flex-1">
<img src={pro} className='pt-4' alt="Pro" />
<h3 className="text-black pt-4 text-lg">{t("Invoicing")}</h3>
<p className="pt-2 text-sm">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, ")}</p>
  </div>
   <div className="bg-white rounded-2xl p-6 flex-1">
<img src={old} className='pt-4' alt="Pro" />
<h3 className="text-black pt-4 text-lg">{t("Support")}</h3>
<p className="pt-2 text-sm">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, ")}</p>
  </div>
   <div className="bg-white rounded-2xl p-6 flex-1">
<img src={free} className='pt-4' alt="Free" />
<h3 className="text-black pt-4 text-lg">{t("Surveying")}</h3>
<p className="pt-2 text-sm">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, ")}</p>
  </div>
 </div>
</div>
      </div>
      <div className="w-full font-[Poppins] mt-12 py-8">
<div className="items-center flex flex-col md:flex-row max-w-7xl mx-auto px-4 gap-6">
  <div className="w-full md:w-1/2">
 <h1 className="text-xl md:text-[36px] font-semibold w-full">
  {t("The energy of a start-up combined with 30 years of experience")}
  </h1>
  <p className="text-[#5B5B5B] mt-4 w-full text-sm md:text-base">
   {t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque.")}
    </p>
    <div className="flex gap-6 mt-6">
      <div>
        <h1 className="text-[#F58A07] text-3xl font-bold">15+</h1>
        <h3 className="text-lg">{t("Awards received")}</h3>
        <p className="text-[#5B5B5B] text-sm">{t("Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et.")}</p>
      </div>
        <div>
        <h1 className="text-[#F58A07] text-3xl font-bold">500+</h1>
        <h3 className="text-lg">{t("Clients served")}</h3>
        <p className="text-[#5B5B5B] text-sm">{t("Lorem ipsum dolor sit amet, consectetur adipiscin. Curabitur sit amet eros elit et.")}</p>
      </div>
    </div>
  </div>
  <div className="w-full md:w-1/2 flex justify-center">
    <img src={bg} alt="Background" className="w-full max-w-sm" />
  </div>
</div>
      </div>
      <div className="bg-white font-[Poppins] w-full py-12">
<div className="bg-[#DCEAF5] rounded-2xl max-w-7xl gap-6 flex flex-col md:flex-row items-center mx-auto px-6 py-8">
  <div className="flex-1 w-full">
  <div className=" flex gap-3 flex-wrap">
    <button className=" px-4 py-2 bg-white rounded-3xl text-[#F58A07] font-bold cursor-pointer transform transition hover:scale-105 text-sm">{t("Business strategy")}</button>
        <button className=" px-4 py-2 text-[#F58A07]  rounded-3xl border font-bold cursor-pointer transform transition hover:scale-105 text-sm">{t("Digitalization")}</button>
            <button className=" px-4 py-2 text-[#F58A07] border rounded-3xl  font-bold cursor-pointer transform transition hover:scale-105 text-sm">{t("Risk assessment")}</button>
  </div>
  <h1 className="text-2xl md:text-[48px] w-full mt-4">{t("Helping clients with research and strategy for their business")}</h1>
  <p className="text-[#5B5B5B] w-full mt-4 text-sm md:text-base">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et, mattis purus. Vivamus commodo suscipit tellus et pellentesque. Mattis purus. Vivamus commodo suscipit tellus et pellent. Curabitur sit amet eros blan esque. ")}</p>
<div className=" mt-6 text-[#F58A07] flex items-center gap-2 cursor-pointer">
 {t("See our services")}
  <img src={vector} alt="" />
</div>
</div>

<div className="w-full md:w-1/3 flex justify-center">
  <img src={svd} alt="" className="w-full max-w-xs" />
</div>

  </div>

      </div>
      <div className=" font-[Poppins] w-full py-8">
        <div className="max-w-7xl bg-[#F58A07] h-100 flex flex-col md:flex-row mx-auto gap-6 px-4 py-6">
          <div className="w-full md:w-1/2 flex justify-center">
            <img src={letter} alt="" className="h-100 -mt-6 max-w-xs" />
          </div>
<div className=" mt-4 w-full md:w-1/2 flex flex-col items-center md:items-start gap-4">
          <h1 className="text-white text-xl md:text-[36px] font-semibold">{t("The energy of a start-up combined with 30 years of experience")}</h1>
          <button className="bg-white cursor-pointer transform transition hover:scale-105 text-[#F58A07] px-4 py-2 rounded-3xl mt-4 text-sm">{t("See Job Vacancies")}</button>
        </div>
        </div>
        
      </div>
      <div className="w-full  font-[Poppins] py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6 py-8 px-4">
          <div className="w-full md:w-1/2">
            <h1 className="text-black text-2xl md:text-[48px] w-full mb-3 font-semibold">{t("Finsweet was a dream to work with")}</h1>
            <p className="text-[#5B5B5B] w-full text-sm md:text-base">{t("Maecenas efficitur scelerisque lorem, et varius lacus tincidunt vel. Pellentesque a arcu vitae diam dapibus mattis vel vel orci. Vivamus eleifend nec felis vel auctor.")}</p>
            <div className="flex items-center gap-4 mt-4">
              <img src={hack} alt="" className="h-12" />
              <div>
                <h3 className="text-[#063255] font-semibold">{t("Chikelu Neo")}</h3>
                <p className="text-[#F58A07]">{t("CEO at MazeAI")}</p>
              </div>
            </div>
          </div>
          <div className="w-full md:w-1/2 flex justify-center">
            <img src={heyt} alt="" className="w-full max-w-sm" />
          </div>
        </div>
      </div>
      <div className="bg-[#DCEAF5] font-[Poppins] py-8">
       
        <div className="max-w-7xl mx-auto py-4 px-4">
           <h1 className=" text-xl md:text-[36px] font-semibold mt-4 mb-6">{t("Latest Blog & News")}</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="bg-white w-full rounded-2xl overflow-hidden">
              <img src={svg} className='w-full rounded-b-none' alt="" />
              <h3 className="text-[#063255] font-semibold ml-4 mt-4">{t("Why you have to digitalize in 2021")}</h3>
              <p className="text-[#5B5B5B] mt-2 ml-4 mb-4">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}</p>
              <div className="mt-2 text-[#F58A07] flex items-center gap-2 cursor-pointer ml-4 mb-4">
                Learn more
                <img src={vector} alt="" />
              </div>
            </div>
            <div className="bg-white w-full rounded-2xl shadow-md overflow-hidden">
              <img src={svgg} alt="" />
              <h3 className="text-[#063255] font-semibold mt-4 ml-4">{t("Our internal process and longerm vision")}</h3>
              <p className="text-[#5B5B5B] mt-2 ml-4 mb-4">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}</p>
              <div className="mt-2 text-[#F58A07] flex items-center gap-2 cursor-pointer ml-4 mb-4">
                Learn more
                <img src={vector} alt="" />
              </div>
            </div>
            <div className="bg-white w-full rounded-2xl shadow-md overflow-hidden">
              <img src={jpg} alt="" />
            <h3 className="text-[#063255] font-semibold mt-4 ml-4">{t("Helping the next generation of leaders")}</h3>
              <p className="text-[#5B5B5B] mt-2 ml-4 mb-4">{t("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet eros blandit, hendrerit elit et.")}</p>
              <div className="mt-2 text-[#F58A07] flex items-center gap-2 cursor-pointer ml-4 mb-4">
                Learn more
                <img src={vector} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
