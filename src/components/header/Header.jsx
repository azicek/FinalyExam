import { useState } from 'react'
import { useTranslation } from 'react-i18next';
import { FaBars } from "react-icons/fa"
import { Link } from 'react-router-dom'
import image from "../../assets/logo.svg"
export default function Header() {
 const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navLinks = [
    { to: '/', label: t('About Us') },
    { to: '/careers', label: t('Careers') },
    { to: '/services', label: t('Services') },
    { to: '/blog', label: t('Blog') },
    { to: '/contact', label: t('Contact us') }
  ];
  
  const changelanguage = (e) => {
    i18n.changeLanguage(e.target.value)
  }
  return (
    <nav className="w-full  shadow-lg font-[Poppins] bg-white sticky top-0 z-40">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 py-3 md:px-4">
<img className="hidden md:block" src={image} alt="Logo" />
        <button
          className="md:hidden text-2xl p-1 rounded hover:bg-gray-100"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          <FaBars />
        </button>
<div className="hidden md:block">
          <div className="flex gap-6">
            <Link to={"/"} className={({ isActive }) => isActive ? 'text-red-600 font-semibold' : 'text-gray-800 hover:text-red-600'}>{t("About Us")}</Link>
            <Link to={"/careers"} className={({ isActive }) => isActive ? 'text-red-600 font-semibold' : 'text-gray-800 hover:text-red-600'}>{t("Careers")}</Link>
            <Link to={"/services"} className={({ isActive }) => isActive ? 'text-red-600 font-semibold' : 'text-gray-800 hover:text-red-600'}>{t("Services")}</Link>
            <Link to={"/blog"} className={({ isActive }) => isActive ? 'text-red-600 font-semibold' : 'text-gray-800 hover:text-red-600'}>{t("Blog")}</Link>
            <Link to={"/contact"} className={({ isActive }) => isActive ? 'text-red-600 font-semibold' : 'text-gray-800 hover:text-red-600'}>{t("Contact us")}</Link>
          </div>
          
        </div>
        <div className="flex gap-4 items-center">
   <button className="px-8 hidden md:block py-3 bg-[#F58A071A] text-[#F58A07] rounded-4xl cursor-pointer hover:bg-[#F58A0740] transform transition hover:scale-105">
            Clone project
          </button>
       <select onChange={changelanguage} className="border rounded px-2 py-1  border-none text-orange-400 transform transition hover:scale-105 cursor-pointer">
          <option className='border-none mt-10  rounde-3xl' value="en">English</option>
          <option className='border-none mt-10  rounde-3xl' value="uz">Uzbek</option>
          <option className='border-none mt-10  rounde-3xl' value="ru">Russian</option>
        </select>
        </div>
     
      </div>

      <div className={`fixed inset-0 z-40 ${mobileMenuOpen ? 'block' : 'pointer-events-none'}`} aria-hidden={!mobileMenuOpen}>

        <div
          onClick={() => setMobileMenuOpen(false)}
          className={`absolute inset-0 bg-black transition-opacity ${mobileMenuOpen ? 'opacity-50' : 'opacity-0'}`}
        />
        <aside className={`absolute top-0 right-0 h-full w-72 sm:w-80 bg-white shadow-xl transform transition-transform ${mobileMenuOpen ? 'translate-y-0' : 'translate-x-full'}`}>
          <div className="p-6 h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <img src={image} alt="Logo" className="h-8" />
              <button className="p-2 rounded hover:bg-gray-100" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">✕</button>
            </div>

            <nav className="flex-1">
              <ul className="flex flex-col gap-4">
                {navLinks.map((link, idx) => (
                  <li key={link.to} style={{ transitionDelay: `${idx * 80}ms` }} className={`transform ${mobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0'} transition-all duration-300` }>
                    <Link to={link.to} onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-800 hover:text-orange-500">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6">
              <button className="w-full px-4 py-2 bg-[#F58A07] text-white rounded-full">{t('Clone project')}</button>
              <div className="mt-3">
                <select onChange={changelanguage} className="w-full border rounded px-2 py-2 text-sm">
                  <option value="en">English</option>
                  <option value="uz">Uzbek</option>
                  <option value="ru">Russian</option>
                </select>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </nav>
  )
}
