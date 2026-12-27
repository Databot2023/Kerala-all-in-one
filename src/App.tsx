import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Briefcase,
  Building2,
  Car,
  Check,
  CheckSquare,
  ChevronRight,
  Copy,
  Download,
  FileText,
  Flag,
  GraduationCap,
  HeartPulse,
  IdCard,
  Landmark,
  LayoutGrid,
  MapPin,
  Menu,
  Phone,
  Printer,
  RotateCcw,
  Scale,
  Search,
  ShieldCheck,
  ShoppingBasket,
  Sprout,
  Star,
  X,
  Zap,
} from 'lucide-react';

type Lang = 'en' | 'ml';
type Jurisdiction = 'kerala' | 'india';
type GroupId =
  | 'certificates'
  | 'identity'
  | 'jobs'
  | 'ration'
  | 'land'
  | 'transport'
  | 'education'
  | 'utilities'
  | 'pension'
  | 'health'
  | 'business'
  | 'legal'
  | 'agriculture';

interface WorkGroup {
  id: GroupId;
  order: string;
  en: string;
  ml: string;
  descEn: string;
  descMl: string;
}

interface Portal {
  id: string;
  group: GroupId;
  jurisdiction: Jurisdiction;
  en: string;
  ml: string;
  short: string;
  dept: string;
  url: string;
  domain: string;
  descEn: string;
  descMl: string;
  docs: string;
  access: string;
  popular?: boolean;
  migratedNote?: string;
  keywords: string[];
}

interface Helpline {
  id: string;
  number: string;
  en: string;
  ml: string;
  hours: string;
}

interface ReportItem {
  id: string;
  portal: string;
  type: 'broken' | 'outdated' | 'new';
  note: string;
  date: string;
}

const VERIFIED = '2026-12-27';

const GROUPS: WorkGroup[] = [
  { id: 'certificates', order: '01', en: 'Certificates & Local Body', ml: 'സർട്ടിഫിക്കറ്റ് & തദ്ദേശം', descEn: 'Income, caste, birth, death, marriage, tax.', descMl: 'വരുമാനം, ജാതി, ജനനം, മരണം, വിവാഹം, നികുതി.' },
  { id: 'identity', order: '02', en: 'Identity Documents', ml: 'തിരിച്ചറിയൽ രേഖകൾ', descEn: 'Aadhaar, PAN card, and Voter ID.', descMl: 'ആധാർ, പാൻ കാർഡ്, വോട്ടർ ഐഡി.' },
  { id: 'jobs', order: '03', en: 'Jobs & Exams', ml: 'തൊഴിലും പരീക്ഷകളും', descEn: 'PSC Thulasi, Employment Exchange, NCS.', descMl: 'PSC തുളസി, എംപ്ലോയ്മെന്റ് എക്സ്ചേഞ്ച്, NCS.' },
  { id: 'ration', order: '04', en: 'Ration & Food', ml: 'റേഷൻ & ഭക്ഷ്യസുരക്ഷ', descEn: 'Ration cards, updates, and live stock.', descMl: 'റേഷൻ കാർഡ്, മാറ്റങ്ങൾ, സ്റ്റോക്ക് വിവരങ്ങൾ.' },
  { id: 'land', order: '05', en: 'Land & Revenue', ml: 'ഭൂമി & റവന്യൂ', descEn: 'Land tax, mutation, Fair Value, EC.', descMl: 'ഭൂനികുതി, പോക്കുവരവ്, ന്യായവില, EC.' },
  { id: 'transport', order: '06', en: 'Transport & Passport', ml: 'ഗതാഗതം & പാസ്പോർട്ട്', descEn: 'License, RC, e-challan, KSRTC, passport.', descMl: 'ലൈസൻസ്, RC, ചലാൻ, KSRTC, പാസ്പോർട്ട്.' },
  { id: 'education', order: '07', en: 'Education & Docs', ml: 'വിദ്യാഭ്യാസം & രേഖകൾ', descEn: 'DigiLocker, scholarships, boards, universities.', descMl: 'ഡിജിലോക്കർ, സ്കോളർഷിപ്പ്, സർവകലാശാലകൾ.' },
  { id: 'utilities', order: '08', en: 'Utilities & Payments', ml: 'ബില്ലുകൾ & പേയ്‌മെന്റ്', descEn: 'KSEB, KWA, e-Treasury, KSFE.', descMl: 'KSEB, KWA, ഇ-ട്രഷറി, KSFE.' },
  { id: 'pension', order: '09', en: 'Pension, PF & Labour', ml: 'പെൻഷൻ, PF & തൊഴിൽ', descEn: 'Welfare pension, EPFO, ESIC, e-Shram.', descMl: 'ക്ഷേമ പെൻഷൻ, EPFO, ESIC, ഇ-ശ്രം.' },
  { id: 'health', order: '10', en: 'Health & Welfare', ml: 'ആരോഗ്യം & ക്ഷേമം', descEn: 'eHealth OP, ABHA, PM-JAY, eSanjeevani.', descMl: 'ഇ-ഹെൽത്ത് OP, ABHA, PM-JAY, ഇ-സഞ്ജീവനി.' },
  { id: 'business', order: '11', en: 'Business & Tax', ml: 'ബിസിനസ് & നികുതി', descEn: 'GST, Udyam, Income Tax, FSSAI, MCA.', descMl: 'GST, ഉദ്യം, ഇൻകം ടാക്സ്, FSSAI, MCA.' },
  { id: 'legal', order: '12', en: 'Complaints & Legal', ml: 'പരാതി & നിയമം', descEn: 'CMO, CPGRAMS, Consumer, RTI, Police, Courts.', descMl: 'CMO, CPGRAMS, ഉപഭോക്തൃ, RTI, പോലീസ്, കോടതി.' },
  { id: 'agriculture', order: '13', en: 'Agriculture & Travel', ml: 'കൃഷി & യാത്ര', descEn: 'PM-KISAN, Krishi, e-NAM, Post, IRCTC.', descMl: 'PM-KISAN, കൃഷി, e-NAM, പോസ്റ്റ്, IRCTC.' },
];

