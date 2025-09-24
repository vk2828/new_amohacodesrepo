// src/components/BusinessPartners.tsx
import type { FC } from "react";
import googleLogo from "../assets/google.png";
import microsoftLogo from "../assets/microsoft.png";
import amazonLogo from "../assets/amazon.png";

interface BusinessPartnersProps {
  darkMode: boolean;
}

const BusinessPartners: FC<BusinessPartnersProps> = () => {
  return (
    <div>
      <h3 className="text-2xl font-bold mb-6 text-left">Business Partners</h3>
      <div className="flex flex-wrap items-center justify-center gap-12 mb-12">
        <img
          src={googleLogo}
          alt="Google"
          className="p-6 transition-transform transform hover:scale-105 hover:shadow-xl cursor-pointer"
        />
        <img
          src={microsoftLogo}
          alt="Microsoft"
          className="p-6 transition-transform transform hover:scale-105 hover:shadow-xl cursor-pointer"
        />
        <img
          src={amazonLogo}
          alt="Amazon"
          className="p-6 transition-transform transform hover:scale-105 hover:shadow-xl cursor-pointer"
        />
      </div>
    </div>
  );
};

export default BusinessPartners;
