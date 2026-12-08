import { BookingStatus, Language } from '../types';

export interface Translations {
  brand: string;
  navServices: string;
  navCoverage: string;
  navHowItWorks: string;
  navAdmin: string;
  navBookNow: string;
  heroLocation: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroMetric1Label: string;
  heroMetric1Value: string;
  heroMetric2Label: string;
  heroMetric2Value: string;
  heroMetric3Label: string;
  heroMetric3Value: string;
  heroMetric4Label: string;
  heroMetric4Value: string;
  servicesHeading: string;
  servicesSubheading: string;
  inspectionFeeLabel: string;
  bookServiceBtn: string;
  coverageHeading: string;
  coverageSubheading: string;
  vaishaliTitle: string;
  vaishaliDesc: string;
  chapraTitle: string;
  chapraDesc: string;
  howHeading: string;
  howSubheading: string;
  howSteps: { num: string; title: string; desc: string }[];
  modalTitle: string;
  modalSubtitle: string;
  selectServiceLabel: string;
  nameLabel: string;
  namePlaceholder: string;
  mobileLabel: string;
  mobilePlaceholder: string;
  districtLabel: string;
  vaishaliOption: string;
  chapraOption: string;
  addressLabel: string;
  addressPlaceholder: string;
  dateLabel: string;
  timeLabel: string;
  submitBookingBtn: string;
  submittingBtn: string;
  cancelBtn: string;
  confirmedTitle: string;
  confirmedSubtitle: string;
  bookingIdLabel: string;
  copyIdBtn: string;
  copiedIdBtn: string;
  statusPendingLabel: string;
  summaryService: string;
  summaryCustomer: string;
  summaryMobile: string;
  summaryDistrict: string;
  summaryAddress: string;
  summarySchedule: string;
  bookAnotherBtn: string;
  doneBtn: string;
  validationName: string;
  validationMobile: string;
  validationAddress: string;
  validationDate: string;
  submitError: string;
  adminTitle: string;
  adminSubtitle: string;
  adminSignInTitle: string;
  adminSignInDesc: string;
  adminSignInBtn: string;
  adminUnauthorizedTitle: string;
  adminUnauthorizedDesc: string;
  adminSignOutBtn: string;
  adminBackHomeBtn: string;
  adminRefreshBtn: string;
  adminSearchPlaceholder: string;
  adminAllDistricts: string;
  adminAllServices: string;
  adminAllStatuses: string;
  adminStatTotal: string;
  adminStatVaishali: string;
  adminStatChapra: string;
  adminStatPending: string;
  adminEmptyTitle: string;
  adminEmptyDesc: string;
  adminErrorTitle: string;
  adminColBookingId: string;
  adminColService: string;
  adminColCustomer: string;
  adminColDistrictAddress: string;
  adminColSchedule: string;
  adminColStatus: string;
  adminColActions: string;
  adminDeleteConfirm: string;
  adminDeleteYes: string;
  adminDeleteNo: string;
  footerTagline: string;
  footerCopyright: string;
  statusLabels: Record<BookingStatus, string>;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    brand: 'SevaSathi',
    navServices: 'Services',
    navCoverage: 'Coverage',
    navHowItWorks: 'How It Works',
    navAdmin: 'Admin',
    navBookNow: 'Book Service',
    heroLocation: 'Vaishali · Chapra · Bihar',
    heroTitle: 'Trusted Home Repair Across Vaishali & Chapra.',
    heroSubtitle:
      'Verified local technicians for AC Service, TV Repair, Fridge, Washing Machine, Geyser, and Electrician needs at your doorstep.',
    heroPrimaryCta: 'Book a Technician',
    heroSecondaryCta: 'Browse 6 Services',
    heroMetric1Label: 'Service Districts',
    heroMetric1Value: 'Vaishali & Chapra',
    heroMetric2Label: 'Visit Inspection',
    heroMetric2Value: 'From ₹149',
    heroMetric3Label: 'Doorstep Arrival',
    heroMetric3Value: 'Same-Day Visit',
    heroMetric4Label: 'Repair Assurance',
    heroMetric4Value: '30-Day Warranty',
    servicesHeading: 'Choose Your Home Service',
    servicesSubheading:
      'Select any of our 6 core repair & electrical services to schedule a certified technician in Vaishali or Chapra.',
    inspectionFeeLabel: 'Visit from',
    bookServiceBtn: 'Book Service',
    coverageHeading: 'Dedicated Local Coverage in Bihar',
    coverageSubheading:
      'Stationed technician teams in both Hajipur (Vaishali) and Chapra (Saran) ensure prompt doorstep visits without city-travel delays.',
    vaishaliTitle: 'Vaishali District (वैशाली)',
    vaishaliDesc: 'Serving Hajipur headquarters, residential colonies, and surrounding blocks daily.',
    chapraTitle: 'Chapra / Saran District (छपरा)',
    chapraDesc: 'Fast technician dispatch across Chapra town, Sonpur, Marhaura, and nearby areas.',
    howHeading: 'Simple 3-Step Doorstep Booking',
    howSubheading: 'No app downloads or hidden call-center queues. Book in under a minute.',
    howSteps: [
      {
        num: '01.',
        title: 'Pick Your Service',
        desc: 'Choose AC, TV, Fridge, Washing Machine, Geyser, or Electrician.',
      },
      {
        num: '02.',
        title: 'Share Address & Slot',
        desc: 'Enter your Name, 10-digit Mobile, Vaishali or Chapra district, and preferred time.',
      },
      {
        num: '03.',
        title: 'Instant Booking ID',
        desc: 'Receive an instant Booking Confirmed receipt and technician visit at your doorstep.',
      },
    ],
    modalTitle: 'Book Home Service',
    modalSubtitle: 'Vaishali & Chapra Doorstep Technician Dispatch',
    selectServiceLabel: 'Selected Service / चयनित सेवा',
    nameLabel: 'Full Name / पूरा नाम',
    namePlaceholder: 'e.g. Rajesh Kumar',
    mobileLabel: 'Mobile Number / मोबाइल नंबर',
    mobilePlaceholder: '10-digit mobile (e.g. 9835012345)',
    districtLabel: 'District / जिला',
    vaishaliOption: 'Vaishali (वैशाली)',
    chapraOption: 'Chapra (छपरा)',
    addressLabel: 'Full Address / पूरा पता',
    addressPlaceholder: 'House/Ward No., Mohalla/Village, Landmark, Block',
    dateLabel: 'Preferred Date / तारीख',
    timeLabel: 'Preferred Time / समय',
    submitBookingBtn: 'Confirm Booking',
    submittingBtn: 'Confirming...',
    cancelBtn: 'Cancel',
    confirmedTitle: 'Booking Confirmed! Opening WhatsApp...',
    confirmedSubtitle: 'Your booking is saved. Opening WhatsApp with all your booking details...',
    bookingIdLabel: 'Booking ID',
    copyIdBtn: 'Copy ID',
    copiedIdBtn: 'Copied',
    statusPendingLabel: 'Pending Technician Assignment',
    summaryService: 'Service',
    summaryCustomer: 'Customer',
    summaryMobile: 'Mobile',
    summaryDistrict: 'District',
    summaryAddress: 'Address',
    summarySchedule: 'Date & Time',
    bookAnotherBtn: 'Book Another Service',
    doneBtn: 'Back to Home',
    validationName: 'Please enter a valid full name (at least 2 characters).',
    validationMobile: 'Please enter a valid 10-digit Indian mobile number starting with 6–9.',
    validationAddress: 'Please enter your complete address with landmark (at least 5 characters).',
    validationDate: 'Please select a valid service date.',
    submitError: 'Unable to submit booking right now. Please check your internet connection and retry.',
    adminTitle: 'Bookings Admin Dashboard',
    adminSubtitle: 'Monitor, verify, and update customer service requests across Vaishali and Chapra.',
    adminSignInTitle: 'Admin Access Required',
    adminSignInDesc:
      'Sign in with your authorized administrator Google account to view customer bookings and manage service statuses.',
    adminSignInBtn: 'Sign in with Google',
    adminUnauthorizedTitle: 'Access Restricted',
    adminUnauthorizedDesc: 'is not authorized to view customer booking records. Please sign in with the administrator account.',
    adminSignOutBtn: 'Sign Out',
    adminBackHomeBtn: 'Customer Home',
    adminRefreshBtn: 'Refresh',
    adminSearchPlaceholder: 'Search Booking ID, Name, or Mobile...',
    adminAllDistricts: 'All Districts',
    adminAllServices: 'All Services',
    adminAllStatuses: 'All Statuses',
    adminStatTotal: 'Total Bookings',
    adminStatVaishali: 'Vaishali District',
    adminStatChapra: 'Chapra District',
    adminStatPending: 'Pending Action',
    adminEmptyTitle: 'No matching bookings found',
    adminEmptyDesc: 'Bookings submitted from the customer portal will appear here immediately.',
    adminErrorTitle: 'Unable to load bookings',
    adminColBookingId: 'Booking ID',
    adminColService: 'Service',
    adminColCustomer: 'Customer',
    adminColDistrictAddress: 'District & Address',
    adminColSchedule: 'Date & Time',
    adminColStatus: 'Status',
    adminColActions: 'Manage',
    adminDeleteConfirm: 'Delete?',
    adminDeleteYes: 'Delete',
    adminDeleteNo: 'Keep',
    footerTagline: 'Reliable appliance & electrical repair across Vaishali and Chapra districts, Bihar.',
    footerCopyright: '© 2026 SevaSathi Home Services · Vaishali & Chapra, Bihar',
    statusLabels: {
      pending: 'Pending',
      confirmed: 'Confirmed',
      completed: 'Completed',
      cancelled: 'Cancelled',
    },
  },
  hi: {
    brand: 'SevaSathi',
    navServices: 'सेवाएं',
    navCoverage: 'सेवा क्षेत्र',
    navHowItWorks: 'प्रक्रिया',
    navAdmin: 'एडमिन',
    navBookNow: 'सेवा बुक करें',
    heroLocation: 'वैशाली · छपरा · बिहार',
    heroTitle: 'वैशाली और छपरा में भरोसेमंद होम रिपेयर सेवा।',
    heroSubtitle:
      'एसी सर्विस, टीवी रिपेयर, फ्रिज, वॉशिंग मशीन, गीज़र और इलेक्ट्रीशियन की प्रमाणित सेवा अब सीधे आपके घर पर।',
    heroPrimaryCta: 'टेक्नीशियन बुक करें',
    heroSecondaryCta: 'सभी 6 सेवाएं देखें',
    heroMetric1Label: 'सेवा जिले',
    heroMetric1Value: 'वैशाली और छपरा',
    heroMetric2Label: 'विज़िट शुल्क',
    heroMetric2Value: '₹149 से शुरू',
    heroMetric3Label: 'पहुंच समय',
    heroMetric3Value: 'उसी दिन सेवा',
    heroMetric4Label: 'मरम्मत भरोसा',
    heroMetric4Value: '30 दिन की वारंटी',
    servicesHeading: 'अपनी होम सर्विस चुनें',
    servicesSubheading:
      'वैशाली या छपरा में कुशल टेक्नीशियन बुलाने के लिए नीचे दी गई 6 सेवाओं में से किसी पर भी क्लिक करें।',
    inspectionFeeLabel: 'विज़िट शुल्क',
    bookServiceBtn: 'बुक करें',
    coverageHeading: 'वैशाली और छपरा में समर्पित सेवा',
    coverageSubheading:
      'हाजीपुर (वैशाली) और छपरा (सारण) में हमारी स्थानीय टीमें तेज़ और समय पर होम विज़िट सुनिश्चित करती हैं।',
    vaishaliTitle: 'वैशाली जिला (Vaishali)',
    vaishaliDesc: 'हाजीपुर मुख्य शहर, आवासीय कॉलोनियों और आस-पास के प्रखंडों में प्रतिदिन सेवा।',
    chapraTitle: 'छपरा / सारण जिला (Chapra)',
    chapraDesc: 'छपरा शहर, सोनपुर, मढ़ौरा और आसपास के क्षेत्रों में त्वरित टेक्नीशियन सुविधा।',
    howHeading: 'सिर्फ 3 आसान चरणों में बुकिंग',
    howSubheading: 'बिना किसी झंझट के 1 मिनट में अपनी सेवा बुक करें।',
    howSteps: [
      {
        num: '01.',
        title: 'सेवा चुनें',
        desc: 'एसी, टीवी, फ्रिज, वॉशिंग मशीन, गीज़र या इलेक्ट्रीशियन में से चुनें।',
      },
      {
        num: '02.',
        title: 'पता और समय भरें',
        desc: 'अपना नाम, 10 अंकों का मोबाइल नंबर, जिला (वैशाली या छपरा) और समय दर्ज करें।',
      },
      {
        num: '03.',
        title: 'तुरंत बुकिंग आईडी पाएं',
        desc: 'तुरंत बुकिंग कन्फर्म रसीद प्राप्त करें और घर पर सेवा पाएं।',
      },
    ],
    modalTitle: 'होम सर्विस बुक करें',
    modalSubtitle: 'वैशाली और छपरा होम विज़िट बुकिंग फॉर्म',
    selectServiceLabel: 'चयनित सेवा / Service',
    nameLabel: 'पूरा नाम / Full Name',
    namePlaceholder: 'जैसे: राजेश कुमार',
    mobileLabel: 'मोबाइल नंबर / Mobile Number',
    mobilePlaceholder: '10 अंकों का मोबाइल नंबर (जैसे 9835012345)',
    districtLabel: 'जिला / District',
    vaishaliOption: 'वैशाली (Vaishali)',
    chapraOption: 'छपरा (Chapra)',
    addressLabel: 'पूरा पता / Full Address',
    addressPlaceholder: 'मकान/वार्ड नंबर, मोहल्ला/गाँव, नजदीकी पहचान, प्रखंड',
    dateLabel: 'पसंदीदा तारीख / Date',
    timeLabel: 'पसंदीदा समय / Time',
    submitBookingBtn: 'बुकिंग कन्फर्म करें',
    submittingBtn: 'बुकिंग हो रही है...',
    cancelBtn: 'रद्द करें',
    confirmedTitle: 'बुकिंग कन्फर्म हो गई! WhatsApp खुल रहा है...',
    confirmedSubtitle: 'आपकी बुकिंग सेव हो गई है। आपके सभी विवरण के साथ WhatsApp अपने आप खुल रहा है...',
    bookingIdLabel: 'बुकिंग आईडी (Booking ID)',
    copyIdBtn: 'आईडी कॉपी करें',
    copiedIdBtn: 'कॉपी हो गई',
    statusPendingLabel: 'टेक्नीशियन असाइनमेंट प्रतीक्षारत',
    summaryService: 'सेवा',
    summaryCustomer: 'ग्राहक का नाम',
    summaryMobile: 'मोबाइल',
    summaryDistrict: 'जिला',
    summaryAddress: 'पूरा पता',
    summarySchedule: 'तारीख व समय',
    bookAnotherBtn: 'दूसरी सेवा बुक करें',
    doneBtn: 'होम पेज पर जाएं',
    validationName: 'कृपया कम से कम 2 अक्षरों का सही नाम दर्ज करें।',
    validationMobile: 'कृपया 6 से 9 से शुरू होने वाला 10 अंकों का सही मोबाइल नंबर दर्ज करें।',
    validationAddress: 'कृपया नजदीकी पहचान सहित कम से कम 5 अक्षरों का पूरा पता दर्ज करें।',
    validationDate: 'कृपया सही तारीख चुनें।',
    submitError: 'अभी बुकिंग सबमिट नहीं हो पा रही है। कृपया इंटरनेट जांचें और पुनः प्रयास करें।',
    adminTitle: 'एडमिन बुकिंग डैशबोर्ड',
    adminSubtitle: 'वैशाली और छपरा जिले की सभी ग्राहक बुकिंग देखें और स्थिति अपडेट करें।',
    adminSignInTitle: 'एडमिन लॉगिन आवश्यक है',
    adminSignInDesc:
      'सभी ग्राहकों की बुकिंग देखने और स्टेटस बदलने के लिए कृपया अधिकृत एडमिन Google खाते से साइन इन करें।',
    adminSignInBtn: 'Google से साइन इन करें',
    adminUnauthorizedTitle: 'अनुमति नहीं है',
    adminUnauthorizedDesc: 'को ग्राहक बुकिंग देखने की अनुमति नहीं है। कृपया एडमिन खाते से साइन इन करें।',
    adminSignOutBtn: 'साइन आउट',
    adminBackHomeBtn: 'होम पेज',
    adminRefreshBtn: 'रिफ्रेश',
    adminSearchPlaceholder: 'बुकिंग आईडी, नाम या मोबाइल से खोजें...',
    adminAllDistricts: 'सभी जिले',
    adminAllServices: 'सभी सेवाएं',
    adminAllStatuses: 'सभी स्थिति',
    adminStatTotal: 'कुल बुकिंग',
    adminStatVaishali: 'वैशाली जिला',
    adminStatChapra: 'छपरा जिला',
    adminStatPending: 'प्रतीक्षारत',
    adminEmptyTitle: 'कोई बुकिंग नहीं मिली',
    adminEmptyDesc: 'ग्राहकों द्वारा की गई नई बुकिंग यहाँ दिखाई देंगी।',
    adminErrorTitle: 'बुकिंग लोड करने में समस्या',
    adminColBookingId: 'बुकिंग आईडी',
    adminColService: 'सेवा',
    adminColCustomer: 'ग्राहक',
    adminColDistrictAddress: 'जिला व पता',
    adminColSchedule: 'तारीख व समय',
    adminColStatus: 'स्थिति',
    adminColActions: 'प्रबंधन',
    adminDeleteConfirm: 'हटाएं?',
    adminDeleteYes: 'हटाएं',
    adminDeleteNo: 'रखें',
    footerTagline: 'वैशाली और छपरा जिले (बिहार) में विश्वसनीय घरेलू उपकरण व इलेक्ट्रिकल मरम्मत सेवा।',
    footerCopyright: '© 2026 SevaSathi होम सर्विसेज़ · वैशाली व छपरा, बिहार',
    statusLabels: {
      pending: 'प्रतीक्षारत',
      confirmed: 'कन्फर्म',
      completed: 'पूर्ण',
      cancelled: 'रद्द',
    },
  },
};