const PORTALS: Portal[] = [
  { id: 'edistrict', group: 'certificates', jurisdiction: 'kerala', en: 'eDistrict Kerala', ml: 'ഇ-ഡിസ്ട്രിക്റ്റ് കേരള', short: 'eDistrict', dept: 'KSITM', url: 'https://edistrict.kerala.gov.in', domain: 'edistrict.kerala.gov.in', descEn: 'Income, caste, nativity, and possession certificates.', descMl: 'വരുമാനം, ജാതി, നേറ്റിവിറ്റി സർട്ടിഫിക്കറ്റുകൾ.', docs: 'Aadhaar, Ration card, land tax receipt (if needed).', access: 'Citizen OTR login or authorized Akshaya center.', popular: true, keywords: ['income', 'caste', 'nativity', 'certificate'] },
  { id: 'ksmart', group: 'certificates', jurisdiction: 'kerala', en: 'K-SMART', ml: 'കെ-സ്മാർട്ട്', short: 'K-SMART', dept: 'LSGD Kerala', url: 'https://ksmart.lsgkerala.gov.in', domain: 'ksmart.lsgkerala.gov.in', descEn: 'Birth, death, marriage, property tax, building permits.', descMl: 'ജനനം, മരണം, വിവാഹം, കെട്ടിട നികുതി, പെർമിറ്റ്.', docs: 'Mobile OTP, supporting record, building number.', access: 'Mobile OTP login; video KYC for eligible marriages.', migratedNote: 'Replaces legacy Sevana Civil Registration', popular: true, keywords: ['sevana', 'birth', 'death', 'marriage', 'panchayat', 'property tax'] },
  { id: 'akshaya', group: 'certificates', jurisdiction: 'kerala', en: 'Akshaya Centers', ml: 'അക്ഷയ കേന്ദ്രങ്ങൾ', short: 'Akshaya', dept: 'KSITM', url: 'https://akshaya.kerala.gov.in', domain: 'akshaya.kerala.gov.in', descEn: 'Find nearby centers and official service fee charts.', descMl: 'അംഗീകൃത കേന്ദ്രങ്ങളും ഔദ്യോഗിക ഫീസ് നിരക്കും.', docs: 'Original ID proofs for in-person help.', access: 'Open locator; operator login is restricted.', keywords: ['csc', 'center', 'fee'] },
  { id: 'kerala-gov', group: 'certificates', jurisdiction: 'kerala', en: 'Kerala Govt Portal', ml: 'കേരള സർക്കാർ പോർട്ടൽ', short: 'kerala.gov.in', dept: 'I&PRD Kerala', url: 'https://kerala.gov.in', domain: 'kerala.gov.in', descEn: 'Official state departments, orders, and announcements.', descMl: 'വകുപ്പുകളുടെ പട്ടികയും സർക്കാർ ഉത്തരവുകളും.', docs: 'None needed.', access: 'Open public portal.', keywords: ['state', 'orders', 'holidays'] },

  { id: 'myaadhaar', group: 'identity', jurisdiction: 'india', en: 'myAadhaar (UIDAI)', ml: 'മൈ ആധാർ (UIDAI)', short: 'myAadhaar', dept: 'UIDAI', url: 'https://myaadhaar.uidai.gov.in', domain: 'myaadhaar.uidai.gov.in', descEn: 'Download e-Aadhaar, update address, PVC card, lock.', descMl: 'ഇ-ആധാർ ഡൗൺലോഡ്, മേൽവിലാസം മാറ്റം, PVC കാർഡ്.', docs: 'Address proof PDF for online updates.', access: 'Aadhaar-linked mobile OTP only on UIDAI.', popular: true, keywords: ['aadhar', 'adhar', 'uidai', 'pvc'] },
  { id: 'pan', group: 'identity', jurisdiction: 'india', en: 'Protean PAN (NSDL)', ml: 'പ്രോട്ടീൻ പാൻ കാർഡ്', short: 'PAN', dept: 'Protean eGov', url: 'https://www.protean-tinpan.com', domain: 'protean-tinpan.com', descEn: 'New PAN application, corrections, and reprint.', descMl: 'പുതിയ പാൻ കാർഡ്, തിരുത്തൽ, റീപ്രിന്റ്.', docs: 'Aadhaar, photo, signature, ID proof.', access: 'OTP / e-KYC on official portal only.', keywords: ['nsdl', 'tin', 'pancard'] },
  { id: 'voters', group: 'identity', jurisdiction: 'india', en: 'Voters Service Portal', ml: 'വോട്ടർ സർവീസ് പോർട്ടൽ', short: 'Voters ECI', dept: 'Election Commission', url: 'https://voters.eci.gov.in', domain: 'voters.eci.gov.in', descEn: 'Form 6/8 registration, corrections, and e-EPIC.', descMl: 'ഫോം 6/8 രജിസ്ട്രേഷൻ, തിരുത്തൽ, ഇ-EPIC.', docs: 'Age & address proof, mobile number.', access: 'Mobile OTP sign-in.', popular: true, keywords: ['voter', 'epic', 'election', 'nvsp'] },

  { id: 'thulasi', group: 'jobs', jurisdiction: 'kerala', en: 'Kerala PSC Thulasi', ml: 'പിഎസ്‌സി തുളസി', short: 'PSC Thulasi', dept: 'Kerala PSC', url: 'https://thulasi.psc.kerala.gov.in/thulasi/', domain: 'thulasi.psc.kerala.gov.in', descEn: 'OTR login to apply for jobs and get hall tickets.', descMl: 'ഒറ്റത്തവണ രജിസ്ട്രേഷനും ഹാൾടിക്കറ്റും.', docs: 'PSC-format photo (with name & date), SSLC.', access: 'Personal User ID & password.', popular: true, keywords: ['psc', 'otr', 'hall ticket', 'jobs'] },
  { id: 'kpsc', group: 'jobs', jurisdiction: 'kerala', en: 'Kerala PSC Notices', ml: 'കേരള പിഎസ്‌സി', short: 'Kerala PSC', dept: 'Kerala PSC', url: 'https://www.keralapsc.gov.in', domain: 'keralapsc.gov.in', descEn: 'Job notifications, exam calendars, and rank lists.', descMl: 'വിജ്ഞാപനങ്ങൾ, കലണ്ടർ, റാങ്ക് ലിസ്റ്റുകൾ.', docs: 'None needed.', access: 'Open notice portal.', keywords: ['rank list', 'syllabus', 'notification'] },
  { id: 'employment', group: 'jobs', jurisdiction: 'kerala', en: 'Employment Exchange', ml: 'എംപ്ലോയ്മെന്റ് എക്സ്ചേഞ്ച്', short: 'eEmployment', dept: 'NES Kerala', url: 'https://eemployment.kerala.gov.in', domain: 'eemployment.kerala.gov.in', descEn: 'Register qualifications and renew employment cards.', descMl: 'രജിസ്ട്രേഷൻ, കാർഡ് പുതുക്കൽ, സീനിയോറിറ്റി.', docs: 'SSLC, qualification certificates, Aadhaar.', access: 'Candidate login required.', keywords: ['renewal', 'seniority', 'exchange'] },
  { id: 'ncs', group: 'jobs', jurisdiction: 'india', en: 'National Career Service', ml: 'നാഷണൽ കരിയർ സർവീസ്', short: 'NCS', dept: 'Ministry of Labour', url: 'https://www.ncs.gov.in', domain: 'ncs.gov.in', descEn: 'All-India job search, counselling, and job fairs.', descMl: 'ദേശീയ തൊഴിലവസരങ്ങളും ജോബ് ഫെയർ വിവരങ്ങളും.', docs: 'Resume and education details.', access: 'Free job-seeker account.', keywords: ['career', 'job fair'] },

  { id: 'civil-supplies', group: 'ration', jurisdiction: 'kerala', en: 'Civil Supplies Kerala', ml: 'സിവിൽ സപ്ലൈസ് കേരള', short: 'Ration Portal', dept: 'Food & Civil Supplies', url: 'https://civilsupplieskerala.gov.in', domain: 'civilsupplieskerala.gov.in', descEn: 'Ration card applications, member updates, priority change.', descMl: 'റേഷൻ കാർഡ് അപേക്ഷയും അംഗങ്ങളുടെ മാറ്റവും.', docs: 'Existing card, Aadhaar, income proof.', access: 'Mobile OTP login or Akshaya center.', popular: true, keywords: ['ration', 'pds', 'bpl', 'apl'] },
  { id: 'epos', group: 'ration', jurisdiction: 'kerala', en: 'ePOS Kerala (AePDS)', ml: 'ഇ-പോസ് (റേഷൻ സ്റ്റോക്ക്)', short: 'ePOS', dept: 'Food & Civil Supplies', url: 'https://epos.kerala.gov.in', domain: 'epos.kerala.gov.in', descEn: 'Check live ration shop stock and entitlements.', descMl: 'റേഷൻ കടയിലെ തത്സമയ സ്റ്റോക്ക് പരിശോധന.', docs: '10-digit ration card number.', access: 'Open transparency lookup.', keywords: ['aepds', 'nfsa', 'stock'] },

  { id: 'relis', group: 'land', jurisdiction: 'kerala', en: 'Revenue / ReLIS', ml: 'റവന്യൂ / റിലിസ് (ഭൂനികുതി)', short: 'ReLIS', dept: 'Revenue Dept.', url: 'https://revenue.kerala.gov.in', domain: 'revenue.kerala.gov.in', descEn: 'Pay land tax (Karam) and track Pokkuvaravu mutation.', descMl: 'ഭൂനികുതി അടയ്ക്കലും പോക്കുവരവ് ട്രാക്കിംഗും.', docs: 'Prior tax receipt, survey & Thandapper no.', access: 'Mobile registration for online receipts.', popular: true, keywords: ['karam', 'land tax', 'pokkuvaravu', 'mutation', 'thandapper'] },
  { id: 'entebhoomi', group: 'land', jurisdiction: 'kerala', en: 'Ente Bhoomi', ml: 'എന്റെ ഭൂമി', short: 'Ente Bhoomi', dept: 'Survey & Land Records', url: 'https://entebhoomi.kerala.gov.in', domain: 'entebhoomi.kerala.gov.in', descEn: 'Digital survey maps for resurveyed Kerala villages.', descMl: 'റീസർവേ പൂർത്തിയായ വില്ലേജുകളുടെ ഡിജിറ്റൽ രേഖ.', docs: 'Survey / LPM number, mobile OTP.', access: 'Citizen OTP login.', keywords: ['resurvey', 'lpm', 'map', 'sketch'] },
  { id: 'igr', group: 'land', jurisdiction: 'kerala', en: 'IGR Kerala', ml: 'രജിസ്ട്രേഷൻ വകുപ്പ് (IGR)', short: 'IGR', dept: 'Registration Dept.', url: 'https://registration.kerala.gov.in', domain: 'registration.kerala.gov.in', descEn: 'Fair Value of land, stamp duty, SRO directory.', descMl: 'ഭൂമിയുടെ ന്യായവില, സ്റ്റാമ്പ് ഡ്യൂട്ടി, SRO.', docs: 'Village & survey number.', access: 'Open lookup portal.', keywords: ['fair value', 'stamp duty', 'sro'] },
  { id: 'pearl', group: 'land', jurisdiction: 'kerala', en: 'PEARL Property Portal', ml: 'പേൾ (കുടിക്കട / EC)', short: 'PEARL', dept: 'Registration Dept.', url: 'https://pearl.registration.kerala.gov.in', domain: 'pearl.registration.kerala.gov.in', descEn: 'Encumbrance Certificate (EC), deed copies, tokens.', descMl: 'കുടിക്കട സർട്ടിഫിക്കറ്റ് (EC), ആധാര പകർപ്പ്.', docs: 'Survey no., deed no. & year, date range.', access: 'Free citizen account.', popular: true, keywords: ['ec', 'encumbrance', 'deed'] },

  { id: 'parivahan', group: 'transport', jurisdiction: 'india', en: 'Parivahan Sewa', ml: 'പരിവാഹൻ സേവ', short: 'Parivahan', dept: 'MoRTH', url: 'https://parivahan.gov.in', domain: 'parivahan.gov.in', descEn: 'Driving licenses (Sarathi) and RC services (Vahan).', descMl: 'ഡ്രൈവിംഗ് ലൈസൻസും (സാരഥി) RC സേവനങ്ങളും.', docs: 'Aadhaar e-KYC, photo, signature, insurance.', access: 'Select State: Kerala inside Sarathi/Vahan.', popular: true, keywords: ['dl', 'license', 'licence', 'driving', 'sarathi', 'vahan', 'rto'] },
  { id: 'mvd', group: 'transport', jurisdiction: 'kerala', en: 'MVD Kerala', ml: 'MVD കേരള', short: 'MVD', dept: 'Motor Vehicles Dept.', url: 'https://services.mvd.kerala.gov.in', domain: 'services.mvd.kerala.gov.in', descEn: 'Traffic e-challans, green tax, fancy numbers.', descMl: 'ഇ-ചലാൻ, ഗ്രീൻ ടാക്സ്, ഫാൻസി നമ്പർ.', docs: 'Vehicle reg no. & last 5 chassis digits.', access: 'Direct vehicle lookup.', keywords: ['challan', 'fine', 'ai camera', 'fancy'] },
  { id: 'ksrtc', group: 'transport', jurisdiction: 'kerala', en: 'KSRTC Booking', ml: 'KSRTC ബസ് ബുക്കിംഗ്', short: 'KSRTC', dept: 'KSRTC', url: 'https://www.keralartc.com', domain: 'keralartc.com', descEn: 'Reserve KSRTC and SWIFT intercity bus tickets.', descMl: 'KSRTC, SWIFT ബസ് ടിക്കറ്റ് റിസർവേഷൻ.', docs: 'Photo ID during boarding.', access: 'Guest or member booking.', keywords: ['bus', 'swift', 'ticket'] },
  { id: 'passport', group: 'transport', jurisdiction: 'india', en: 'Passport Seva', ml: 'പാസ്പോർട്ട് സേവ', short: 'Passport', dept: 'MEA India', url: 'https://www.passportindia.gov.in', domain: 'passportindia.gov.in', descEn: 'Fresh/re-issue passports, Tatkaal, PCC, tracking.', descMl: 'പാസ്പോർട്ട് അപേക്ഷ, പുതുക്കൽ, തത്കാൽ, PCC.', docs: 'DOB proof, address proof, Aadhaar/PAN.', access: 'Official Passport Seva account.', popular: true, keywords: ['psk', 'tatkaal', 'pcc'] },

  { id: 'digilocker', group: 'education', jurisdiction: 'india', en: 'DigiLocker', ml: 'ഡിജിലോക്കർ', short: 'DigiLocker', dept: 'MeitY', url: 'https://www.digilocker.gov.in', domain: 'digilocker.gov.in', descEn: 'Verified digital SSLC, DL, RC, and Aadhaar wallet.', descMl: 'ഡിജിറ്റൽ SSLC, ലൈസൻസ്, RC, ആധാർ.', docs: 'Aadhaar-linked mobile.', access: 'Aadhaar OTP + PIN.', popular: true, keywords: ['sslc', 'certificate', 'digital rc'] },
  { id: 'egrantz', group: 'education', jurisdiction: 'kerala', en: 'e-Grantz Kerala', ml: 'ഇ-ഗ്രാന്റ്സ്', short: 'e-Grantz', dept: 'SC/ST/BC Dept.', url: 'https://egrantz.kerala.gov.in', domain: 'egrantz.kerala.gov.in', descEn: 'State student scholarships via Aadhaar DBT.', descMl: 'കേരള വിദ്യാർത്ഥി സ്കോളർഷിപ്പ് പോർട്ടൽ.', docs: 'Income & Caste certs, bank passbook.', access: 'Student OTR login.', keywords: ['scholarship', 'grant', 'student'] },
  { id: 'nsp', group: 'education', jurisdiction: 'india', en: 'National Scholarships', ml: 'നാഷണൽ സ്കോളർഷിപ്പ്', short: 'NSP', dept: 'MeitY / GoI', url: 'https://scholarships.gov.in', domain: 'scholarships.gov.in', descEn: 'Central government, AICTE, and minority scholarships.', descMl: 'കേന്ദ്ര സർക്കാർ സ്കോളർഷിപ്പുകൾ.', docs: 'Bonafide, marksheet, income cert, Aadhaar.', access: 'OTR with Aadhaar e-KYC.', keywords: ['nsp', 'scholarship', 'merit'] },
  { id: 'pareeksha', group: 'education', jurisdiction: 'kerala', en: 'Pareeksha Bhavan', ml: 'പരീക്ഷാഭവൻ', short: 'Pareeksha', dept: 'General Education', url: 'https://pareekshabhavan.kerala.gov.in', domain: 'pareekshabhavan.kerala.gov.in', descEn: 'SSLC and KTET notices, duplicate certificate info.', descMl: 'SSLC, KTET അറിയിപ്പുകൾ & സർട്ടിഫിക്കറ്റ്.', docs: 'Register number & year.', access: 'Open notice portal.', keywords: ['sslc', 'ktet', 'result'] },
  { id: 'ktu', group: 'education', jurisdiction: 'kerala', en: 'KTU / Universities', ml: 'KTU & സർവകലാശാലകൾ', short: 'KTU', dept: 'Higher Education', url: 'https://ktu.edu.in', domain: 'ktu.edu.in', descEn: 'KTU engineering timetables, syllabi, and e-Gov.', descMl: 'KTU ടൈംടേബിൾ, സിലബസ്, സ്റ്റുഡന്റ് ലോഗിൻ.', docs: 'Student register number.', access: 'Portal links to app.ktu.edu.in.', keywords: ['btech', 'university', 'exam'] },

  { id: 'kseb', group: 'utilities', jurisdiction: 'kerala', en: 'KSEB Quick Pay', ml: 'KSEB വൈദ്യുതി ബിൽ', short: 'KSEB', dept: 'KSEBL', url: 'https://wss.kseb.in', domain: 'wss.kseb.in', descEn: 'Pay power bills, new connections, report outages.', descMl: 'വൈദ്യുതി ബിൽ അടയ്ക്കൽ & പുതിയ കണക്ഷൻ.', docs: '13-digit Consumer Number.', access: 'Quick Pay works without login.', popular: true, keywords: ['electricity', 'current bill', 'power'] },
  { id: 'kwa', group: 'utilities', jurisdiction: 'kerala', en: 'Kerala Water Authority', ml: 'KWA കുടിവെള്ളം', short: 'KWA', dept: 'KWA', url: 'https://kwa.kerala.gov.in', domain: 'kwa.kerala.gov.in', descEn: 'Pay water bills, new connections, leak complaints.', descMl: 'കുടിവെള്ള ബില്ലും പുതിയ കണക്ഷനും.', docs: 'Consumer ID.', access: 'Quick Pay available online.', keywords: ['water', 'bill', 'pipe'] },
  { id: 'etreasury', group: 'utilities', jurisdiction: 'kerala', en: 'eTreasury Kerala', ml: 'ഇ-ട്രഷറി ചലാൻ', short: 'eTreasury', dept: 'Finance Dept.', url: 'https://etreasury.kerala.gov.in', domain: 'etreasury.kerala.gov.in', descEn: 'State department e-challan payments & GRN check.', descMl: 'സർക്കാർ ഫീസ് ചലാനും GRN പരിശോധനയും.', docs: 'Head of Account code.', access: 'Direct remittance; save GRN receipt.', keywords: ['treasury', 'challan', 'grn'] },
  { id: 'ksfe', group: 'utilities', jurisdiction: 'kerala', en: 'KSFE Online', ml: 'KSFE ഓൺലൈൻ', short: 'KSFE', dept: 'KSFE', url: 'https://www.ksfeonline.com', domain: 'ksfeonline.com', descEn: 'Pay chitty/loan installments and join e-auctions.', descMl: 'ചിട്ടി/ലോൺ പേയ്‌മെന്റും ഇ-ലേലവും.', docs: 'User ID, branch & chittal no.', access: 'Subscriber login required.', keywords: ['chitty', 'kuri', 'loan'] },

  { id: 'welfare-pension', group: 'pension', jurisdiction: 'kerala', en: 'Kerala Welfare Pension', ml: 'കേരള ക്ഷേമ പെൻഷൻ', short: 'Pension', dept: 'LSGD / Finance', url: 'https://welfarepension.lsgkerala.gov.in', domain: 'welfarepension.lsgkerala.gov.in', descEn: 'Pension payout and annual mustering status.', descMl: 'ക്ഷേമ പെൻഷൻ വിതരണവും മസ്റ്ററിംഗ് നിലയും.', docs: 'Aadhaar or Pension ID.', access: 'Biometric mustering via authorized centers.', popular: true, keywords: ['sevana pension', 'mustering', 'old age'] },
  { id: 'epfo', group: 'pension', jurisdiction: 'india', en: 'EPFO (PF & UAN)', ml: 'EPFO പ്രൊവിഡന്റ് ഫണ്ട്', short: 'EPFO', dept: 'EPFO India', url: 'https://www.epfindia.gov.in', domain: 'epfindia.gov.in', descEn: 'PF passbook, UAN activation, claims, e-nomination.', descMl: 'PF പാസ്ബുക്ക്, UAN, പിൻവലിക്കൽ.', docs: 'UAN, Aadhaar-linked mobile, bank KYC.', access: 'UAN password + OTP.', keywords: ['pf', 'epf', 'uan', 'provident'] },
  { id: 'esic', group: 'pension', jurisdiction: 'india', en: 'ESIC Insurance', ml: 'ESIC ഇൻഷുറൻസ്', short: 'ESIC', dept: 'ESIC India', url: 'https://www.esic.gov.in', domain: 'esic.gov.in', descEn: 'Insured worker benefits, e-Pehchan, claim status.', descMl: 'തൊഴിലാളി ഇൻഷുറൻസ് & ഇ-പഹചാൻ.', docs: 'IP Number & mobile.', access: 'Member / employer login.', keywords: ['esi', 'labour', 'medical'] },
  { id: 'eshram', group: 'pension', jurisdiction: 'india', en: 'e-Shram Portal', ml: 'ഇ-ശ്രം കാർഡ്', short: 'e-Shram', dept: 'Ministry of Labour', url: 'https://eshram.gov.in', domain: 'eshram.gov.in', descEn: 'Free registration card for unorganized workers.', descMl: 'അസംഘടിത തൊഴിലാളി UAN കാർഡ്.', docs: 'Aadhaar mobile & bank IFSC.', access: 'Aadhaar OTP self-registration.', keywords: ['worker', 'labour card'] },

  { id: 'ehealth', group: 'health', jurisdiction: 'kerala', en: 'eHealth Kerala', ml: 'ഇ-ഹെൽത്ത് കേരള', short: 'eHealth', dept: 'Health Services', url: 'https://ehealth.kerala.gov.in', domain: 'ehealth.kerala.gov.in', descEn: 'Book government hospital OP tokens & UHID.', descMl: 'സർക്കാർ ആശുപത്രി OP ബുക്കിംഗും UHID-യും.', docs: 'Aadhaar & mobile OTP.', access: 'Citizen OTP login.', popular: true, keywords: ['hospital', 'op', 'doctor', 'uhid'] },
  { id: 'abha', group: 'health', jurisdiction: 'india', en: 'ABHA Health ID', ml: 'ആഭ (ABHA) ഹെൽത്ത് ഐഡി', short: 'ABHA', dept: 'NHA', url: 'https://abha.abdm.gov.in', domain: 'abha.abdm.gov.in', descEn: 'Create digital Ayushman Bharat Health Account.', descMl: 'ഡിജിറ്റൽ ആരോഗ്യ രേഖാ അക്കൗണ്ട്.', docs: 'Aadhaar or DL & mobile OTP.', access: 'OTP login on abha.abdm.gov.in.', keywords: ['abdm', 'health id', 'ayushman'] },
  { id: 'pmjay', group: 'health', jurisdiction: 'india', en: 'PM-JAY / KASP Card', ml: 'PM-JAY / കാരുണ്യ കാർഡ്', short: 'PM-JAY', dept: 'NHA', url: 'https://beneficiary.nha.gov.in', domain: 'beneficiary.nha.gov.in', descEn: 'Check eligibility, e-KYC, download health card.', descMl: 'അർഹത പരിശോധന, ഇ-KYC, കാർഡ് ഡൗൺലോഡ്.', docs: 'Ration card & Aadhaar.', access: 'Beneficiary OTP or authorized center.', keywords: ['karunya', 'kasp', 'ayushman', 'insurance'] },
  { id: 'esanjeevani', group: 'health', jurisdiction: 'india', en: 'eSanjeevani', ml: 'ഇ-സഞ്ജീവനി', short: 'eSanjeevani', dept: 'MoHFW', url: 'https://esanjeevani.mohfw.gov.in', domain: 'esanjeevani.mohfw.gov.in', descEn: 'Free online doctor tele-consultation.', descMl: 'സൗജന്യ ഓൺലൈൻ ഡോക്ടർ കൺസൾട്ടേഷൻ.', docs: 'Mobile number.', access: 'Patient OTP login.', keywords: ['telemedicine', 'doctor'] },

  { id: 'gst', group: 'business', jurisdiction: 'india', en: 'GST Portal', ml: 'ജിഎസ്ടി പോർട്ടൽ', short: 'GST', dept: 'GSTN', url: 'https://www.gst.gov.in', domain: 'gst.gov.in', descEn: 'Registration, return filings, GSTIN lookup.', descMl: 'GST രജിസ്ട്രേഷനും റിട്ടേൺ ഫയലിംഗും.', docs: 'PAN, address proof, bank details.', access: 'Taxpayer login; search is open.', keywords: ['gstin', 'tax', 'return'] },
  { id: 'udyam', group: 'business', jurisdiction: 'india', en: 'Udyam MSME', ml: 'ഉദ്യം MSME', short: 'Udyam', dept: 'Ministry of MSME', url: 'https://udyamregistration.gov.in', domain: 'udyamregistration.gov.in', descEn: 'Free official micro & small business registration.', descMl: 'സൗജന്യ MSME രജിസ്ട്രേഷൻ.', docs: 'Aadhaar, PAN, bank info.', access: 'Completely free — beware paid fakes.', popular: true, keywords: ['msme', 'business', 'udyog'] },
  { id: 'incometax', group: 'business', jurisdiction: 'india', en: 'Income Tax e-Filing', ml: 'ഇൻകം ടാക്സ്', short: 'Income Tax', dept: 'ITD India', url: 'https://www.incometax.gov.in', domain: 'incometax.gov.in', descEn: 'File ITR, link PAN–Aadhaar, instant free e-PAN.', descMl: 'ITR, PAN–ആധാർ ലിങ്ക്, സൗജന്യ ഇ-PAN.', docs: 'PAN, Aadhaar, Form 16/AIS.', access: 'Secure password + OTP login.', popular: true, keywords: ['itr', 'refund', 'epan', 'tax'] },
  { id: 'foscos', group: 'business', jurisdiction: 'india', en: 'FSSAI FoSCoS', ml: 'FSSAI ഫുഡ് ലൈസൻസ്', short: 'FoSCoS', dept: 'FSSAI', url: 'https://foscos.fssai.gov.in', domain: 'foscos.fssai.gov.in', descEn: 'Food business licenses, renewals, verification.', descMl: 'ഭക്ഷ്യസംരംഭ ലൈസൻസും പുതുക്കലും.', docs: 'ID, premises proof, food category.', access: 'Applicant account login.', keywords: ['food license', 'bakery', 'hotel'] },

  { id: 'cmo', group: 'legal', jurisdiction: 'kerala', en: 'CMO & CMDRF Kerala', ml: 'CMO പരാതി & CMDRF', short: 'CMO', dept: 'CM Office', url: 'https://cmo.kerala.gov.in', domain: 'cmo.kerala.gov.in', descEn: 'Submit public grievances and CMDRF donations.', descMl: 'മുഖ്യമന്ത്രിക്ക് പരാതിയും CMDRF സംഭാവനയും.', docs: 'Mobile OTP, optional petition PDF.', access: 'Save your docket number.', popular: true, keywords: ['complaint', 'grievance', 'cmdrf'] },
  { id: 'cpgrams', group: 'legal', jurisdiction: 'india', en: 'CPGRAMS', ml: 'CPGRAMS പരാതി', short: 'CPGRAMS', dept: 'DARPG', url: 'https://pgportal.gov.in', domain: 'pgportal.gov.in', descEn: 'Central ministry, bank, rail, and postal complaints.', descMl: 'കേന്ദ്ര വകുപ്പുകൾക്കുള്ള പരാതി പോർട്ടൽ.', docs: 'Reference no. & summary PDF.', access: 'Mobile/email OTP account.', keywords: ['pgportal', 'grievance'] },
  { id: 'consumer', group: 'legal', jurisdiction: 'india', en: 'Consumer Helpline', ml: 'ഉപഭോക്തൃ ഹെൽപ്പ്‌ലൈൻ', short: 'NCH', dept: 'Consumer Affairs', url: 'https://consumerhelpline.gov.in', domain: 'consumerhelpline.gov.in', descEn: 'Report product, billing, or e-commerce disputes.', descMl: 'ഓൺലൈൻ റീഫണ്ട്, ബില്ലിംഗ് പരാതികൾ.', docs: 'Bill/invoice & payment proof.', access: 'Free citizen login or call 1915.', keywords: ['refund', 'scam', '1915'] },
  { id: 'rti', group: 'legal', jurisdiction: 'india', en: 'RTI Online (Central)', ml: 'വിവരാവകാശം (RTI)', short: 'RTI', dept: 'DoPT', url: 'https://rtionline.gov.in', domain: 'rtionline.gov.in', descEn: 'File Right to Information requests with GoI.', descMl: 'കേന്ദ്ര വിവരാവകാശ അപേക്ഷകൾ.', docs: 'Specific questions; BPL proof if exempt.', access: '₹10 statutory fee (exempt for BPL).', keywords: ['information', 'appeal'] },
  { id: 'thuna', group: 'legal', jurisdiction: 'kerala', en: 'THUNA Kerala Police', ml: 'തുണ പോലീസ്', short: 'THUNA', dept: 'Kerala Police', url: 'https://thuna.keralapolice.gov.in', domain: 'thuna.keralapolice.gov.in', descEn: 'Online petitions, FIR copies, event permissions.', descMl: 'പരാതി, FIR പകർപ്പ്, പരിപാടി അനുമതി.', docs: 'Mobile OTP & ID proof.', access: 'Call 112 for emergencies.', keywords: ['police', 'fir', 'mike'] },
  { id: 'ecourts', group: 'legal', jurisdiction: 'kerala', en: 'eCourts Kerala', ml: 'ഇ-കോർട്ട്സ് കേരള', short: 'eCourts', dept: 'Judiciary', url: 'https://ecourts.gov.in/kerala', domain: 'ecourts.gov.in/kerala', descEn: 'Track district and magistrate cases by CNR.', descMl: 'കോടതി കേസ് നില CNR വഴി അറിയാം.', docs: '16-digit CNR number.', access: 'Open lookup.', keywords: ['court', 'cnr', 'hearing'] },

  { id: 'pmkisan', group: 'agriculture', jurisdiction: 'india', en: 'PM-KISAN', ml: 'പിഎം-കിസാൻ', short: 'PM-KISAN', dept: 'Agriculture Ministry', url: 'https://pmkisan.gov.in', domain: 'pmkisan.gov.in', descEn: 'Installment status, e-KYC, land seeding check.', descMl: 'കർഷക സഹായവും ഇ-KYC പരിശോധനയും.', docs: 'Aadhaar mobile & land record.', access: 'Aadhaar OTP or biometric e-KYC.', popular: true, keywords: ['farmer', 'ekyc', 'kisan'] },
  { id: 'krishi', group: 'agriculture', jurisdiction: 'kerala', en: 'Krishi Kerala', ml: 'കൃഷി കേരളം', short: 'Krishi', dept: 'Agriculture Dept.', url: 'https://krishi.info', domain: 'krishi.info', descEn: 'Kerala farm schemes, market rates, advisories.', descMl: 'കൃഷി പദ്ധതികളും വിപണി വിലയും.', docs: 'Land tax & bank passbook for schemes.', access: 'Open advisory portal.', keywords: ['farm', 'subsidy', 'krishibhavan'] },
  { id: 'indiapost', group: 'agriculture', jurisdiction: 'india', en: 'India Post', ml: 'ഇന്ത്യ പോസ്റ്റ്', short: 'India Post', dept: 'Dept. of Posts', url: 'https://www.indiapost.gov.in', domain: 'indiapost.gov.in', descEn: 'Track Speed Post, passports, PAN, and PIN codes.', descMl: 'സ്പീഡ് പോസ്റ്റ്, പാസ്പോർട്ട്, പാൻ ട്രാക്കിംഗ്.', docs: '13-character tracking ID.', access: 'Open tracking.', keywords: ['post', 'tracking', 'pincode'] },
  { id: 'irctc', group: 'agriculture', jurisdiction: 'india', en: 'IRCTC Rail', ml: 'IRCTC ട്രെയിൻ', short: 'IRCTC', dept: 'Indian Railways', url: 'https://www.irctc.co.in', domain: 'irctc.co.in', descEn: 'Train tickets, Tatkal booking, PNR & refunds.', descMl: 'ട്രെയിൻ ടിക്കറ്റും തത്കാൽ ബുക്കിംഗും.', docs: 'Valid ID during travel.', access: 'Personal IRCTC account.', popular: true, keywords: ['train', 'rail', 'pnr', 'tatkal'] },
];

