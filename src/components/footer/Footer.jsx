import React from "react";
import img from "../../assets/logo (4).svg";
import { GrFacebookOption } from "react-icons/gr";
import { RiInstagramFill } from "react-icons/ri";
import { BsTwitter } from "react-icons/bs";
import { BsYoutube } from "react-icons/bs";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
export default function Footer() {
     const { t, i18n } = useTranslation();
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
      
      const changelanguage = (e) => {
        i18n.changeLanguage(e.target.value)
      };
  return (
    <footer className="bg-[#0E3A5A] text-white px-6 md:px-16 py-12 relative overflow-hidden">
      <div className="absolute right-0 top-10 w-10 h-40 bg-[#F58A07] rounded-l-2xl"></div>
      <div className="absolute left-0 bottom-10 w-10 h-20 bg-[#F58A07] rounded-r-2xl"></div>

      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:justify-between gap-10">
          <div className="flex flex-col gap-4 max-w-sm">
            <img src={img} className="font-bold text-white text-xl cursor-pointer" alt="Finsweet Logo" />

            <p className="text-lg font-semibold">
              {t("Bespoke software solutions")}
            </p>
            <div className="flex gap-4">
              <div className="cursor-pointer text-xl"><GrFacebookOption /></div>
              <div className="cursor-pointer text-xl"><BsYoutube /></div>
              <div className="cursor-pointer text-xl"><RiInstagramFill /></div>
              <div className="cursor-pointer text-xl"><BsTwitter /></div>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-semibold">{t("Company")}</h3>
            <p className="cursor-pointer">{t("About Us")}</p>
            <p className="cursor-pointer">{t("Careers")}</p>
            <p className="cursor-pointer">{t("Services")}</p>
            <p className="cursor-pointer">{t("Blog")}</p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-semibold">{t("Connect")}</h3>
            <p className="cursor-pointer">hi@finsweet.com</p>
            <p className="cursor-pointer">+(123) 456-7890</p>
          </div>
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold">{t("Join Newsletter")}</h3>

            <input
              type="text"
              placeholder="Type email here"
              className="px-4 py-2 rounded-full text-black bg-white outline-none"
            />

            <button className="bg-[#F58A07] px-6 py-2 rounded-full cursor-pointer hover:opacity-90 transition">
              Subscribe
            </button>
          </div>

        </div>
        <div className="flex flex-col md:flex-row justify-between text-sm opacity-80 gap-4">
          <p>{t("© All rights reserved – Finsweet")}</p>

          <div className="flex gap-6">
            <Link to={"/login"} className="cursor-pointer">{t("Privacy Policy")}</Link>
            <Link to={"*"} className="cursor-pointer">{t("Terms & Conditions")}</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
