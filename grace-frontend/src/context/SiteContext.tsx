import React, { createContext, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';
import type { CompanyInfo } from '../types';

const defaultCompanyInfo: CompanyInfo = {
  id: 1,
  company_name: 'Grace Software Development & Skill Center PLC',
  short_name: 'GRACE',
  slogan: 'Empowering Businesses Through Technology and Skills.',
  slogan_am: 'በቴክኖሎጂ እና በክህሎት ንግዶችን እና ግለሰቦችን ማብቃት።',
  email: '',
  phone: '',
  whatsapp: '',
  address: 'Addis Ababa, Ethiopia',
  address_am: 'አዲስ አበባ፣ ኢትዮጵያ',
  google_maps_url: '',
  facebook_url: '',
  linkedin_url: '',
  telegram_url: '',
  instagram_url: '',
  youtube_url: '',
  working_hours: 'Monday – Saturday, 8:30 AM – 5:30 PM EAT',
};

interface SiteContextValue {
  companyInfo: CompanyInfo;
  refreshCompanyInfo: () => Promise<void>;
}

const SiteContext = createContext<SiteContextValue>({
  companyInfo: defaultCompanyInfo,
  refreshCompanyInfo: async () => {},
});

export function SiteProvider({ children }: { children: React.ReactNode }) {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(defaultCompanyInfo);

  const refreshCompanyInfo = async () => {
    try {
      const data = await apiRequest<CompanyInfo>('/company-info/');
      setCompanyInfo(data);
    } catch {
      // Fallback gracefully if API isn't reachable yet
    }
  };

  useEffect(() => {
    refreshCompanyInfo();
  }, []);

  return (
    <SiteContext.Provider value={{ companyInfo, refreshCompanyInfo }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