const HELPLINES: Helpline[] = [
  { id: '112', number: '112', en: 'Emergency (Police / Fire / Rescue)', ml: 'അടിയന്തര സഹായം', hours: '24×7' },
  { id: '108', number: '108', en: 'Kaniv Ambulance', ml: 'കനിവ് 108 ആംബുലൻസ്', hours: '24×7' },
  { id: '101', number: '101', en: 'Fire & Rescue', ml: 'ഫയർ & റെസ്ക്യൂ', hours: '24×7' },
  { id: '1912', number: '1912', en: 'KSEB Electricity', ml: 'KSEB വൈദ്യുതി', hours: '24×7' },
  { id: '1916', number: '1916', en: 'KWA Water Supply', ml: 'KWA കുടിവെള്ളം', hours: '24×7' },
  { id: '1930', number: '1930', en: 'Cyber Fraud', ml: 'സൈബർ തട്ടിപ്പ്', hours: '24×7' },
  { id: '181', number: '181', en: 'Women Helpline', ml: 'വനിതാ ഹെൽപ്പ്‌ലൈൻ', hours: '24×7' },
  { id: '1098', number: '1098', en: 'Childline Kerala', ml: 'ചൈൽഡ്‌ലൈൻ', hours: '24×7' },
  { id: '155300', number: '155300', en: 'CMO Call Centre', ml: 'CMO സഹായ കേന്ദ്രം', hours: 'Work hrs' },
];

