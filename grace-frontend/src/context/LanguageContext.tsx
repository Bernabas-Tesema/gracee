import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'am';

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      services: 'Services',
      solutions: 'Solutions',
      skillCenter: 'Skill Center',
      projects: 'Projects',
      products: 'Products',
      contact: 'Contact Us',
      getQuote: 'Get a Quote',
      enrollNow: 'Enroll Now',
    },
    hero: {
      locationTag: 'Arba Minch, Ethiopia · Initiating Global Tech',
      headline: 'Empowering Businesses Through Technology and Skills.',
      subheadline:
        'From innovative software development and intelligent data solutions to professional technology training, Grace helps individuals and organizations build, grow, and succeed in the digital world.',
      ctaServices: 'Explore Our Services',
      ctaTraining: 'Explore Our Training',
    },
    intro: {
      label: 'Who We Are',
      heading: 'Technology, Innovation and Skills Under One Roof.',
      p1: 'At Grace, we believe technology creates opportunities when combined with knowledge, creativity, and practical experience.',
      p2: 'We provide integrated technology services and professional training that help businesses operate efficiently and individuals develop valuable digital skills.',
      p3: 'Our work connects innovation, technical expertise, and real-world solutions.',
      cta: 'Discover Grace',
    },
    divisions: {
      label: 'Our Core Business Areas',
      heading: 'Three Pillars. One Integrated Mission.',
      learnMore: 'Learn More',
      items: [
        {
          code: '01 · GRACE TECHNOLOGIES',
          title: 'Software & Technology Solutions',
          description:
            'Developing reliable, scalable, and innovative digital solutions for modern businesses—from custom software and APIs to AI, cloud, cybersecurity, and automation.',
          link: '/services',
        },
        {
          code: '02 · GRACE DIGITAL SERVICES',
          title: 'Digital Services & Innovation',
          description:
            'Helping businesses improve their operations through data intelligence, artificial intelligence, creative digital marketing, technology products, and delivery & logistics.',
          link: '/services',
        },
        {
          code: '03 · GRACE SKILL CENTER',
          title: 'Grace Skill Center',
          description:
            'Providing practical, career-oriented training in programming, data mining, AI, video editing, English language, and digital marketing that prepares individuals for real-world opportunities.',
          link: '/skill-center',
        },
      ],
    },
    servicesSection: {
      label: 'Our Services',
      heading: 'Comprehensive Capabilities Built for Modern Growth.',
      sub: 'Explore our eight core service areas spanning software engineering, AI & data intelligence, digital design, logistics, and creative media.',
      learnMore: 'Learn More',
      requestQuote: 'Request a Quote',
      viewAll: 'View All Services & Details',
    },
    whyChoose: {
      label: 'Why Choose Grace?',
      heading: 'Your Technology and Growth Partner.',
      items: [
        {
          title: 'Innovation',
          desc: 'We develop modern solutions for real challenges.',
        },
        {
          title: 'Quality',
          desc: 'We prioritize reliable and maintainable work.',
        },
        {
          title: 'Practical Expertise',
          desc: 'We focus on practical implementation.',
        },
        {
          title: 'Customer Focus',
          desc: "We understand each client's needs.",
        },
        {
          title: 'Integrated Solutions',
          desc: 'We connect technology, training, and digital services.',
        },
        {
          title: 'Continuous Learning',
          desc: 'We embrace new technologies and skills.',
        },
      ],
    },
    projectsSection: {
      label: 'Featured Projects',
      heading: 'Turning Ideas Into Digital Solutions.',
      viewProject: 'View Project',
      viewAll: 'Explore Full Portfolio',
    },
    skillSection: {
      label: 'Grace Skill Center',
      heading: 'Learn Skills. Build Your Future.',
      description:
        'Grace Skill Center provides practical and accessible training designed to help students, graduates, professionals, and aspiring technology experts develop valuable skills.',
      exploreAll: 'Explore All Courses',
      register: 'Register for Training',
    },
    approach: {
      label: 'Our Training Approach',
      heading: 'Learn by Doing. Grow Through Practice.',
      points: [
        'Practical learning',
        'Project-based training',
        'Experienced instructors',
        'Real-world exercises',
        'Individual development',
        'Career-oriented skills',
        'Continuous improvement',
      ],
    },
    process: {
      label: 'Our Process',
      heading: 'How We Work With Clients.',
      steps: [
        { num: '01', title: 'Understand Your Needs', desc: 'We listen carefully to your goals, constraints, and operational context.' },
        { num: '02', title: 'Plan the Right Solution', desc: 'We define clear architecture, scope, and practical milestones.' },
        { num: '03', title: 'Design and Develop', desc: 'Our engineers and designers build clean, scalable systems.' },
        { num: '04', title: 'Test and Improve', desc: 'Rigorous quality assurance, usability checks, and refinement.' },
        { num: '05', title: 'Deliver and Support', desc: 'Smooth deployment backed by ongoing technical support and training.' },
      ],
    },
    ctaBanner: {
      heading: "Let's Build Something Great Together.",
      desc: 'Whether you need a technology solution, professional training, or digital transformation support, Grace is ready to help you move forward.',
      startProject: 'Start a Project',
      joinTraining: 'Join Our Training',
    },
    footer: {
      tagline: 'GRACE — Technology, Innovation, and Skills for a Better Future.',
      company: 'Company',
      services: 'Services',
      training: 'Training',
      legal: 'Legal & Connect',
      privacy: 'Privacy Policy',
      terms: 'Terms and Conditions',
      rights: 'Grace Software Development & Skill Center PLC. All Rights Reserved.',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      about: 'ስለ እኛ',
      services: 'አገልግሎቶች',
      solutions: 'መፍትሄዎች',
      skillCenter: 'የክህሎት ማዕከል',
      projects: 'ፕሮጀክቶች',
      products: 'ምርቶች',
      contact: 'ያግኙን',
      getQuote: 'ዋጋ ይጠይቁ',
      enrollNow: 'አሁን ይመዝገቡ',
    },
    hero: {
      locationTag: 'አዲስ አበባ፣ ኢትዮጵያ · ቴክኖሎጂ እና ክህሎት',
      headline: 'በቴክኖሎጂ እና በክህሎት ንግዶችን እና ግለሰቦችን ማብቃት።',
      subheadline:
        'ከዘመናዊ የሶፍትዌር ልማት እና ብልህ የዳታ መፍትሄዎች እስከ ተግባራዊ የቴክኖሎጂ ስልጠናዎች ድረስ፣ ግሬስ ግለሰቦች እና ድርጅቶች በዲጂታል ዓለም እንዲገነቡ፣ እንዲያድጉ እና እንዲሳካላቸው ያግዛል።',
      ctaServices: 'አገልግሎቶቻችንን ይመልከቱ',
      ctaTraining: 'ስልጠናዎቻችንን ይመልከቱ',
    },
    intro: {
      label: 'እኛ ማን ነን',
      heading: 'ቴክኖሎጂ፣ ፈጠራ እና ክህሎት በአንድ ጣሪያ ስር።',
      p1: 'በግሬስ፣ ቴክኖሎጂ ከእውቀት፣ ከፈጠራ እና ከተግባራዊ ልምድ ጋር ሲጣመር ትልቅ እድሎችን እንደሚፈጥር እናምናለን።',
      p2: 'ንግዶች በቅልጥፍና እንዲሰሩ እና ግለሰቦች ጠቃሚ ዲጂታል ክህሎቶችን እንዲያዳብሩ የተቀናጁ የቴክኖሎጂ አገልግሎቶችን እና ሙያዊ ስልጠናዎችን እንሰጣለን።',
      p3: 'ስራችን ፈጠራን፣ የቴክኒክ እውቀትን እና ተግባራዊ መፍትሄዎችን ያገናኛል።',
      cta: 'ግሬስን ይወቁ',
    },
    divisions: {
      label: 'ዋና የስራ ዘርፎቻችን',
      heading: 'ሶስት ምሰሶዎች። አንድ የተቀናጀ ተልዕኮ።',
      learnMore: 'ተጨማሪ ይወቁ',
      items: [
        {
          code: '01 · ግሬስ ቴክኖሎጂዎች',
          title: 'የሶፍትዌር እና ቴክኖሎጂ መፍትሄዎች',
          description:
            'ለዘመናዊ ንግዶች አስተማማኝ እና ሊሰፉ የሚችሉ ዲጂታል መፍትሄዎችን ማልማት — ከብጁ ሶፍትዌር እና API እስከ AI፣ ክላውድ እና አውቶሜሽን።',
          link: '/services',
        },
        {
          code: '02 · ግሬስ ዲጂታል አገልግሎቶች',
          title: 'ዲጂታል አገልግሎቶች እና ፈጠራ',
          description:
            'በዳታ ትንተና፣ በAI፣ በፈጠራ ዲጂታል ማርኬቲንግ፣ በቴክኖሎጂ ምርቶች እና በዴሊቨሪና ሎጂስቲክስ አማካኝነት የንግድ ስራዎችን ማሻሻል።',
          link: '/services',
        },
        {
          code: '03 · ግሬስ የክህሎት ማዕከል',
          title: 'ግሬስ የክህሎት ማዕከል',
          description:
            'በፕሮግራሚንግ፣ በዳታ ማይኒንግ፣ በAI፣ በቪዲዮ ኤዲቲንግ፣ በእንግሊዝኛ ቋንቋ እና በዲጂታል ማርኬቲንግ ተግባራዊ እና ለስራ ዝግጁ የሚያደርጉ ስልጠናዎችን መስጠት።',
          link: '/skill-center',
        },
      ],
    },
    servicesSection: {
      label: 'አገልግሎቶቻችን',
      heading: 'ለዘመናዊ እድገት የተገነቡ የተሟሉ አገልግሎቶች።',
      sub: 'ሶፍትዌር ልማትን፣ AI እና ዳታ ትንተናን፣ ዲጂታል ዲዛይንን፣ ሎጂስቲክስን እና ሚዲያን የሚያካትቱ ስምንት ዋና አገልግሎቶቻችንን ይመልከቱ።',
      learnMore: 'ተጨማሪ ይወቁ',
      requestQuote: 'ዋጋ ይጠይቁ',
      viewAll: 'ሁሉንም አገልግሎቶች ይመልከቱ',
    },
    whyChoose: {
      label: 'ለምን ግሬስን ይመርጣሉ?',
      heading: 'የቴክኖሎጂ እና የእድገት አጋርዎ።',
      items: [
        { title: 'ፈጠራ', desc: 'ለተጨባጭ ተግዳሮቶች ዘመናዊ መፍትሄዎችን እንፈጥራለን።' },
        { title: 'ጥራት', desc: 'አስተማማኝ እና በቀላሉ የሚቀጥል ስራ ላይ እናተኩራለን።' },
        { title: 'ተግባራዊ እውቀት', desc: 'በተግባራዊ አተገባበር ላይ ትኩረት እናደርጋለን።' },
        { title: 'የደንበኛ ትኩረት', desc: 'የእያንዳንዱን ደንበኛ ፍላጎት በጥልቀት እንረዳለን።' },
        { title: 'የተቀናጁ መፍትሄዎች', desc: 'ቴክኖሎጂን፣ ስልጠናን እና ዲጂታል አገልግሎቶችን እናገናኛለን።' },
        { title: 'ቀጣይነት ያለው መማር', desc: 'አዳዲስ ቴክኖሎጂዎችን እና ክህሎቶችን በቀጣይነት እንቀበላለን።' },
      ],
    },
    projectsSection: {
      label: 'ተመራጭ ፕሮጀክቶች',
      heading: 'ሀሳቦችን ወደ ዲጂታል መፍትሄዎች መቀየር።',
      viewProject: 'ፕሮጀክቱን ይመልከቱ',
      viewAll: 'ሁሉንም ፕሮጀክቶች ይመልከቱ',
    },
    skillSection: {
      label: 'ግሬስ የክህሎት ማዕከል',
      heading: 'ክህሎትን ይማሩ። የወደፊት ህይወትዎን ይገንቡ።',
      description:
        'ግሬስ የክህሎት ማዕከል ተማሪዎች፣ ተመራቂዎች፣ ባለሙያዎች እና የቴክኖሎጂ ፍላጎት ያላቸው ግለሰቦች ጠቃሚ ክህሎቶችን እንዲያዳብሩ ተግባራዊ እና ተደራሽ ስልጠና ይሰጣል።',
      exploreAll: 'ሁሉንም ኮርሶች ይመልከቱ',
      register: 'ለስልጠና ይመዝገቡ',
    },
    approach: {
      label: 'የስልጠና አቀራረባችን',
      heading: 'በመስራት ይማሩ። በልምምድ ያድጉ።',
      points: [
        'ተግባራዊ ትምህርት',
        'በፕሮጀክት ላይ የተመሰረተ ስልጠና',
        'ልምድ ያላቸው አሰልጣኞች',
        'የገሃዱ ዓለም ልምምዶች',
        'የግል እድገት ክትትል',
        'ለስራ ዝግጁ የሚያደርጉ ክህሎቶች',
        'ቀጣይነት ያለው መሻሻል',
      ],
    },
    process: {
      label: 'የስራ ሂደታችን',
      heading: 'ከደንበኞቻችን ጋር እንዴት እንደምንሰራ።',
      steps: [
        { num: '01', title: 'ፍላጎትዎን መረዳት', desc: 'ግቦችዎን እና የስራ ሁኔታዎን በጥንቃቄ እናዳምጣለን።' },
        { num: '02', title: 'ትክክለኛውን መፍትሄ ማቀድ', desc: 'ግልጽ አርክቴክቸር፣ ወሰን እና የስራ ደረጃዎችን እናዘጋጃለን።' },
        { num: '03', title: 'ዲዛይን እና ልማት', desc: 'መሐንዲሶቻችን እና ዲዛይነሮቻችን አስተማማኝ ሲስተሞችን ይገነባሉ።' },
        { num: '04', title: 'መሞከር እና ማሻሻል', desc: 'ጥብቅ የጥራት ፍተሻ እና ማሻሻያዎችን እናደርጋለን።' },
        { num: '05', title: 'ማስረከብ እና ድጋፍ', desc: 'ቀጣይነት ባለው የቴክኒክ ድጋፍ እና ስልጠና የተደገፈ ርክክብ።' },
      ],
    },
    ctaBanner: {
      heading: 'አብረን ታላቅ ነገር እንገንባ።',
      desc: 'የቴክኖሎጂ መፍትሄ፣ ሙያዊ ስልጠና ወይም የዲጂታል ለውጥ ድጋፍ ቢፈልጉ ግሬስ ወደፊት እንዲራመዱ ለመርዳት ዝግጁ ነው።',
      startProject: 'ፕሮጀክት ይጀምሩ',
      joinTraining: 'ስልጠናችንን ይቀላቀሉ',
    },
    footer: {
      tagline: 'ግሬስ — ለተሻለ ነገ ቴክኖሎጂ፣ ፈጠራ እና ክህሎት።',
      company: 'ኩባንያ',
      services: 'አገልግሎቶች',
      training: 'ስልጠና',
      legal: 'ህጋዊ እና ግንኙነት',
      privacy: 'የግላዊነት ፖሊሲ',
      terms: 'ውሎች እና ሁኔታዎች',
      rights: 'ግሬስ ሶፍትዌር ልማት እና የክህሎት ማዕከል ኃ.የተ.የግ.ማ.። መብቱ በህግ የተጠበቀ ነው።',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (typeof translations)['en'];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: translations.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang] = useState<Language>('en');

  const setLang = (_next: Language) => {
    localStorage.setItem('grace_lang', 'en');
  };

  useEffect(() => {
    localStorage.setItem('grace_lang', 'en');
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations.en }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