const CORRECTIONS_FIXED = [
  'Fixed missing Malayalam font boxes (□) using Noto Sans Malayalam.',
  'Unified 18 / 8 / 13 category mismatches into 13 ordered groups.',
  'Flagged legacy Sevana Civil Registration as migrated to K-SMART.',
  'Used independent name “Kerala One” (avoids implying official status).',
  'Completed truncated blueprint URLs with verified HTTPS domains.',
  'Removed clipped diagrams and orphan table page; made scannable.',
];

const CITIZEN_STEPS = [
  'Pick Malayalam or English',
  'Search or filter category',
  'Check documents & domain',
  'Open official HTTPS site',
];

const OPERATOR_STEPS = [
  'Open 13-group checklist',
  'Verify required documents',
  'Citizen completes OTP login',
  'Tick group done / print',
];

const AADHAAR_RE = /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/;
const PAN_RE = /\b[A-Z]{5}\d{4}[A-Z]\b/i;

function isSafeHttps(url: string): boolean {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

function readStore<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function downloadCsv(filename: string, rows: string[][]) {
  const csv = rows
    .map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const href = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = href;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(href);
}

type ActiveView =
  | { kind: 'home' }
  | { kind: 'group'; id: GroupId }
  | { kind: 'all' }
  | { kind: 'popular' }
  | { kind: 'saved' }
  | { kind: 'checklist' }
  | { kind: 'helplines' }
  | { kind: 'blueprint' };

const GROUP_ICONS: Record<GroupId, React.ComponentType<{ className?: string }>> = {
  certificates: FileText,
  identity: IdCard,
  jobs: Briefcase,
  ration: ShoppingBasket,
  land: MapPin,
  transport: Car,
  education: GraduationCap,
  utilities: Zap,
  pension: Landmark,
  health: HeartPulse,
  business: Building2,
  legal: Scale,
  agriculture: Sprout,
};

export function App() {
  const [lang, setLang] = useState<Lang>(() => readStore('k1_lang', 'en'));
  const [activeView, setActiveView] = useState<ActiveView>({ kind: 'home' });
  const [query, setQuery] = useState('');
  const [jurisdiction, setJurisdiction] = useState<'all' | Jurisdiction>('all');
  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStore('k1_saved', ['edistrict', 'ksmart', 'myaadhaar', 'relis', 'kseb', 'ehealth'])
  );
  const [doneGroups, setDoneGroups] = useState<Record<string, boolean>>(() =>
    readStore('k1_done', {})
  );
  const [reports, setReports] = useState<ReportItem[]>(() => readStore('k1_reports', []));
  const [detailPortal, setDetailPortal] = useState<Portal | null>(null);
  const [redirectPortal, setRedirectPortal] = useState<Portal | null>(null);
  const [skipWarn, setSkipWarn] = useState(false);
  const [skipChecked, setSkipChecked] = useState(false);
  const [reportTarget, setReportTarget] = useState<Portal | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportType, setReportType] = useState<ReportItem['type']>('broken');
  const [reportNote, setReportNote] = useState('');
  const [reportErr, setReportErr] = useState('');
  const [trustOpen, setTrustOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const searchRef = useRef<HTMLInputElement | null>(null);
  const ml = lang === 'ml';

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('k1_lang', JSON.stringify(lang)); } catch { /* noop */ }
  }, [lang]);

  useEffect(() => {
    try { localStorage.setItem('k1_saved', JSON.stringify(savedIds)); } catch { /* noop */ }
  }, [savedIds]);

  useEffect(() => {
    try { localStorage.setItem('k1_done', JSON.stringify(doneGroups)); } catch { /* noop */ }
  }, [doneGroups]);

  useEffect(() => {
    try { localStorage.setItem('k1_reports', JSON.stringify(reports)); } catch { /* noop */ }
  }, [reports]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetailPortal(null);
        setRedirectPortal(null);
        setReportOpen(false);
        setTrustOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigateTo = (next: ActiveView) => {
    setActiveView(next);
    setJurisdiction('all');
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    setActiveView({ kind: 'home' });
    setQuery('');
    setJurisdiction('all');
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PORTALS.filter((p) => {
      if (jurisdiction !== 'all' && p.jurisdiction !== jurisdiction) return false;
      return [p.en, p.ml, p.short, p.dept, p.domain, p.descEn, p.descMl, ...p.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, jurisdiction]);

  const activePortals = useMemo(() => {
    const savedSet = new Set(savedIds);
    const q = query.trim().toLowerCase();
    return PORTALS.filter((p) => {
      if (activeView.kind === 'group' && p.group !== activeView.id) return false;
      if (activeView.kind === 'popular' && !p.popular) return false;
      if (activeView.kind === 'saved' && !savedSet.has(p.id)) return false;
      if (jurisdiction !== 'all' && p.jurisdiction !== jurisdiction) return false;
      if (!q) return true;
      return [p.en, p.ml, p.short, p.dept, p.domain, p.descEn, p.descMl, ...p.keywords]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [activeView, jurisdiction, query, savedIds]);

  const activeGroupObj =
    activeView.kind === 'group' ? GROUPS.find((g) => g.id === activeView.id) ?? null : null;

  const doneCount = GROUPS.filter((g) => doneGroups[g.id]).length;
  const donePct = Math.round((doneCount / GROUPS.length) * 100);

  const toggleSave = (id: string) =>
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1400);
    } catch {
      setCopiedKey(null);
    }
  };

  const openPortal = (portal: Portal) => {
    if (!isSafeHttps(portal.url)) return;
    if (skipWarn) {
      const a = document.createElement('a');
      a.href = portal.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    setSkipChecked(false);
    setRedirectPortal(portal);
  };

  const submitReport = (e: React.FormEvent) => {
    e.preventDefault();
    const text = reportNote.trim();
    if (!text) return setReportErr(ml ? 'ഒരു ചെറിയ കുറിപ്പ് നൽകുക.' : 'Enter a short note.');
    if (AADHAAR_RE.test(text) || PAN_RE.test(text)) {
      return setReportErr(
        ml ? 'ആധാർ / പാൻ നമ്പറുകൾ നൽകരുത്.' : 'Do not include Aadhaar or PAN numbers.'
      );
    }
    setReports((prev) => [
      {
        id: String(Date.now()),
        portal: reportTarget?.en ?? 'General',
        type: reportType,
        note: text,
        date: new Date().toISOString().slice(0, 10),
      },
      ...prev,
    ]);
    setReportNote('');
    setReportErr('');
  };

  const focusSearch = () => {
    if (activeView.kind !== 'home' && activeView.kind !== 'all' && activeView.kind !== 'group' && activeView.kind !== 'popular' && activeView.kind !== 'saved') {
      setActiveView({ kind: 'home' });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => searchRef.current?.focus(), 200);
  };

  const renderPortalCard = (p: Portal) => {
    const isSaved = savedIds.includes(p.id);
    return (
      <article
        key={p.id}
        className="glass-card glass-card-hover rounded-xl p-5 flex flex-col justify-between transition-all duration-150"
      >
        <div>
          <div className="flex items-start justify-between gap-2">
            <p className="text-xs text-[#57534E] truncate">
              {p.jurisdiction === 'kerala' ? (ml ? 'കേരളം' : 'Kerala') : (ml ? 'ഇന്ത്യ' : 'India')}
              {' · '}
              {p.dept}
            </p>
            <button
              type="button"
              onClick={() => toggleSave(p.id)}
              aria-label={isSaved ? 'Remove bookmark' : 'Save bookmark'}
              className={`p-0.5 cursor-pointer shrink-0 ${isSaved ? 'text-[#14532D]' : 'text-stone-400 hover:text-[#1C1917]'}`}
            >
              <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setDetailPortal(p)}
            className="text-left mt-2 w-full cursor-pointer"
          >
            <h3 className="text-base font-semibold text-[#1C1917] hover:text-[#14532D] transition-colors font-ml leading-snug">
              {ml ? p.ml : p.en}
            </h3>
            <p className="text-xs text-[#57534E] font-ml mt-0.5">
              {ml ? p.en : p.ml}
            </p>
          </button>

          <p className="font-mono text-[11px] text-[#14532D] mt-2 truncate">{p.domain}</p>
          <p className="text-sm text-[#57534E] mt-2 leading-snug">
            {ml ? p.descMl : p.descEn}
          </p>
          {p.migratedNote && (
            <p className="text-[11px] text-[#854D0E] mt-2">{p.migratedNote}</p>
          )}
        </div>

        <div className="pt-4 mt-4 border-t border-[#14532D]/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDetailPortal(p)}
              className="text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
            >
              {ml ? 'വിവരങ്ങൾ' : 'Details'}
            </button>
            <button
              type="button"
              onClick={() => { setReportTarget(p); setReportOpen(true); }}
              aria-label="Report link"
              className="text-stone-400 hover:text-[#854D0E] cursor-pointer"
            >
              <Flag className="h-3.5 w-3.5" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => openPortal(p)}
            className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-semibold text-[#FBF9F5] bg-[#14532D] hover:bg-[#0F3F22] rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {ml ? 'തുറക്കുക' : 'Open'}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </article>
    );
  };

  const renderBackButton = () => (
    <button
      type="button"
      onClick={goHome}
      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#13251f] glass-button hover:text-[#14532D] rounded-lg transition-colors cursor-pointer whitespace-nowrap no-print"
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      {ml ? 'എല്ലാ വിഭാഗങ്ങളിലേക്കും' : 'Back to Categories'}
    </button>
  );

  const isPortalListView =
    activeView.kind === 'group' ||
    activeView.kind === 'all' ||
    activeView.kind === 'popular' ||
    activeView.kind === 'saved';

  const subViewTitle =
    activeView.kind === 'group' && activeGroupObj
      ? ml
        ? activeGroupObj.ml
        : activeGroupObj.en
      : activeView.kind === 'popular'
        ? ml
          ? 'പ്രധാന സേവനങ്ങൾ'
          : 'Popular Services'
        : activeView.kind === 'saved'
          ? ml
            ? 'സേവ് ചെയ്തവ'
            : 'Saved Portals'
          : ml
            ? 'എല്ലാ പോർട്ടലുകളും'
            : 'All Official Portals';

  const subViewSubtitle =
    activeView.kind === 'group' && activeGroupObj
      ? ml
        ? activeGroupObj.descMl
        : activeGroupObj.descEn
      : activeView.kind === 'popular'
        ? ml
          ? 'കൂടുതൽ ഉപയോഗിക്കുന്ന കേരളം & ഇന്ത്യ സേവനങ്ങൾ.'
          : 'Most frequently accessed Kerala and India portals.'
        : activeView.kind === 'saved'
          ? ml
            ? 'നിങ്ങൾ ബുക്ക്മാർക്ക് ചെയ്ത പോർട്ടലുകൾ.'
            : 'Your bookmarked portals stored locally in this browser.'
          : ml
            ? 'കേരളം & ഇന്ത്യ സർക്കാർ പോർട്ടലുകളുടെ മുഴുവൻ പട്ടിക.'
            : 'Complete list of verified Kerala and Central portals.';

  return (
    <div id="top" className="relative min-h-screen flex flex-col text-[#13251f]">
      {/* Calming waterfall & forest layered backdrop */}
      <div className="nature-backdrop no-print" aria-hidden="true">
        <div className="nature-backdrop-orb nature-backdrop-orb-forest" />
        <div className="nature-backdrop-orb nature-backdrop-orb-falls" />
        <div className="nature-backdrop-orb nature-backdrop-orb-mist" />
        <svg
          className="absolute inset-0 h-full w-full opacity-55"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="wf-stream-a" x1="0.5" y1="0" x2="0.4" y2="1">
              <stop offset="0%" stopColor="#0e7490" stopOpacity="0.22" />
              <stop offset="48%" stopColor="#5eead4" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#f0fdfa" stopOpacity="0.04" />
            </linearGradient>
            <linearGradient id="wf-stream-b" x1="0.2" y1="0" x2="0.6" y2="1">
              <stop offset="0%" stopColor="#0f766e" stopOpacity="0.18" />
              <stop offset="55%" stopColor="#7dd3fc" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
            </linearGradient>
            <linearGradient id="wf-canopy-a" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#14532d" stopOpacity="0.24" />
              <stop offset="65%" stopColor="#166534" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#0f766e" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="wf-canopy-b" x1="1" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0d5f68" stopOpacity="0.20" />
              <stop offset="60%" stopColor="#14532d" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#14532d" stopOpacity="0" />
            </linearGradient>
            <filter id="wf-soft-blur" x="-10%" y="-10%" width="120%" height="120%">
              <feGaussianBlur stdDeviation="14" />
            </filter>
          </defs>

          {/* Soft cascading water ribbons */}
          <g filter="url(#wf-soft-blur)">
            <path
              d="M980,-40 C1040,170 920,330 980,540 C1020,690 950,820 910,940 L1180,940 C1230,780 1160,640 1200,470 C1240,290 1320,140 1270,-40 Z"
              fill="url(#wf-stream-a)"
            />
            <path
              d="M1110,-50 C1160,150 1070,320 1130,520 C1175,680 1130,820 1080,950 L1330,950 C1380,780 1310,610 1345,420 C1375,260 1440,130 1410,-50 Z"
              fill="url(#wf-stream-b)"
            />
            <path
              d="M520,-60 C490,140 600,290 545,490 C505,640 580,790 610,950 L790,950 C760,760 675,610 725,440 C770,290 730,130 680,-60 Z"
              fill="url(#wf-stream-b)"
              opacity="0.65"
            />
          </g>

          {/* Layered forest canopy silhouettes */}
          <g filter="url(#wf-soft-blur)">
            <path
              d="M-60,940 L-60,520 C80,450 190,560 340,510 C490,460 570,630 740,680 C890,725 1010,790 1160,940 Z"
              fill="url(#wf-canopy-a)"
            />
            <path
              d="M1500,940 L1500,590 C1360,530 1240,640 1100,600 C950,560 860,710 710,760 C560,810 420,860 280,940 Z"
              fill="url(#wf-canopy-b)"
            />
            <path
              d="M-60,-40 L480,-40 C420,110 290,165 180,210 C80,250 20,330 -60,360 Z"
              fill="url(#wf-canopy-a)"
              opacity="0.7"
            />
          </g>

          {/* Delicate misty water contour lines */}
          <g fill="none" stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.5">
            <path d="M1060,-20 C1100,190 990,360 1050,570 C1095,720 1040,840 1010,920" />
            <path d="M1195,-20 C1235,170 1140,340 1190,540 C1230,700 1185,820 1150,920" />
            <path d="M625,-20 C600,180 690,320 640,510 C605,650 675,790 700,920" strokeOpacity="0.18" />
          </g>
        </svg>
      </div>

      {/* Header: strict 3-zone contract */}
      <header className="sticky top-0 z-40 glass-header no-print">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={goHome}
            className={`text-lg font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 cursor-pointer ${
              ml ? 'font-ml' : 'font-display'
            }`}
          >
            {ml ? 'കേരള വൺ' : 'Kerala One'}
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
            <button
              type="button"
              onClick={goHome}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView.kind === 'home' ? 'text-[#14532D]' : 'hover:text-[#14532D]'
              }`}
            >
              {ml ? 'വിഭാഗങ്ങൾ' : 'Categories'}
            </button>
            <button
              type="button"
              onClick={() => navigateTo({ kind: 'checklist' })}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView.kind === 'checklist' ? 'text-[#14532D]' : 'hover:text-[#14532D]'
              }`}
            >
              {ml ? 'ചെക്ക്‌ലിസ്റ്റ്' : 'Checklist'}
            </button>
            <button
              type="button"
              onClick={() => navigateTo({ kind: 'saved' })}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView.kind === 'saved' ? 'text-[#14532D]' : 'hover:text-[#14532D]'
              }`}
            >
              {ml ? `സേവ് (${savedIds.length})` : `Saved (${savedIds.length})`}
            </button>
            <button
              type="button"
              onClick={() => navigateTo({ kind: 'helplines' })}
              className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView.kind === 'helplines' ? 'text-[#14532D]' : 'hover:text-[#14532D]'
              }`}
            >
              {ml ? 'ഹെൽപ്പ്‌ലൈൻ' : 'Helplines'}
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={focusSearch}
              className="px-4 py-2 text-xs sm:text-sm font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#0F3F22] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ml ? 'തിരയുക' : 'Find Service'}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle menu"
              className="md:hidden p-2 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
            >
              {mobileMenu ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <nav className="md:hidden border-t border-[#14532D]/10 bg-white/80 backdrop-blur-md px-5 py-3 flex flex-wrap gap-5 text-sm font-medium text-[#364d46]">
            <button type="button" onClick={goHome} className="hover:text-[#14532D] cursor-pointer">
              {ml ? 'വിഭാഗങ്ങൾ' : 'Categories'}
            </button>
            <button type="button" onClick={() => navigateTo({ kind: 'checklist' })} className="hover:text-[#14532D] cursor-pointer">
              {ml ? 'ചെക്ക്‌ലിസ്റ്റ്' : 'Checklist'}
            </button>
            <button type="button" onClick={() => navigateTo({ kind: 'saved' })} className="hover:text-[#14532D] cursor-pointer">
              {ml ? `സേവ് (${savedIds.length})` : `Saved (${savedIds.length})`}
            </button>
            <button type="button" onClick={() => navigateTo({ kind: 'helplines' })} className="hover:text-[#14532D] cursor-pointer">
              {ml ? 'ഹെൽപ്പ്‌ലൈൻ' : 'Helplines'}
            </button>
            <button type="button" onClick={() => { setTrustOpen(true); setMobileMenu(false); }} className="hover:text-[#14532D] cursor-pointer">
              {ml ? 'സുരക്ഷ' : 'Safety'}
            </button>
          </nav>
        )}
      </header>

      <main className="relative z-10 flex-1">
        {/* HOME VIEW: Button-driven Category Portal */}
        {activeView.kind === 'home' && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-14">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
              <p className="text-xs font-medium text-[#29433b] flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#14532D] shrink-0" />
                {ml
                  ? 'സ്വതന്ത്ര ഡയറക്ടറി · ലോഗിൻ / OTP ചോദിക്കുന്നില്ല'
                  : 'Independent directory · Verified HTTPS links only'}
              </p>

              <div className="inline-flex p-0.5 glass-control rounded-lg" role="group" aria-label="Language">
                <button
                  type="button"
                  onClick={() => setLang('ml')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer font-ml ${
                    ml ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  മലയാളം
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                    !ml ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="max-w-2xl">
              <h1
                className={`tracking-tight text-[#1C1917] leading-[1.15] ${
                  ml
                    ? 'font-ml text-3xl sm:text-4xl font-semibold'
                    : 'font-display text-3xl sm:text-5xl font-medium'
                }`}
              >
                {ml ? 'ഏത് സേവനമാണ് വേണ്ടത്?' : 'Choose a service category.'}
              </h1>
              <p className="mt-2.5 text-sm sm:text-base text-[#364d46]">
                {ml
                  ? 'ഒരു വിഭാഗം തിരഞ്ഞെടുക്കുക അല്ലെങ്കിൽ താഴെ തിരയുക.'
                  : 'Tap any category button below to view verified official links, or search directly.'}
              </p>
            </div>

            {/* Clean Search Bar */}
            <div className="mt-6 max-w-2xl">
              <div className="flex items-center glass-input rounded-xl focus-within:border-[#14532D] focus-within:ring-2 focus-within:ring-[#14532D]/15 transition-all">
                <Search className="h-4 w-4 text-[#4a635b] ml-4 shrink-0" />
                <input
                  ref={searchRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    ml
                      ? 'ഇ-ഡിസ്ട്രിക്റ്റ്, ആധാർ, റേഷൻ, KSEB, പാസ്പോർട്ട്…'
                      : 'Search eDistrict, Aadhaar, ration, KSEB, passport…'
                  }
                  aria-label="Search official services"
                  className="w-full py-3.5 px-3 text-sm bg-transparent focus:outline-none placeholder:text-stone-400"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="p-2 mr-1.5 text-stone-400 hover:text-[#1C1917] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {query.trim() ? (
              <div className="mt-10">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#14532D]/15">
                  <p className="text-sm font-medium text-[#13251f] font-mono tabular-nums">
                    {searchResults.length} {ml ? 'ഫലങ്ങൾ' : 'matching portals'}
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="inline-flex p-0.5 glass-control rounded-lg">
                      {(['all', 'kerala', 'india'] as const).map((j) => (
                        <button
                          key={j}
                          type="button"
                          onClick={() => setJurisdiction(j)}
                          className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                            jurisdiction === j ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
                          }`}
                        >
                          {j === 'all' ? (ml ? 'എല്ലാം' : 'All') : j === 'kerala' ? (ml ? 'കേരളം' : 'Kerala') : (ml ? 'ഇന്ത്യ' : 'India')}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => { setQuery(''); setJurisdiction('all'); }}
                      className="text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                    >
                      {ml ? 'തിരികെ' : 'Clear'}
                    </button>
                  </div>
                </div>

                {searchResults.length === 0 ? (
                  <div className="py-16 text-center">
                    <p className="text-lg font-medium text-[#1C1917]">
                      {ml ? 'ഫലങ്ങളൊന്നുമില്ല' : 'No matching portals'}
                    </p>
                    <p className="text-sm text-[#57534E] mt-1">
                      {ml ? 'മറ്റൊരു വാക്ക് നൽകി ശ്രമിക്കുക.' : 'Try another keyword or open a category.'}
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                    {searchResults.map(renderPortalCard)}
                  </div>
                )}
              </div>
            ) : (
              <>
                {/* Main 13 Category Buttons */}
                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {GROUPS.map((g) => {
                    const Icon = GROUP_ICONS[g.id];
                    const count = PORTALS.filter((p) => p.group === g.id).length;
                    return (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => navigateTo({ kind: 'group', id: g.id })}
                        className="group glass-card glass-card-hover rounded-xl p-5 text-left flex items-center justify-between gap-4 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="h-11 w-11 rounded-lg bg-[#e2f0eb]/90 group-hover:bg-[#d2eae1] text-[#14532D] flex items-center justify-center shrink-0 transition-colors">
                            <Icon className="h-5 w-5 stroke-[1.75]" />
                          </div>
                          <div className="min-w-0">
                            <h2 className="text-base font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors font-ml truncate">
                              {ml ? g.ml : g.en}
                            </h2>
                            <p className="text-xs text-[#57534E] mt-0.5 truncate font-ml">
                              {ml ? g.en : g.ml} · <span className="font-mono tabular-nums">{count}</span>
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-stone-400 group-hover:text-[#14532D] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    );
                  })}
                </div>

                {/* Quick Portal Shortcuts (keeps 100% of existing materials reachable in 1 click) */}
                <div className="mt-10 pt-8 border-t border-[#14532D]/15">
                  <p className="text-xs font-medium uppercase tracking-wider text-[#2f4941] mb-4">
                    {ml ? 'മറ്റ് വിഭാഗങ്ങൾ' : 'More Tools & Collections'}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo({ kind: 'popular' })}
                      className="glass-card glass-card-hover rounded-xl px-4 py-3.5 text-left flex items-center gap-2.5 transition-all cursor-pointer"
                    >
                      <Star className="h-4 w-4 text-[#14532D] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#13251f] truncate">
                        {ml ? 'പ്രധാനം' : 'Popular'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo({ kind: 'saved' })}
                      className="glass-card glass-card-hover rounded-xl px-4 py-3.5 text-left flex items-center gap-2.5 transition-all cursor-pointer"
                    >
                      <Bookmark className="h-4 w-4 text-[#14532D] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#13251f] truncate">
                        {ml ? `സേവ് (${savedIds.length})` : `Saved (${savedIds.length})`}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo({ kind: 'all' })}
                      className="glass-card glass-card-hover rounded-xl px-4 py-3.5 text-left flex items-center gap-2.5 transition-all cursor-pointer"
                    >
                      <LayoutGrid className="h-4 w-4 text-[#14532D] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#13251f] truncate">
                        {ml ? `എല്ലാം (${PORTALS.length})` : `All (${PORTALS.length})`}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo({ kind: 'checklist' })}
                      className="glass-card glass-card-hover rounded-xl px-4 py-3.5 text-left flex items-center gap-2.5 transition-all cursor-pointer"
                    >
                      <CheckSquare className="h-4 w-4 text-[#14532D] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#13251f] truncate">
                        {ml ? 'ചെക്ക്‌ലിസ്റ്റ്' : 'Checklist'}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateTo({ kind: 'helplines' })}
                      className="glass-card glass-card-hover rounded-xl px-4 py-3.5 text-left flex items-center gap-2.5 transition-all cursor-pointer"
                    >
                      <Phone className="h-4 w-4 text-[#14532D] shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-[#13251f] truncate">
                        {ml ? 'ഹെൽപ്പ്‌ലൈൻ' : 'Helplines'}
                      </span>
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#2f4941]">
                    <p className="font-mono tabular-nums">
                      {PORTALS.length} {ml ? 'പോർട്ടലുകൾ' : 'verified portals'} · {GROUPS.length} {ml ? 'വിഭാഗങ്ങൾ' : 'groups'} · {ml ? 'പരിശോധിച്ചത്' : 'Verified'} {VERIFIED}
                    </p>
                    <button
                      type="button"
                      onClick={() => navigateTo({ kind: 'blueprint' })}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      {ml ? 'ബ്ലൂപ്രിന്റ് സംഗ്രഹം & തിരുത്തലുകൾ' : 'Blueprint Summary & Fixes'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        )}

        {/* PORTAL LIST SUB-VIEW (Category / All / Popular / Saved) */}
        {isPortalListView && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              {renderBackButton()}

              <div className="inline-flex p-0.5 glass-control rounded-lg" role="group" aria-label="Language">
                <button
                  type="button"
                  onClick={() => setLang('ml')}
                  className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer font-ml ${
                    ml ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#57534E]'
                  }`}
                >
                  മലയാളം
                </button>
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer ${
                    !ml ? 'bg-white text-[#14532D] shadow-sm' : 'text-[#57534E]'
                  }`}
                >
                  English
                </button>
              </div>
            </div>

            <div className="pb-6 border-b border-[#14532D]/15 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <h1 className={`text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1917] ${ml ? 'font-ml font-semibold' : 'font-display'}`}>
                  {activeGroupObj && (
                    <span className="font-mono text-base text-[#14532D] mr-2">{activeGroupObj.order}</span>
                  )}
                  {subViewTitle}
                </h1>
                <p className="text-sm text-[#57534E] mt-1">{subViewSubtitle}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <div className="relative w-full sm:w-52">
                  <Search className="h-3.5 w-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    ref={searchRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={ml ? 'ഈ പട്ടികയിൽ തിരയുക…' : 'Filter this list…'}
                    className="w-full pl-8 pr-7 py-1.5 text-xs glass-input rounded-lg focus:border-[#14532D] focus:outline-none"
                  />
                  {query && (
                    <button type="button" onClick={() => setQuery('')} aria-label="Clear filter" className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 cursor-pointer">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                <div className="inline-flex p-0.5 glass-control rounded-lg">
                  {(['all', 'kerala', 'india'] as const).map((j) => (
                    <button
                      key={j}
                      type="button"
                      onClick={() => setJurisdiction(j)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                        jurisdiction === j ? 'bg-white text-[#1C1917] shadow-sm' : 'text-[#57534E]'
                      }`}
                    >
                      {j === 'all' ? (ml ? 'എല്ലാം' : 'All') : j === 'kerala' ? (ml ? 'കേരളം' : 'Kerala') : (ml ? 'ഇന്ത്യ' : 'India')}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadCsv('kerala-one-directory.csv', [
                      ['English', 'Malayalam', 'Level', 'Department', 'URL', 'Verified'],
                      ...activePortals.map((p) => [p.en, p.ml, p.jurisdiction, p.dept, p.url, VERIFIED]),
                    ])
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium glass-button rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" />
                  CSV
                </button>
              </div>
            </div>

            {activePortals.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-display text-xl text-[#1C1917]">
                  {activeView.kind === 'saved' && savedIds.length === 0
                    ? ml ? 'സേവ് ചെയ്ത പോർട്ടലുകളില്ല' : 'No saved portals yet'
                    : ml ? 'ഫലങ്ങളൊന്നുമില്ല' : 'No matching portals'}
                </p>
                <p className="text-sm text-[#57534E] mt-1">
                  {activeView.kind === 'saved' && savedIds.length === 0
                    ? ml ? 'ബുക്ക്മാർക്ക് ചിഹ്നത്തിൽ ക്ലിക്ക് ചെയ്ത് ഇവിടെ ചേർക്കാം.' : 'Tap the bookmark icon on any portal to save it here.'
                    : ml ? 'ഫിൽട്ടറുകൾ മാറ്റി വീണ്ടും ശ്രമിക്കുക.' : 'Try clearing your filter or switching level.'}
                </p>
                <button
                  type="button"
                  onClick={() => { setQuery(''); setJurisdiction('all'); if (activeView.kind === 'saved' && savedIds.length === 0) goHome(); }}
                  className="mt-5 px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-lg cursor-pointer"
                >
                  {activeView.kind === 'saved' && savedIds.length === 0
                    ? ml ? 'വിഭാഗങ്ങൾ കാണുക' : 'Browse Categories'
                    : ml ? 'ഫിൽട്ടർ മാറ്റുക' : 'Clear filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
                {activePortals.map(renderPortalCard)}
              </div>
            )}

            {/* Quick switcher strip for jumping to another category */}
            <div className="mt-12 pt-6 border-t border-[#14532D]/15">
              <p className="text-xs font-medium text-[#2f4941] mb-3">
                {ml ? 'മറ്റ് വിഭാഗങ്ങൾ' : 'Jump to another category'}
              </p>
              <div className="flex flex-wrap gap-2">
                {GROUPS.filter((g) => !(activeView.kind === 'group' && g.id === activeView.id)).map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => navigateTo({ kind: 'group', id: g.id })}
                    className="px-3 py-1.5 text-xs font-medium glass-button hover:text-[#14532D] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span className="font-mono text-[10px] opacity-65 mr-1">{g.order}</span>
                    {ml ? g.ml : g.en}
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CHECKLIST SUB-VIEW */}
        {activeView.kind === 'checklist' && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 print-area">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 no-print">
              {renderBackButton()}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium glass-button rounded-lg cursor-pointer whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  {ml ? 'പ്രിന്റ്' : 'Print'}
                </button>
                {doneCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setDoneGroups({})}
                    className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    {ml ? 'റീസെറ്റ്' : 'Reset'}
                  </button>
                )}
              </div>
            </div>

            <h1 className={`text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1917] ${ml ? 'font-ml font-semibold' : 'font-display'}`}>
              {ml ? 'ദൈനംദിന ചെക്ക്‌ലിസ്റ്റ് (01–13)' : 'Daily-Use Checklist (01–13)'}
            </h1>
            <p className="text-sm text-[#57534E] mt-1">
              {ml
                ? 'അക്ഷയ / CSC മാതൃകയിലുള്ള ക്രമം — ഈ ബ്രൗസറിൽ മാത്രം സേവ് ചെയ്യുന്നു.'
                : 'Suggested workflow order. Progress stays in your browser.'}
            </p>

            <div className="flex items-center justify-between text-xs text-[#57534E] mt-6 mb-2 no-print">
              <span>{ml ? 'പൂർത്തിയായത്' : 'Completed'}</span>
              <span className="font-mono tabular-nums text-[#14532D] font-medium">
                {doneCount}/{GROUPS.length} ({donePct}%)
              </span>
            </div>
            <div className="h-1.5 bg-stone-200 rounded-full overflow-hidden mb-6 no-print">
              <div className="h-full bg-[#14532D] transition-all duration-300" style={{ width: `${donePct}%` }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {GROUPS.map((g) => {
                const checked = Boolean(doneGroups[g.id]);
                return (
                  <div
                    key={g.id}
                    className={`rounded-xl p-4 flex items-start gap-3 print-avoid transition-colors ${
                      checked ? 'glass-card-done' : 'glass-card'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setDoneGroups((p) => ({ ...p, [g.id]: !p[g.id] }))}
                      aria-label={`Toggle ${g.en}`}
                      className={`mt-0.5 h-5 w-5 rounded border flex items-center justify-center shrink-0 cursor-pointer no-print ${
                        checked ? 'bg-[#14532D] border-[#14532D] text-white' : 'border-stone-300 bg-white text-transparent'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-semibold font-ml ${checked ? 'line-through text-stone-400' : 'text-[#1C1917]'}`}>
                        <span className="font-mono text-xs text-[#14532D] mr-1.5">{g.order}</span>
                        {ml ? g.ml : g.en}
                      </p>
                      <p className="text-xs text-[#57534E] mt-1">{ml ? g.descMl : g.descEn}</p>
                      <button
                        type="button"
                        onClick={() => navigateTo({ kind: 'group', id: g.id })}
                        className="text-xs font-medium text-[#14532D] hover:underline mt-2 cursor-pointer no-print"
                      >
                        {ml ? 'പോർട്ടലുകൾ തുറക്കുക →' : 'Open portals →'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* HELPLINES SUB-VIEW */}
        {activeView.kind === 'helplines' && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
            <div className="mb-6">{renderBackButton()}</div>
            <h1 className={`text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1917] ${ml ? 'font-ml font-semibold' : 'font-display'}`}>
              {ml ? 'പ്രധാന ഹെൽപ്പ്‌ലൈനുകൾ' : 'Essential Helplines'}
            </h1>
            <p className="text-sm text-[#57534E] mt-1 mb-6">
              {ml ? 'അടിയന്തര & സഹായ നമ്പറുകൾ.' : 'Emergency, utility, and citizen support numbers.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {HELPLINES.map((h) => (
                <div
                  key={h.id}
                  className="glass-card glass-card-hover rounded-xl p-5 flex items-center justify-between gap-3 transition-all"
                >
                  <div className="min-w-0">
                    <p className="font-mono tabular-nums text-xl font-medium text-[#14532D]">{h.number}</p>
                    <p className="text-sm font-medium text-[#1C1917] truncate font-ml mt-0.5">
                      {ml ? h.ml : h.en}
                    </p>
                    <p className="text-xs text-stone-400">{h.hours}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyText(h.id, h.number)}
                      aria-label={`Copy ${h.number}`}
                      className="p-2 text-stone-400 hover:text-[#1C1917] hover:bg-[#F1EDE5] rounded-lg cursor-pointer"
                    >
                      {copiedKey === h.id ? <Check className="h-4 w-4 text-[#14532D]" /> : <Copy className="h-4 w-4" />}
                    </button>
                    <a
                      href={`tel:${h.number}`}
                      aria-label={`Call ${h.number}`}
                      className="p-2 text-[#FBF9F5] bg-[#14532D] hover:bg-[#0F3F22] rounded-lg"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* BLUEPRINT SUMMARY SUB-VIEW */}
        {activeView.kind === 'blueprint' && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
            <div className="mb-6">{renderBackButton()}</div>
            <h1 className={`text-2xl sm:text-3xl font-medium tracking-tight text-[#1C1917] ${ml ? 'font-ml font-semibold' : 'font-display'}`}>
              {ml ? 'ബ്ലൂപ്രിന്റ് സംഗ്രഹം & തിരുത്തലുകൾ' : 'Blueprint Summary & Fixes'}
            </h1>
            <p className="text-sm text-[#57534E] mt-1 mb-6">
              {ml ? 'ചെറുതും വായിക്കാൻ എളുപ്പമുള്ളതുമായ അവലോകനം.' : 'Concise overview of workflows and corrections applied from the blueprint.'}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass-card rounded-xl p-5">
                <h2 className="text-sm font-semibold text-[#13251f] mb-3">Citizen Journey</h2>
                <ol className="space-y-2.5 text-sm text-[#364d46]">
                  {CITIZEN_STEPS.map((s, i) => (
                    <li key={s} className="flex gap-2.5">
                      <span className="font-mono text-xs text-[#14532D] mt-0.5">0{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="glass-card rounded-xl p-5">
                <h2 className="text-sm font-semibold text-[#13251f] mb-3">Operator Workflow</h2>
                <ol className="space-y-2.5 text-sm text-[#364d46]">
                  {OPERATOR_STEPS.map((s, i) => (
                    <li key={s} className="flex gap-2.5">
                      <span className="font-mono text-xs text-[#14532D] mt-0.5">0{i + 1}</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="glass-card rounded-xl p-5">
                <h2 className="text-sm font-semibold text-[#13251f] mb-3">PDF Corrections Fixed</h2>
                <ul className="space-y-2.5 text-sm text-[#364d46]">
                  {CORRECTIONS_FIXED.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <Check className="h-4 w-4 text-[#14532D] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 glass-footer no-print">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-[#57534E] max-w-lg leading-relaxed">
            {ml
              ? 'കേരള വൺ ഒരു സ്വതന്ത്ര ഡയറക്ടറിയാണ്; ഔദ്യോഗിക സർക്കാർ സൈറ്റല്ല. അപേക്ഷകൾ ഔദ്യോഗിക പോർട്ടലിൽ മാത്രം.'
              : 'Kerala One is an independent directory — not an official government website. All applications happen on official portals.'}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#57534E]">
            <button
              type="button"
              onClick={() => { setReportTarget(null); setReportOpen(true); }}
              className="hover:text-[#14532D] cursor-pointer"
            >
              {ml ? `റിപ്പോർട്ട് (${reports.length})` : `Reports (${reports.length})`}
            </button>
            <button type="button" onClick={() => setTrustOpen(true)} className="hover:text-[#14532D] cursor-pointer">
              {ml ? 'സുരക്ഷ & സ്വകാര്യത' : 'Trust & Privacy'}
            </button>
            <button type="button" onClick={goHome} className="hover:text-[#14532D] cursor-pointer">
              {ml ? 'വിഭാഗങ്ങൾ' : 'Categories'}
            </button>
          </div>
        </div>
      </footer>

      {/* Detail Drawer */}
      {detailPortal && (
        <div className="fixed inset-0 z-50 flex justify-end no-print" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/35" onClick={() => setDetailPortal(null)} />
          <aside className="relative z-10 w-full max-w-md glass-modal border-l border-[#14532D]/15 h-full overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200">
              <span className="text-xs uppercase tracking-wider text-[#14532D] font-medium">
                {detailPortal.jurisdiction === 'kerala' ? 'Kerala' : 'India'} · {VERIFIED}
              </span>
              <button type="button" onClick={() => setDetailPortal(null)} aria-label="Close" className="p-1 text-stone-500 hover:text-[#1C1917] cursor-pointer">
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 className="font-ml text-2xl font-semibold text-[#1C1917] mt-5">{ml ? detailPortal.ml : detailPortal.en}</h3>
            <p className="text-sm text-[#57534E] font-ml">{ml ? detailPortal.en : detailPortal.ml}</p>
            <p className="font-mono text-xs text-[#14532D] mt-2 break-all">{detailPortal.url}</p>
            <p className="text-sm text-[#57534E] mt-4 leading-relaxed">{ml ? detailPortal.descMl : detailPortal.descEn}</p>

            {detailPortal.migratedNote && (
              <p className="text-xs text-[#854D0E] mt-3">{detailPortal.migratedNote}</p>
            )}

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openPortal(detailPortal)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#0F3F22] rounded-md cursor-pointer"
              >
                {ml ? 'ഔദ്യോഗിക സൈറ്റ്' : 'Open Official Site'}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => copyText(detailPortal.id, detailPortal.url)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white border border-stone-300 rounded-md cursor-pointer"
              >
                {copiedKey === detailPortal.id ? <Check className="h-3.5 w-3.5 text-[#14532D]" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedKey === detailPortal.id ? 'Copied' : 'Copy URL'}
              </button>
            </div>

            <dl className="mt-6 border-t border-stone-200 divide-y divide-stone-200 text-sm">
              <div className="py-3">
                <dt className="text-xs uppercase tracking-wider text-[#57534E]">Department</dt>
                <dd className="text-[#1C1917] mt-0.5">{detailPortal.dept}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs uppercase tracking-wider text-[#57534E]">Documents</dt>
                <dd className="text-[#57534E] mt-0.5">{detailPortal.docs}</dd>
              </div>
              <div className="py-3">
                <dt className="text-xs uppercase tracking-wider text-[#57534E]">Login / OTP Note</dt>
                <dd className="text-[#1C1917] mt-0.5">{detailPortal.access}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => { setReportTarget(detailPortal); setReportOpen(true); }}
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-[#854D0E] hover:underline cursor-pointer"
            >
              <Flag className="h-3.5 w-3.5" />
              {ml ? 'ലിങ്ക് തെറ്റ് അറിയിക്കുക' : 'Report outdated or broken link'}
            </button>
          </aside>
        </div>
      )}

      {/* Safe Redirect Confirmation */}
      {redirectPortal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/40" onClick={() => setRedirectPortal(null)} />
          <div className="relative z-10 w-full max-w-sm glass-modal rounded-xl p-6 shadow-2xl">
            <div className="flex items-center gap-2 text-[#14532D]">
              <ShieldCheck className="h-5 w-5" />
              <h3 className="text-sm font-semibold text-[#1C1917]">
                {ml ? 'ഔദ്യോഗിക സൈറ്റിലേക്ക്' : 'Check official domain'}
              </h3>
            </div>
            <div className="mt-4 p-3.5 bg-white border border-stone-200 rounded">
              <p className="text-sm font-semibold text-[#1C1917] font-ml">
                {ml ? redirectPortal.ml : redirectPortal.en}
              </p>
              <p className="font-mono text-xs text-[#14532D] mt-1 break-all">{redirectPortal.domain}</p>
            </div>
            <p className="text-xs text-[#57534E] mt-3 leading-relaxed">
              Verify this domain before entering Aadhaar, OTP, or payment details.
            </p>
            <label className="mt-3 flex items-center gap-2 text-xs text-[#57534E] cursor-pointer">
              <input
                type="checkbox"
                checked={skipChecked}
                onChange={(e) => setSkipChecked(e.target.checked)}
                className="accent-[#14532D]"
              />
              Skip this prompt for this session
            </label>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setRedirectPortal(null)}
                className="px-3.5 py-2 text-xs font-medium text-[#57534E] cursor-pointer"
              >
                Cancel
              </button>
              <a
                href={redirectPortal.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (skipChecked) setSkipWarn(true);
                  setRedirectPortal(null);
                }}
                className="inline-flex items-center gap-1 px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] hover:bg-[#0F3F22] rounded-md"
              >
                Continue
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Report Modal */}
      {reportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/40" onClick={() => setReportOpen(false)} />
          <div className="relative z-10 w-full max-w-md glass-modal rounded-xl p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="text-base font-semibold text-[#1C1917]">
                {ml ? 'ലിങ്ക് തിരുത്തൽ' : 'Report Link / Suggestion'}
              </h3>
              <button type="button" onClick={() => setReportOpen(false)} aria-label="Close" className="p-1 text-stone-400 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={submitReport} className="mt-4 space-y-3">
              <p className="text-xs text-[#854D0E]">
                Do not include Aadhaar, PAN, OTP, or passwords. Saved locally.
              </p>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value as ReportItem['type'])}
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
              >
                <option value="broken">Broken or redirected link</option>
                <option value="outdated">Outdated info or docs</option>
                <option value="new">Suggest official portal</option>
              </select>
              <textarea
                rows={3}
                value={reportNote}
                onChange={(e) => { setReportNote(e.target.value); setReportErr(''); }}
                placeholder={reportTarget ? `Issue with ${reportTarget.en}…` : 'Describe correction or HTTPS URL…'}
                className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-md"
              />
              {reportErr && <p className="text-xs text-red-700">{reportErr}</p>}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setReportOpen(false)} className="px-3 py-2 text-xs text-[#57534E] cursor-pointer">
                  Close
                </button>
                <button type="submit" className="px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-md cursor-pointer">
                  Save Report
                </button>
              </div>
            </form>
            {reports.length > 0 && (
              <div className="mt-5 pt-4 border-t border-stone-200">
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="font-medium text-[#1C1917]">Saved ({reports.length})</span>
                  <button
                    type="button"
                    onClick={() =>
                      downloadCsv('kerala-one-reports.csv', [
                        ['Date', 'Portal', 'Type', 'Note'],
                        ...reports.map((r) => [r.date, r.portal, r.type, r.note]),
                      ])
                    }
                    className="text-[#14532D] hover:underline cursor-pointer"
                  >
                    Export CSV
                  </button>
                </div>
                <ul className="space-y-1.5 text-xs text-[#57534E]">
                  {reports.map((r) => (
                    <li key={r.id} className="bg-white border border-stone-200 rounded p-2">
                      <strong className="text-[#1C1917]">{r.portal}</strong> · {r.date} — {r.note}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Trust Modal */}
      {trustOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print" role="dialog" aria-modal="true">
          <div className="fixed inset-0 bg-black/40" onClick={() => setTrustOpen(false)} />
          <div className="relative z-10 w-full max-w-md glass-modal rounded-xl p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <h3 className="text-base font-semibold text-[#1C1917]">Trust & Privacy</h3>
              <button type="button" onClick={() => setTrustOpen(false)} aria-label="Close" className="p-1 text-stone-400 cursor-pointer">
                <X className="h-4 w-4" />
              </button>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-[#57534E] leading-relaxed">
              <li>• Independent directory — not affiliated with any government office.</li>
              <li>• Zero collection of Aadhaar, PAN, OTPs, passwords, or uploads.</li>
              <li>• HTTPS-only destination links with domain verification prompts.</li>
              <li>• Bookmarks, language, and checklists stay inside your browser.</li>
            </ul>
            <div className="mt-5 flex justify-end">
              <button type="button" onClick={() => setTrustOpen(false)} className="px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-md cursor-pointer">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
