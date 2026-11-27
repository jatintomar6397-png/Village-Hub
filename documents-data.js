/**
 * Village Hub - Document Guide Master Data (UP Specific)
 * Strict Dual-Language Structure:
 * Each document contains explicit En and Hi fields:
 * - titleHi, titleEn
 * - aboutHi, aboutEn
 * - newStepsHi, newStepsEn
 * - updateStepsHi, updateStepsEn
 * - requiredDocsHi, requiredDocsEn
 * - feesHi, feesEn
 * - timelineHi, timelineEn
 * - officeHi, officeEn
 * - helpline (language neutral)
 * - officialLinks: [{ labelEn, labelHi, url }]
 */

const VILLAGE_DOCUMENTS_DATA = [
  {
    "id": "aadhaar",
    "category": "pehchan",
    "titleHi": "आधार कार्ड (Aadhaar Card)",
    "titleEn": "Aadhaar Card (UIDAI)",
    "aboutHi": "12 अंकों की विशिष्ट पहचान संख्या जो भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI) द्वारा जारी की जाती है। यह पूरे भारत में पहचान और पते का प्राथमिक प्रमाण है और सभी सरकारी योजनाओं, बैंक खातों और राशन हेतु अनिवार्य है।",
    "aboutEn": "12-digit unique identification number issued by the Unique Identification Authority of India (UIDAI). Primary proof of identity and address across India, mandatory for government welfare schemes, bank accounts, and rations.",
    "youtubeId": "",
    "newStepsHi": [
      "UIDAI के आधिकारिक पोर्टल (myaadhaar.uidai.gov.in) पर जाकर नजदीकी आधार सेवा केंद्र (ASK), बैंक शाखा या डाकघर का अपॉइंटमेंट बुक करें अथवा सीधे केंद्र पर जाएं।",
      "पहचान का मूल प्रमाण (POI - जैसे जन्म प्रमाण पत्र, वोटर कार्ड, पासपोर्ट) और पते का मूल प्रमाण (POA - जैसे बिजली बिल, मूल निवास) साथ ले जाएं।",
      "आधार केंद्र पर नामांकन फॉर्म भरें। ऑपरेटर आपकी 10 उंगलियों के फिंगरप्रिंट, आंखों की पुतली (Iris Scan) और लाइव फोटो कैप्चर करेगा।",
      "प्रक्रिया पूरी होने पर ऑपरेटर से 28 अंकों की एनरोलमेंट आईडी (EID) वाली रसीद (Acknowledgement Slip) प्राप्त करें।",
      "सामान्यतः 15 से 30 दिनों में आवेदन स्वीकृत होने के बाद myaadhaar.uidai.gov.in से ई-आधार (e-Aadhaar) डाउनलोड करें या डाक से मूल कार्ड प्राप्त करें।"
    ],
    "newStepsEn": [
      "Visit the official UIDAI portal (myaadhaar.uidai.gov.in) to book an appointment at the nearest Aadhaar Seva Kendra (ASK), bank branch, or post office, or visit directly.",
      "Bring original Proof of Identity (POI - e.g. Birth Certificate, Voter ID, Passport) and Proof of Address (POA - e.g. Electricity Bill, Domicile Certificate).",
      "Fill out the enrollment form at the center. The operator will capture 10 fingerprints, iris scan, and a live photograph.",
      "Collect the 28-digit Enrollment ID (EID) acknowledgement receipt upon completion.",
      "Download e-Aadhaar from myaadhaar.uidai.gov.in once approved (typically within 15-30 days), or receive the physical card by post."
    ],
    "updateStepsHi": [
      "ऑनलाइन पता (Address) बदलने के लिए myaadhaar.uidai.gov.in पर लॉगिन करें (ओटीपी हेतु मोबाइल नंबर पहले से लिंक होना आवश्यक है)।",
      "'Update Address' विकल्प पर क्लिक करें, नया पता ध्यानपूर्वक दर्ज करें और पते के प्रमाण पत्र की मूल स्कैन कॉपी अपलोड करें।",
      "नाम, जन्मतिथि, लिंग, मोबाइल नंबर या बायोमेट्रिक्स में सुधार के लिए नजदीकी आधार सेवा केंद्र पर व्यक्तिगत उपस्थिति अनिवार्य है।",
      "अपडेट शुल्क (डेमोग्राफिक के लिए ₹50, बायोमेट्रिक अपडेट के लिए ₹100) का ऑनलाइन या नकद भुगतान करें।",
      "प्राप्त URN (Update Request Number) की सहायता से myaadhaar पोर्टल पर 'Check Enrolment & Update Status' से प्रगति ट्रैक करें।"
    ],
    "updateStepsEn": [
      "To update address online, log in to myaadhaar.uidai.gov.in (mobile number must be pre-linked for OTP verification).",
      "Click 'Update Address', enter the new address details, and upload a clear scanned copy of your address proof.",
      "For biometric, photo, name, date of birth, gender, or mobile number updates, personal visit to an Aadhaar Seva Kendra is mandatory.",
      "Pay the update fee (₹50 for demographic, ₹100 for biometric updates) online or at the center.",
      "Track application progress using the URN (Update Request Number) on the portal under 'Check Enrolment & Update Status'."
    ],
    "requiredDocsHi": [
      "पहचान का प्रमाण (POI - जैसे वोटर आईडी, पैन कार्ड, पासपोर्ट, सरकारी पहचान पत्र)",
      "पते का प्रमाण (POA - जैसे बिजली बिल, राशन कार्ड, बैंक पासबुक, पानी का बिल)",
      "जन्मतिथि प्रमाण (DOB - जन्म प्रमाण पत्र, 10वीं की मार्कशीट, पासपोर्ट)",
      "सक्रिय मोबाइल नंबर (ओटीपी सत्यापन और सुरक्षा के लिए अनिवार्य)"
    ],
    "requiredDocsEn": [
      "Proof of Identity (POI - Voter ID, PAN Card, Passport, Government ID)",
      "Proof of Address (POA - Electricity Bill, Ration Card, Bank Passbook, Water Bill)",
      "Date of Birth Proof (DOB - Birth Certificate, 10th Marksheet, Passport)",
      "Active Mobile Number (mandatory for OTP authentication and verification)"
    ],
    "feesHi": "नया नामांकन (New Enrollment) पूरी तरह निःशुल्क है। नाम/पता अपडेट: ₹50, बायोमेट्रिक अपडेट: ₹100।",
    "feesEn": "New Enrollment is completely free. Demographic update (Name/Address): ₹50, Biometric update: ₹100.",
    "timelineHi": "आवेदन या अपडेट के सामान्यतः 15 से 30 कार्य दिवस के भीतर।",
    "timelineEn": "Typically within 15 to 30 working days of application or update.",
    "officialLinks": [
      {
        "labelEn": "MyAadhaar Official Portal",
        "labelHi": "माई आधार आधिकारिक पोर्टल",
        "url": "https://myaadhaar.uidai.gov.in"
      },
      {
        "labelEn": "Book Appointment Online",
        "labelHi": "ऑनलाइन अपॉइंटमेंट बुक करें",
        "url": "https://appointments.uidai.gov.in"
      },
      {
        "labelEn": "UIDAI Main Portal",
        "labelHi": "UIDAI मुख्य वेबसाइट",
        "url": "https://uidai.gov.in"
      }
    ],
    "officeHi": "नजदीकी आधार सेवा केंद्र (ASK), जन सेवा केंद्र (CSC), अधिकृत बैंक शाखा या मुख्य डाकघर",
    "officeEn": "Nearest Aadhaar Seva Kendra (ASK), Common Service Centre (CSC), authorized bank branch, or head post office",
    "helpline": "1947 (Toll-Free) / help@uidai.gov.in",
    "lastUpdated": "2026-10",
    "about": "12 अंकों की विशिष्ट पहचान संख्या जो भारतीय विशिष्ट पहचान प्राधिकरण (UIDAI) द्वारा जारी की जाती है। यह पूरे भारत में पहचान और पते का प्राथमिक प्रमाण है और सभी सरकारी योजनाओं, बैंक खातों और राशन हेतु अनिवार्य है।",
    "newSteps": [
      "UIDAI के आधिकारिक पोर्टल (myaadhaar.uidai.gov.in) पर जाकर नजदीकी आधार सेवा केंद्र (ASK), बैंक शाखा या डाकघर का अपॉइंटमेंट बुक करें अथवा सीधे केंद्र पर जाएं।",
      "पहचान का मूल प्रमाण (POI - जैसे जन्म प्रमाण पत्र, वोटर कार्ड, पासपोर्ट) और पते का मूल प्रमाण (POA - जैसे बिजली बिल, मूल निवास) साथ ले जाएं।",
      "आधार केंद्र पर नामांकन फॉर्म भरें। ऑपरेटर आपकी 10 उंगलियों के फिंगरप्रिंट, आंखों की पुतली (Iris Scan) और लाइव फोटो कैप्चर करेगा।",
      "प्रक्रिया पूरी होने पर ऑपरेटर से 28 अंकों की एनरोलमेंट आईडी (EID) वाली रसीद (Acknowledgement Slip) प्राप्त करें।",
      "सामान्यतः 15 से 30 दिनों में आवेदन स्वीकृत होने के बाद myaadhaar.uidai.gov.in से ई-आधार (e-Aadhaar) डाउनलोड करें या डाक से मूल कार्ड प्राप्त करें।"
    ],
    "updateSteps": [
      "ऑनलाइन पता (Address) बदलने के लिए myaadhaar.uidai.gov.in पर लॉगिन करें (ओटीपी हेतु मोबाइल नंबर पहले से लिंक होना आवश्यक है)।",
      "'Update Address' विकल्प पर क्लिक करें, नया पता ध्यानपूर्वक दर्ज करें और पते के प्रमाण पत्र की मूल स्कैन कॉपी अपलोड करें।",
      "नाम, जन्मतिथि, लिंग, मोबाइल नंबर या बायोमेट्रिक्स में सुधार के लिए नजदीकी आधार सेवा केंद्र पर व्यक्तिगत उपस्थिति अनिवार्य है।",
      "अपडेट शुल्क (डेमोग्राफिक के लिए ₹50, बायोमेट्रिक अपडेट के लिए ₹100) का ऑनलाइन या नकद भुगतान करें।",
      "प्राप्त URN (Update Request Number) की सहायता से myaadhaar पोर्टल पर 'Check Enrolment & Update Status' से प्रगति ट्रैक करें।"
    ],
    "requiredDocs": [
      "पहचान का प्रमाण (POI - जैसे वोटर आईडी, पैन कार्ड, पासपोर्ट, सरकारी पहचान पत्र)",
      "पते का प्रमाण (POA - जैसे बिजली बिल, राशन कार्ड, बैंक पासबुक, पानी का बिल)",
      "जन्मतिथि प्रमाण (DOB - जन्म प्रमाण पत्र, 10वीं की मार्कशीट, पासपोर्ट)",
      "सक्रिय मोबाइल नंबर (ओटीपी सत्यापन और सुरक्षा के लिए अनिवार्य)"
    ],
    "fees": "नया नामांकन (New Enrollment) पूरी तरह निःशुल्क है। नाम/पता अपडेट: ₹50, बायोमेट्रिक अपडेट: ₹100।",
    "timeline": "आवेदन या अपडेट के सामान्यतः 15 से 30 कार्य दिवस के भीतर।",
    "office": "नजदीकी आधार सेवा केंद्र (ASK), जन सेवा केंद्र (CSC), अधिकृत बैंक शाखा या मुख्य डाकघर"
  },
  {
    "id": "voter-id",
    "category": "pehchan",
    "titleHi": "मतदाता पहचान पत्र (वोटर आईडी / EPIC)",
    "titleEn": "Voter ID Card (EPIC - ECI)",
    "aboutHi": "भारत निर्वाचन आयोग (ECI) द्वारा 18 वर्ष या उससे अधिक आयु के भारतीय नागरिकों को जारी किया जाने वाला आधिकारिक पहचान पत्र। यह लोकतंत्र में मतदान का कानूनी अधिकार तथा पते व आयु का विश्वसनीय प्रमाण है।",
    "aboutEn": "Official photo identity card issued by the Election Commission of India (ECI) to Indian citizens aged 18 and above. Serves as legal proof of voting rights, age, identity, and residence.",
    "youtubeId": "",
    "newStepsHi": [
      "भारत निर्वाचन आयोग के आधिकारिक पोर्टल voters.eci.gov.in पर जाएं अथवा 'Voter Helpline App' पर अपने मोबाइल नंबर से रजिस्टर करें।",
      "'New registration for general electors (Form 6)' का चयन करें।",
      "अपना राज्य (उत्तर प्रदेश), जिला, विधानसभा क्षेत्र, पूरा नाम, जन्मतिथि और स्थायी आवासीय पता दर्ज करें।",
      "पासपोर्ट साइज रंगीन फोटो, आयु प्रमाण पत्र और निवास प्रमाण पत्र की स्पष्ट प्रति अपलोड करें।",
      "फॉर्म सबमिट करने पर प्राप्त रेफरेंस नंबर सुरक्षित रखें। बीएलओ (BLO) द्वारा घर आकर भौतिक सत्यापन करने के उपरांत स्पीड पोस्ट से वोटर कार्ड प्राप्त होगा।"
    ],
    "newStepsEn": [
      "Visit the official Election Commission portal voters.eci.gov.in or register on the 'Voter Helpline App' using your mobile number.",
      "Select 'New registration for general electors (Form 6)'.",
      "Enter your state (Uttar Pradesh), district, assembly constituency, full name, date of birth, and permanent residential address.",
      "Upload a passport-size color photograph, age proof, and residence address proof.",
      "Save the reference number generated upon submission. The Booth Level Officer (BLO) will conduct physical verification before the card is delivered via Speed Post."
    ],
    "updateStepsHi": [
      "वोटर कार्ड में नाम, फोटो, जन्मतिथि, पता या मोबाइल नंबर सुधारने के लिए voters.eci.gov.in पर लॉगिन करें।",
      "'Shifting of residence / correction of entries in existing electoral roll (Form 8)' चुनें।",
      "संशोधन का कारण और जिस विवरण को बदलना है उसे चुनकर आवश्यक सहायक दस्तावेज अपलोड करें।",
      "फॉर्म सबमिट करके रेफरेंस आईडी से स्थिति ट्रैक करें।",
      "स्वीकृति के बाद डिजिटल वोटर कार्ड (e-EPIC) डाउनलोड करें अथवा नया कार्ड डाक द्वारा प्राप्त करें।"
    ],
    "updateStepsEn": [
      "Log in to voters.eci.gov.in to correct name, photo, DOB, address, or mobile number on your voter card.",
      "Select 'Correction of entries in existing electoral roll (Form 8)'.",
      "Choose the fields to update and upload supporting documentary evidence.",
      "Submit the form and use the reference ID to track verification status.",
      "Upon approval, download the digital e-EPIC directly or receive the revised card via Speed Post."
    ],
    "requiredDocsHi": [
      "पासपोर्ट साइज रंगीन फोटो",
      "आयु प्रमाण (10वीं की मार्कशीट, जन्म प्रमाण पत्र, आधार कार्ड, पैन कार्ड)",
      "निवास प्रमाण पत्र (आधार कार्ड, बिजली/पानी बिल, बैंक पासबुक, राशन कार्ड)",
      "परिवार के किसी सदस्य का पहले से बना वोटर कार्ड नंबर (विधानसभा क्षेत्र मिलान हेतु)"
    ],
    "requiredDocsEn": [
      "Passport-size color photograph",
      "Age Proof (10th marksheet, birth certificate, Aadhaar card, PAN card)",
      "Address Proof (Aadhaar card, electricity/water bill, bank passbook, ration card)",
      "Existing family member's Voter ID number (for assembly constituency matching)"
    ],
    "feesHi": "पूरी तरह निःशुल्क (Free of cost)। फॉर्म 6 और फॉर्म 8 का कोई सरकारी शुल्क नहीं है।",
    "feesEn": "Completely free of cost. No government fees for Form 6 or Form 8.",
    "timelineHi": "आवेदन एवं बीएलओ सत्यापन के उपरांत सामान्यतः 20 से 45 कार्य दिवस।",
    "timelineEn": "Typically 20 to 45 working days following application and BLO field verification.",
    "officialLinks": [
      {
        "labelEn": "ECI Voters Service Portal",
        "labelHi": "ECI मतदाता सेवा पोर्टल",
        "url": "https://voters.eci.gov.in"
      },
      {
        "labelEn": "Chief Electoral Officer UP",
        "labelHi": "मुख्य निर्वाचन अधिकारी उप्र",
        "url": "https://ceouttarpradesh.nic.in"
      },
      {
        "labelEn": "Voter Helpline App (Android)",
        "labelHi": "वोटर हेल्पलाइन ऐप",
        "url": "https://play.google.com/store/apps/details?id=com.eci.citizen"
      }
    ],
    "officeHi": "संबंधित मतदान केंद्र का बूथ लेवल अधिकारी (BLO), तहसील कार्यालय (तहसीलदार / निर्वाचक रजिस्ट्रीकरण अधिकारी), या CSC केंद्र",
    "officeEn": "Booth Level Officer (BLO) of the polling station, Tehsil Office (Tehsildar / Electoral Registration Officer), or CSC",
    "helpline": "1950 (Voter Helpline Toll-Free) / complaints@eci.gov.in",
    "lastUpdated": "2026-10",
    "about": "भारत निर्वाचन आयोग (ECI) द्वारा 18 वर्ष या उससे अधिक आयु के भारतीय नागरिकों को जारी किया जाने वाला आधिकारिक पहचान पत्र। यह लोकतंत्र में मतदान का कानूनी अधिकार तथा पते व आयु का विश्वसनीय प्रमाण है।",
    "newSteps": [
      "भारत निर्वाचन आयोग के आधिकारिक पोर्टल voters.eci.gov.in पर जाएं अथवा 'Voter Helpline App' पर अपने मोबाइल नंबर से रजिस्टर करें।",
      "'New registration for general electors (Form 6)' का चयन करें।",
      "अपना राज्य (उत्तर प्रदेश), जिला, विधानसभा क्षेत्र, पूरा नाम, जन्मतिथि और स्थायी आवासीय पता दर्ज करें।",
      "पासपोर्ट साइज रंगीन फोटो, आयु प्रमाण पत्र और निवास प्रमाण पत्र की स्पष्ट प्रति अपलोड करें।",
      "फॉर्म सबमिट करने पर प्राप्त रेफरेंस नंबर सुरक्षित रखें। बीएलओ (BLO) द्वारा घर आकर भौतिक सत्यापन करने के उपरांत स्पीड पोस्ट से वोटर कार्ड प्राप्त होगा।"
    ],
    "updateSteps": [
      "वोटर कार्ड में नाम, फोटो, जन्मतिथि, पता या मोबाइल नंबर सुधारने के लिए voters.eci.gov.in पर लॉगिन करें।",
      "'Shifting of residence / correction of entries in existing electoral roll (Form 8)' चुनें।",
      "संशोधन का कारण और जिस विवरण को बदलना है उसे चुनकर आवश्यक सहायक दस्तावेज अपलोड करें।",
      "फॉर्म सबमिट करके रेफरेंस आईडी से स्थिति ट्रैक करें।",
      "स्वीकृति के बाद डिजिटल वोटर कार्ड (e-EPIC) डाउनलोड करें अथवा नया कार्ड डाक द्वारा प्राप्त करें।"
    ],
    "requiredDocs": [
      "पासपोर्ट साइज रंगीन फोटो",
      "आयु प्रमाण (10वीं की मार्कशीट, जन्म प्रमाण पत्र, आधार कार्ड, पैन कार्ड)",
      "निवास प्रमाण पत्र (आधार कार्ड, बिजली/पानी बिल, बैंक पासबुक, राशन कार्ड)",
      "परिवार के किसी सदस्य का पहले से बना वोटर कार्ड नंबर (विधानसभा क्षेत्र मिलान हेतु)"
    ],
    "fees": "पूरी तरह निःशुल्क (Free of cost)। फॉर्म 6 और फॉर्म 8 का कोई सरकारी शुल्क नहीं है।",
    "timeline": "आवेदन एवं बीएलओ सत्यापन के उपरांत सामान्यतः 20 से 45 कार्य दिवस।",
    "office": "संबंधित मतदान केंद्र का बूथ लेवल अधिकारी (BLO), तहसील कार्यालय (तहसीलदार / निर्वाचक रजिस्ट्रीकरण अधिकारी), या CSC केंद्र"
  },
  {
    "id": "pan-card",
    "category": "pehchan",
    "titleHi": "पैन कार्ड (स्थायी खाता संख्या)",
    "titleEn": "PAN Card (Permanent Account Number)",
    "aboutHi": "आयकर विभाग (Income Tax Department) द्वारा जारी किया जाने वाला 10 अंकों का अल्फ़ान्यूमेरिक पहचान पत्र। बैंक में खाता खोलने, वित्तीय लेनदेन, सरकारी सब्सिडी व लोन लेने हेतु अनिवार्य वित्तीय दस्तावेज।",
    "aboutEn": "10-digit alphanumeric identification issued by the Income Tax Department. Essential for opening bank accounts, large financial transactions, subsidies, loans, and formal financial KYC.",
    "youtubeId": "",
    "newStepsHi": [
      "NSDL (Protean) पोर्टल onlineservices.nsdl.com अथवा UTIITSL पोर्टल pan.utiitsl.com पर जाएं।",
      "'Application for New PAN (Form 49A)' चुनें और श्रेणी 'Individual' का चयन करें।",
      "आवेदक का पूरा नाम, जन्मतिथि, पिता का नाम, आवासीय पता और मोबाइल नंबर दर्ज करें।",
      "आधार ई-केवाईसी (Paperless e-KYC) विकल्प चुनें जिससे बिना भौतिक दस्तावेज भेजे तुरंत सत्यापन हो सके।",
      "निर्धारित शुल्क (डिजिटल ई-पैन हेतु नाममात्र, फिजिकल कार्ड हेतु लगभग ₹107) का ऑनलाइन भुगतान करें। डिजिटल ई-पैन 24-48 घंटे में ईमेल पर और प्लास्टिक कार्ड 10-15 दिनों में डाक से प्राप्त होगा।"
    ],
    "newStepsEn": [
      "Visit the official NSDL (Protean) portal onlineservices.nsdl.com or UTIITSL portal pan.utiitsl.com.",
      "Select 'Application for New PAN (Form 49A)' and choose 'Individual' category.",
      "Enter full name, date of birth, father's name, residential address, and mobile number.",
      "Choose Aadhaar paperless e-KYC mode for instant verification without sending physical documents.",
      "Pay the fee online (approx ₹107 for physical card delivery in India). Digital e-PAN arrives via email in 24-48 hours and physical card via post in 10-15 days."
    ],
    "updateStepsHi": [
      "NSDL/UTIITSL पोर्टल पर जाकर 'Changes or Correction in existing PAN Data' विकल्प चुनें।",
      "अपना 10 अंकों का पुराना पैन नंबर दर्ज करें और जिस विवरण (नाम, जन्मतिथि, फोटो, हस्ताक्षर या पता) में सुधार करना है उसे मार्क करें।",
      "सुधार के समर्थन में आधार कार्ड या आधिकारिक दस्तावेज अपलोड करें।",
      "ऑनलाइन शुल्क भुगतान करें और प्राप्त 15 अंकों की एक्नॉलेजमेंट स्लिप सुरक्षित रखें।",
      "संशोधित पैन कार्ड 10-15 दिनों में डाक द्वारा पंजीकृत पते पर पहुंच जाएगा।"
    ],
    "updateStepsEn": [
      "Select 'Changes or Correction in existing PAN Data' on the NSDL or UTIITSL portal.",
      "Enter your existing 10-digit PAN number and check the specific fields needing correction (name, DOB, photo, signature, or address).",
      "Upload Aadhaar card or supporting documentary evidence for the correction.",
      "Pay the fee online and save the 15-digit acknowledgement slip.",
      "The revised PAN card will be delivered to your registered address via Speed Post within 10-15 days."
    ],
    "requiredDocsHi": [
      "आधार कार्ड (पहचान, पता एवं जन्मतिथि तीनों के लिए पर्याप्त)",
      "पासपोर्ट साइज रंगीन फोटो (फिजिकल फॉर्म हेतु)",
      "पुराने पैन कार्ड की प्रति (सुधार के मामले में)",
      "सफेद कागज पर हस्ताक्षर की स्कैन कॉपी",
      "आधार से लिंक मोबाइल नंबर (ओटीपी सत्यापन हेतु)"
    ],
    "requiredDocsEn": [
      "Aadhaar Card (serves as Proof of Identity, Address, and Date of Birth)",
      "Passport-size color photograph (for physical mode)",
      "Copy of existing PAN card (for correction cases)",
      "Scanned copy of applicant's signature on white paper",
      "Aadhaar-linked active mobile number (for OTP authentication)"
    ],
    "feesHi": "डिजिटल ई-पैन (e-PAN): निःशुल्क। फिजिकल प्लास्टिक कार्ड (डाक डिलीवरी सहित): लगभग ₹107 (भारत के पते के लिए)।",
    "feesEn": "Digital e-PAN: Free. Physical plastic card (including postal delivery): approx ₹107 for Indian address.",
    "timelineHi": "डिजिटल ई-पैन: 24 से 48 घंटे। फिजिकल प्लास्टिक कार्ड: 10 से 15 कार्य दिवस।",
    "timelineEn": "Digital e-PAN: 24 to 48 hours. Physical card: 10 to 15 working days.",
    "officialLinks": [
      {
        "labelEn": "Protean NSDL PAN Portal",
        "labelHi": "NSDL पैन ऑनलाइन पोर्टल",
        "url": "https://www.onlineservices.nsdl.com"
      },
      {
        "labelEn": "UTIITSL PAN Portal",
        "labelHi": "UTIITSL पैन पोर्टल",
        "url": "https://www.pan.utiitsl.com"
      },
      {
        "labelEn": "Income Tax e-Filing Portal",
        "labelHi": "आयकर ई-फाइलिंग पोर्टल",
        "url": "https://www.incometax.gov.in"
      }
    ],
    "officeHi": "नजदीकी NSDL / UTIITSL पैन सुविधा केंद्र (TIN-FC), जन सेवा केंद्र (CSC), या आयकर सेवा केंद्र",
    "officeEn": "Nearest NSDL / UTIITSL PAN facilitation center (TIN-FC), Common Service Centre (CSC), or Aaykar Seva Kendra",
    "helpline": "020-27218080 (NSDL) / 033-40802999 (UTIITSL) / 1800-180-1961",
    "lastUpdated": "2026-10",
    "about": "आयकर विभाग (Income Tax Department) द्वारा जारी किया जाने वाला 10 अंकों का अल्फ़ान्यूमेरिक पहचान पत्र। बैंक में खाता खोलने, वित्तीय लेनदेन, सरकारी सब्सिडी व लोन लेने हेतु अनिवार्य वित्तीय दस्तावेज।",
    "newSteps": [
      "NSDL (Protean) पोर्टल onlineservices.nsdl.com अथवा UTIITSL पोर्टल pan.utiitsl.com पर जाएं।",
      "'Application for New PAN (Form 49A)' चुनें और श्रेणी 'Individual' का चयन करें।",
      "आवेदक का पूरा नाम, जन्मतिथि, पिता का नाम, आवासीय पता और मोबाइल नंबर दर्ज करें।",
      "आधार ई-केवाईसी (Paperless e-KYC) विकल्प चुनें जिससे बिना भौतिक दस्तावेज भेजे तुरंत सत्यापन हो सके।",
      "निर्धारित शुल्क (डिजिटल ई-पैन हेतु नाममात्र, फिजिकल कार्ड हेतु लगभग ₹107) का ऑनलाइन भुगतान करें। डिजिटल ई-पैन 24-48 घंटे में ईमेल पर और प्लास्टिक कार्ड 10-15 दिनों में डाक से प्राप्त होगा।"
    ],
    "updateSteps": [
      "NSDL/UTIITSL पोर्टल पर जाकर 'Changes or Correction in existing PAN Data' विकल्प चुनें।",
      "अपना 10 अंकों का पुराना पैन नंबर दर्ज करें और जिस विवरण (नाम, जन्मतिथि, फोटो, हस्ताक्षर या पता) में सुधार करना है उसे मार्क करें।",
      "सुधार के समर्थन में आधार कार्ड या आधिकारिक दस्तावेज अपलोड करें।",
      "ऑनलाइन शुल्क भुगतान करें और प्राप्त 15 अंकों की एक्नॉलेजमेंट स्लिप सुरक्षित रखें।",
      "संशोधित पैन कार्ड 10-15 दिनों में डाक द्वारा पंजीकृत पते पर पहुंच जाएगा।"
    ],
    "requiredDocs": [
      "आधार कार्ड (पहचान, पता एवं जन्मतिथि तीनों के लिए पर्याप्त)",
      "पासपोर्ट साइज रंगीन फोटो (फिजिकल फॉर्म हेतु)",
      "पुराने पैन कार्ड की प्रति (सुधार के मामले में)",
      "सफेद कागज पर हस्ताक्षर की स्कैन कॉपी",
      "आधार से लिंक मोबाइल नंबर (ओटीपी सत्यापन हेतु)"
    ],
    "fees": "डिजिटल ई-पैन (e-PAN): निःशुल्क। फिजिकल प्लास्टिक कार्ड (डाक डिलीवरी सहित): लगभग ₹107 (भारत के पते के लिए)।",
    "timeline": "डिजिटल ई-पैन: 24 से 48 घंटे। फिजिकल प्लास्टिक कार्ड: 10 से 15 कार्य दिवस।",
    "office": "नजदीकी NSDL / UTIITSL पैन सुविधा केंद्र (TIN-FC), जन सेवा केंद्र (CSC), या आयकर सेवा केंद्र"
  },
  {
    "id": "ration-card",
    "category": "pehchan",
    "titleHi": "राशन कार्ड (राष्ट्रीय खाद्य सुरक्षा अधिनियम - NFSA)",
    "titleEn": "Ration Card (UP Khadya & Rasad Vibhag)",
    "aboutHi": "उत्तर प्रदेश खाद्य एवं रसद विभाग द्वारा जारी आधिकारिक राशन कार्ड (पात्र गृहस्थी / अंत्योदय)। इसके द्वारा ग्रामीण परिवारों को रियायती व मुफ़्त खाद्यान्न (गेहूं, चावल, बाजरा) प्राप्त होता है तथा यह परिवार का प्राथमिक प्रमाण है।",
    "aboutEn": "Official ration card issued by the Uttar Pradesh Food and Civil Supplies Department under NFSA (Eligible Household / Antyodaya). Guarantees subsidized/free monthly food grains and serves as key household family proof.",
    "youtubeId": "",
    "newStepsHi": [
      "नजदीकी जन सेवा केंद्र (CSC) या ई-डिस्ट्रिक्ट पोर्टल के माध्यम से fcs.up.gov.in पर ऑनलाइन आवेदन कराएं।",
      "परिवार की मुखिया (वरिष्ठ महिला) और सभी सदस्यों के आधार कार्ड, फोटो, बैंक पासबुक और आय प्रमाण पत्र एकत्र करें।",
      "CSC ऑपरेटर पोर्टल पर परिवार के सभी सदस्यों के नाम, उम्र, संबंध, गैस कनेक्शन स्थिति व वार्षिक आय का ब्योरा दर्ज करेगा।",
      "परिवार के प्रत्येक सदस्य का आधार नंबर लिंक करवाएं और बायोमेट्रिक सत्यापन कराएं।",
      "आवेदन पत्र का प्रिंटआउट लेकर सभी दस्तावेजों की स्वप्रमाणित फोटोकॉपी सहित ब्लॉक स्तर पर पूर्ति निरीक्षक (Supply Inspector) कार्यालय में जमा करें।"
    ],
    "newStepsEn": [
      "Apply through a Common Service Centre (CSC) or online via fcs.up.gov.in / UP e-District citizen portal.",
      "Collect Aadhaar cards, photos, bank passbook, and income certificate for the female head of household and all members.",
      "The operator will enter details of all family members, age, relation, LPG gas connection, and household annual income.",
      "Ensure every family member's Aadhaar number is seeded and biometric verification is recorded.",
      "Submit the printed application along with document copies to the Block Supply Inspector office for physical verification."
    ],
    "updateStepsHi": [
      "परिवार में नए सदस्य (नवजात शिशु या नवविवाहिता) का नाम जोड़ने या मृतक का नाम काटने हेतु CSC केंद्र पर जाएं।",
      "नया सदस्य जोड़ने के लिए बच्चे का जन्म प्रमाण पत्र या बहू का विवाह प्रमाण पत्र व पूर्व राशन कार्ड से नाम कटने का प्रमाण पत्र संलग्न करें।",
      "राशन कार्ड अलग (विभाजन) करने के लिए अलग चूल्हे/मकान का शपथ पत्र और बिजली बिल प्रस्तुत करें।",
      "यदि राशन डीलर (कोटेदार) या निवास स्थान बदलना है तो 'उचित दर विक्रेता परिवर्तन' विकल्प चुनें।",
      "पूर्ति निरीक्षक द्वारा स्थलीय जांच के उपरांत नया अद्यतन राशन कार्ड जारी होगा।"
    ],
    "updateStepsEn": [
      "To add new members (newborn or newlywed) or remove deceased members, visit a CSC with family documents.",
      "Submit birth certificate, marriage certificate, or death certificate respectively.",
      "For split family ration cards, submit an affidavit and separate electricity connection proof.",
      "To change the fair price shop dealer or address, select the dealer modification option on the portal.",
      "After Supply Inspector field approval, collect the updated ration card slip."
    ],
    "requiredDocsHi": [
      "परिवार की मुखिया (महिला) की पासपोर्ट साइज फोटो",
      "परिवार के सभी सदस्यों के आधार कार्ड (अनिवार्य)",
      "तहसीलदार द्वारा जारी आय प्रमाण पत्र",
      "निवास प्रमाण पत्र या बिजली का बिल",
      "मुखिया का बैंक खाता पासबुक (आधार लिंक)",
      "गैस कनेक्शन की पासबुक (यदि उपलब्ध हो)"
    ],
    "requiredDocsEn": [
      "Passport-size photo of female head of household",
      "Aadhaar cards of all family members (mandatory)",
      "Family income certificate (issued by Tehsildar)",
      "Residence proof or electricity bill",
      "Bank passbook copy (head of household account, Aadhaar-linked)",
      "LPG gas connection passbook (if available)"
    ],
    "feesHi": "सरकारी आवेदन शुल्क न्यूनतम (CSC सेवा शुल्क लगभग ₹30 से ₹50 निर्धारित है)।",
    "feesEn": "Nominal government fee (CSC service fee approx ₹30 to ₹50).",
    "timelineHi": "पूर्ति निरीक्षक द्वारा स्थलीय जांच के उपरांत सामान्यतः 30 से 45 कार्य दिवस।",
    "timelineEn": "Typically 30 to 45 working days following field verification by Supply Inspector.",
    "officialLinks": [
      {
        "labelEn": "UP Food & Civil Supplies Portal",
        "labelHi": "उप्र खाद्य एवं रसद विभाग पोर्टल",
        "url": "https://fcs.up.gov.in"
      },
      {
        "labelEn": "NFSA National Food Security Portal",
        "labelHi": "राष्ट्रीय खाद्य सुरक्षा पोर्टल",
        "url": "https://nfsa.gov.in"
      },
      {
        "labelEn": "UP Ration Card Eligibility List",
        "labelHi": "राशन कार्ड पात्रता सूची (जिलेवार)",
        "url": "https://nfsa.up.gov.in/Food/citizen/NFSASearch.aspx"
      }
    ],
    "officeHi": "तहसील में क्षेत्रीय पूर्ति अधिकारी (Supply Inspector / ARO), खंड विकास अधिकारी (BDO) कार्यालय, या नजदीकी CSC केंद्र",
    "officeEn": "Regional Supply Inspector / ARO at Tehsil, Block Development Office (BDO), or nearest CSC",
    "helpline": "1800-1800-150 / 1967 (टोल-फ्री खाद्य हेल्पलाइन उत्तर प्रदेश)",
    "lastUpdated": "2026-10",
    "about": "उत्तर प्रदेश खाद्य एवं रसद विभाग द्वारा जारी आधिकारिक राशन कार्ड (पात्र गृहस्थी / अंत्योदय)। इसके द्वारा ग्रामीण परिवारों को रियायती व मुफ़्त खाद्यान्न (गेहूं, चावल, बाजरा) प्राप्त होता है तथा यह परिवार का प्राथमिक प्रमाण है।",
    "newSteps": [
      "नजदीकी जन सेवा केंद्र (CSC) या ई-डिस्ट्रिक्ट पोर्टल के माध्यम से fcs.up.gov.in पर ऑनलाइन आवेदन कराएं।",
      "परिवार की मुखिया (वरिष्ठ महिला) और सभी सदस्यों के आधार कार्ड, फोटो, बैंक पासबुक और आय प्रमाण पत्र एकत्र करें।",
      "CSC ऑपरेटर पोर्टल पर परिवार के सभी सदस्यों के नाम, उम्र, संबंध, गैस कनेक्शन स्थिति व वार्षिक आय का ब्योरा दर्ज करेगा।",
      "परिवार के प्रत्येक सदस्य का आधार नंबर लिंक करवाएं और बायोमेट्रिक सत्यापन कराएं।",
      "आवेदन पत्र का प्रिंटआउट लेकर सभी दस्तावेजों की स्वप्रमाणित फोटोकॉपी सहित ब्लॉक स्तर पर पूर्ति निरीक्षक (Supply Inspector) कार्यालय में जमा करें।"
    ],
    "updateSteps": [
      "परिवार में नए सदस्य (नवजात शिशु या नवविवाहिता) का नाम जोड़ने या मृतक का नाम काटने हेतु CSC केंद्र पर जाएं।",
      "नया सदस्य जोड़ने के लिए बच्चे का जन्म प्रमाण पत्र या बहू का विवाह प्रमाण पत्र व पूर्व राशन कार्ड से नाम कटने का प्रमाण पत्र संलग्न करें।",
      "राशन कार्ड अलग (विभाजन) करने के लिए अलग चूल्हे/मकान का शपथ पत्र और बिजली बिल प्रस्तुत करें।",
      "यदि राशन डीलर (कोटेदार) या निवास स्थान बदलना है तो 'उचित दर विक्रेता परिवर्तन' विकल्प चुनें।",
      "पूर्ति निरीक्षक द्वारा स्थलीय जांच के उपरांत नया अद्यतन राशन कार्ड जारी होगा।"
    ],
    "requiredDocs": [
      "परिवार की मुखिया (महिला) की पासपोर्ट साइज फोटो",
      "परिवार के सभी सदस्यों के आधार कार्ड (अनिवार्य)",
      "तहसीलदार द्वारा जारी आय प्रमाण पत्र",
      "निवास प्रमाण पत्र या बिजली का बिल",
      "मुखिया का बैंक खाता पासबुक (आधार लिंक)",
      "गैस कनेक्शन की पासबुक (यदि उपलब्ध हो)"
    ],
    "fees": "सरकारी आवेदन शुल्क न्यूनतम (CSC सेवा शुल्क लगभग ₹30 से ₹50 निर्धारित है)।",
    "timeline": "पूर्ति निरीक्षक द्वारा स्थलीय जांच के उपरांत सामान्यतः 30 से 45 कार्य दिवस।",
    "office": "तहसील में क्षेत्रीय पूर्ति अधिकारी (Supply Inspector / ARO), खंड विकास अधिकारी (BDO) कार्यालय, या नजदीकी CSC केंद्र"
  },
  {
    "id": "driving-licence",
    "category": "pehchan",
    "titleHi": "ड्राइविंग लाइसेंस (किसान वाहन, ट्रैक्टर, बाइक व कार)",
    "titleEn": "Driving Licence (Sarathi Parivahan)",
    "aboutHi": "सड़क परिवहन एवं राजमार्ग मंत्रालय (MoRTH) तथा उप्र परिवहन विभाग द्वारा जारी वैध वाहन चालक अनुमति पत्र। ट्रैक्टर, कृषि मशीनरी, दोपहिया व चारपहिया वाहन चलाने हेतु कानूनी दस्तावेज।",
    "aboutEn": "Official driving permit issued by the Ministry of Road Transport and Highways (MoRTH) and UP Transport Department. Mandatory for driving agricultural tractors, commercial transport, and two/four-wheelers.",
    "youtubeId": "",
    "newStepsHi": [
      "सारथी परिवहन की आधिकारिक वेबसाइट sarathi.parivahan.gov.in पर जाएं और राज्य 'Uttar Pradesh' चुनें।",
      "'Apply for Learner Licence' विकल्प चुनें और आधार प्रमाणीकरण द्वारा घर बैठे ऑनलाइन टेस्ट का विकल्प चुनें।",
      "व्यक्तिगत विवरण भरें, वाहन श्रेणी (जैसे MCWG - बाइक, LMV - कार/ट्रैक्टर) चुनें और ऑनलाइन टेस्ट फीस का भुगतान करें।",
      "सड़क सुरक्षा का ऑनलाइन ट्यूटोरियल देखें और 15 प्रश्नों का ऑनलाइन कंप्यूटर टेस्ट पास करें। टेस्ट पास करते ही लर्नर लाइसेंस तुरंत डाउनलोड हो जाएगा।",
      "लर्नर लाइसेंस जारी होने के 30 दिन बाद और 6 महीने के भीतर 'Apply for Driving Licence' चुनकर आरटीओ (RTO) में ड्राइविंग टेस्ट हेतु स्लॉट बुक करें और टेस्ट पास करके पक्का लाइसेंस प्राप्त करें।"
    ],
    "newStepsEn": [
      "Visit the official Sarathi portal (sarathi.parivahan.gov.in), select 'Uttar Pradesh', and click 'Apply for Learner Licence'.",
      "Choose Aadhaar authentication to take the LL test from home without visiting the RTO office in person.",
      "Fill personal details, select vehicle categories (e.g. Motorcycle, LMV Car, Tractor), and pay the test fee online.",
      "Watch the online road safety tutorial and pass the 15-question Learner Licence computer test.",
      "After 30 days of holding a Learner Licence, apply for Permanent DL and book a driving test slot at the nearest RTO."
    ],
    "updateStepsHi": [
      "लाइसेंस नवीनीकरण (Renewal), पता बदलने या डुप्लीकेट डीएल हेतु sarathi.parivahan.gov.in पर 'Apply for DL Services' चुनें।",
      "अपना ड्राइविंग लाइसेंस नंबर और जन्मतिथि दर्ज करें।",
      "वांछित सेवा (जैसे नवीनीकरण, पता परिवर्तन या मोबाइल नंबर अपडेट) का चयन करें।",
      "यदि आवश्यक हो तो फॉर्म 1A (मेडिकल सर्टिफिकेट - 40 वर्ष से अधिक आयु या कमर्शियल हेतु) और नया पता प्रमाण अपलोड करें।",
      "शुल्क का ऑनलाइन भुगतान करें। आरटीओ द्वारा अनुमोदन के बाद नया स्मार्ट कार्ड डीएल स्पीड पोस्ट से घर आ जाएगा।"
    ],
    "updateStepsEn": [
      "Log in to sarathi.parivahan.gov.in and select 'Apply for DL Services' (Renewal, Address Change, Duplicate DL).",
      "Enter your Driving Licence number and date of birth.",
      "Upload supporting documents (Form 1A medical fitness for commercial/age 40+, address proof, or FIR for lost DL).",
      "Pay the prescribed service fee online and download the payment receipt.",
      "Once approved by the RTO, the updated Smart Card DL is dispatched to your address by Speed Post."
    ],
    "requiredDocsHi": [
      "आधार कार्ड (पहचान व स्थायी पते का प्रमाण)",
      "आयु प्रमाण पत्र (10वीं मार्कशीट, जन्म प्रमाण पत्र)",
      "पासपोर्ट साइज रंगीन फोटो एवं हस्ताक्षर",
      "फॉर्म 1 (स्व-घोषणा) एवं फॉर्म 1A मेडिकल फिटनेस (यदि लागू हो)",
      "लर्नर लाइसेंस (स्थायी डीएल आवेदन हेतु)"
    ],
    "requiredDocsEn": [
      "Aadhaar Card (for identity, age, and address proof)",
      "Medical Certificate Form 1A (for commercial drivers or applicants aged 40+)",
      "Existing Learner Licence / Old DL (for renewal/upgrade)",
      "Passport-size color photograph and signature scan",
      "Blood group report (self-declaration)"
    ],
    "feesHi": "लर्नर लाइसेंस (प्रति श्रेणी लगभग ₹150 + ₹50 टेस्ट)। स्थायी डीएल (लगभग ₹200 + ₹300 टेस्ट + ₹200 स्मार्ट कार्ड)। सटीक शुल्क सारथी पोर्टल पर देखें।",
    "feesEn": "Learner Licence: approx ₹150 + ₹50 test per class. Permanent DL: approx ₹200 + ₹300 test + ₹200 smart card. Check Sarathi portal for exact fees.",
    "timelineHi": "लर्नर लाइसेंस: टेस्ट पास करने के तुरंत बाद। स्थायी डीएल: ड्राइविंग टेस्ट पास करने के 7-15 दिन के भीतर स्पीड पोस्ट से।",
    "timelineEn": "Learner Licence: Instant upon passing online test. Permanent DL: Dispatched within 7-15 days after passing driving test.",
    "officialLinks": [
      {
        "labelEn": "Sarathi Parivahan Official Portal",
        "labelHi": "सारथी परिवहन आधिकारिक पोर्टल",
        "url": "https://sarathi.parivahan.gov.in"
      },
      {
        "labelEn": "Parivahan Sewa Main Portal",
        "labelHi": "परिवहन सेवा मुख्य वेबसाइट",
        "url": "https://parivahan.gov.in"
      },
      {
        "labelEn": "UP Transport Department",
        "labelHi": "उप्र परिवहन विभाग",
        "url": "http://uptransport.upsdc.gov.in"
      }
    ],
    "officeHi": "संबंधित जिले का संभागीय / सहायक संभागीय परिवहन कार्यालय (RTO / ARTO - जैसे गाजियाबाद, हापुड़, मेरठ, बुलंदशहर, नोएडा)",
    "officeEn": "Regional Transport Office (RTO / ARTO) of district (Ghaziabad, Hapur, Meerut, Bulandshahr, Noida), or automated test track",
    "helpline": "0120-4925505 (MoRTH Helpdesk) / helpdesk-sarathi@gov.in",
    "lastUpdated": "2026-10",
    "about": "सड़क परिवहन एवं राजमार्ग मंत्रालय (MoRTH) तथा उप्र परिवहन विभाग द्वारा जारी वैध वाहन चालक अनुमति पत्र। ट्रैक्टर, कृषि मशीनरी, दोपहिया व चारपहिया वाहन चलाने हेतु कानूनी दस्तावेज।",
    "newSteps": [
      "सारथी परिवहन की आधिकारिक वेबसाइट sarathi.parivahan.gov.in पर जाएं और राज्य 'Uttar Pradesh' चुनें।",
      "'Apply for Learner Licence' विकल्प चुनें और आधार प्रमाणीकरण द्वारा घर बैठे ऑनलाइन टेस्ट का विकल्प चुनें।",
      "व्यक्तिगत विवरण भरें, वाहन श्रेणी (जैसे MCWG - बाइक, LMV - कार/ट्रैक्टर) चुनें और ऑनलाइन टेस्ट फीस का भुगतान करें।",
      "सड़क सुरक्षा का ऑनलाइन ट्यूटोरियल देखें और 15 प्रश्नों का ऑनलाइन कंप्यूटर टेस्ट पास करें। टेस्ट पास करते ही लर्नर लाइसेंस तुरंत डाउनलोड हो जाएगा।",
      "लर्नर लाइसेंस जारी होने के 30 दिन बाद और 6 महीने के भीतर 'Apply for Driving Licence' चुनकर आरटीओ (RTO) में ड्राइविंग टेस्ट हेतु स्लॉट बुक करें और टेस्ट पास करके पक्का लाइसेंस प्राप्त करें।"
    ],
    "updateSteps": [
      "लाइसेंस नवीनीकरण (Renewal), पता बदलने या डुप्लीकेट डीएल हेतु sarathi.parivahan.gov.in पर 'Apply for DL Services' चुनें।",
      "अपना ड्राइविंग लाइसेंस नंबर और जन्मतिथि दर्ज करें।",
      "वांछित सेवा (जैसे नवीनीकरण, पता परिवर्तन या मोबाइल नंबर अपडेट) का चयन करें।",
      "यदि आवश्यक हो तो फॉर्म 1A (मेडिकल सर्टिफिकेट - 40 वर्ष से अधिक आयु या कमर्शियल हेतु) और नया पता प्रमाण अपलोड करें।",
      "शुल्क का ऑनलाइन भुगतान करें। आरटीओ द्वारा अनुमोदन के बाद नया स्मार्ट कार्ड डीएल स्पीड पोस्ट से घर आ जाएगा।"
    ],
    "requiredDocs": [
      "आधार कार्ड (पहचान व स्थायी पते का प्रमाण)",
      "आयु प्रमाण पत्र (10वीं मार्कशीट, जन्म प्रमाण पत्र)",
      "पासपोर्ट साइज रंगीन फोटो एवं हस्ताक्षर",
      "फॉर्म 1 (स्व-घोषणा) एवं फॉर्म 1A मेडिकल फिटनेस (यदि लागू हो)",
      "लर्नर लाइसेंस (स्थायी डीएल आवेदन हेतु)"
    ],
    "fees": "लर्नर लाइसेंस (प्रति श्रेणी लगभग ₹150 + ₹50 टेस्ट)। स्थायी डीएल (लगभग ₹200 + ₹300 टेस्ट + ₹200 स्मार्ट कार्ड)। सटीक शुल्क सारथी पोर्टल पर देखें।",
    "timeline": "लर्नर लाइसेंस: टेस्ट पास करने के तुरंत बाद। स्थायी डीएल: ड्राइविंग टेस्ट पास करने के 7-15 दिन के भीतर स्पीड पोस्ट से।",
    "office": "संबंधित जिले का संभागीय / सहायक संभागीय परिवहन कार्यालय (RTO / ARTO - जैसे गाजियाबाद, हापुड़, मेरठ, बुलंदशहर, नोएडा)"
  },
  {
    "id": "parivar-register",
    "category": "pehchan",
    "titleHi": "परिवार रजिस्टर की नकल (Parivar Register Nakal)",
    "titleEn": "Parivar Register Nakal (UP Panchayati Raj)",
    "aboutHi": "उत्तर प्रदेश पंचायती राज विभाग द्वारा ग्राम पंचायत स्तर पर संधारित कुटुंब रजिस्टर की आधिकारिक प्रति। यह ग्रामीण क्षेत्रों में परिवार के सदस्यों की संख्या, आयु, वैवाहिक स्थिति और पैतृक संबंध प्रमाणित करने का सर्वमान्य कानूनी दस्तावेज है।",
    "aboutEn": "Certified extract of the Kutumb Register maintained at the Gram Panchayat level by the UP Panchayati Raj Department. Standard legal proof of family members, age, marital status, and ancestry in rural UP.",
    "youtubeId": "",
    "newStepsHi": [
      "उत्तर प्रदेश के ई-डिस्ट्रिक्ट पोर्टल (edistrict.up.gov.in) पर 'eSathi UP' नागरिक लॉगिन या नजदीकी जन सेवा केंद्र (CSC) से आवेदन करें, अथवा ग्राम पंचायत सचिव (VDO) से संपर्क करें।",
      "आवेदन पत्र में ग्राम पंचायत, विकास खंड (Block), तहसील और जिले का सही नाम दर्ज करें।",
      "परिवार के मुखिया का नाम, मकान नंबर और रजिस्टर में दर्ज पहचान का संक्षिप्त विवरण दें।",
      "निर्धारित सरकारी आवेदन शुल्क (e-District पर ₹15 से ₹30) का ऑनलाइन भुगतान करें।",
      "आवेदन ग्राम पंचायत अधिकारी (VDO) के पास सत्यापन हेतु जाएगा। डिजिटल रूप से हस्ताक्षरित नकल 7 से 15 दिनों में ई-डिस्ट्रिक्ट पोर्टल से डाउनलोड करें।"
    ],
    "newStepsEn": [
      "Apply via e-District UP (edistrict.up.gov.in) through 'eSathi UP' citizen login, nearest CSC, or contact your Gram Panchayat Secretary (VDO).",
      "Enter your Gram Panchayat, Development Block, Tehsil, and District accurately.",
      "Provide head of household name, house number, and existing register reference details.",
      "Pay the official application fee (₹15 to ₹30 on e-District) online.",
      "The application is routed to the Village Development Officer (VDO) for verification. Download the digitally signed copy within 7-15 days."
    ],
    "updateStepsHi": [
      "परिवार रजिस्टर में नया नाम जोड़ने (विवाह या जन्म के कारण) अथवा नाम संशोधन या विलोपन (मृत्यु के उपरांत) के लिए ग्राम पंचायत सचिव (VDO) को सादे कागज पर लिखित प्रार्थना पत्र दें।",
      "जन्म प्रमाण पत्र, विवाह प्रमाण पत्र, या मृत्यु प्रमाण पत्र की स्वप्रमाणित प्रति संलग्न करें।",
      "संबंधित ग्राम प्रधान से सत्यापन कराएं और ग्राम सभा की अगली खुली बैठक में प्रस्तुत करवाएं।",
      "ग्राम पंचायत अधिकारी रजिस्टर के क्रमांक में आवश्यक संशोधन दर्ज करेगा।",
      "संशोधन पूरा होने के बाद ई-डिस्ट्रिक्ट पोर्टल या सचिव से अद्यतन परिवार रजिस्टर नकल प्राप्त करें।"
    ],
    "updateStepsEn": [
      "To add a new member (marriage/birth) or correct/delete a name (death), submit a written application to the Gram Panchayat Secretary (VDO).",
      "Attach self-attested copies of birth certificate, marriage certificate, or death certificate.",
      "Get the application attested by the Gram Pradhan and presented in the Gram Sabha open meeting.",
      "The Gram Panchayat Officer records the required amendments in the register serials.",
      "After update, download the revised Parivar Register Nakal from the e-District portal or collect from the secretary."
    ],
    "requiredDocsHi": [
      "आवेदक का आधार कार्ड",
      "निवास का प्रमाण (बिजली बिल, राशन कार्ड या ग्राम प्रधान द्वारा जारी प्रमाणपत्र)",
      "संशोधन हेतु: बच्चे का जन्म प्रमाण पत्र / बहू का विवाह प्रमाण पत्र एवं मायके का अनापत्ति प्रमाण पत्र (NOC)",
      "नाम विलोपन हेतु: नगर निगम / ग्राम पंचायत द्वारा जारी मूल मृत्यु प्रमाण पत्र"
    ],
    "requiredDocsEn": [
      "Applicant's Aadhaar Card",
      "Address Proof (electricity bill, ration card, or Pradhan certificate)",
      "For amendments: Child birth certificate / daughter-in-law marriage certificate & parental NOC",
      "For deletion: Official death certificate issued by Nagar Nigam or Gram Panchayat"
    ],
    "feesHi": "ई-डिस्ट्रिक्ट पोर्टल / ई-साथी शुल्क: लगभग ₹15 से ₹30 (CSC अतिरिक्त सेवा शुल्क ₹20-30 ले सकता है)।",
    "feesEn": "e-District / eSathi fee: approx ₹15 to ₹30 (CSC may charge additional service fee of ₹20-30).",
    "timelineHi": "ग्राम पंचायत सचिव सत्यापन के उपरांत 7 से 15 कार्य दिवस।",
    "timelineEn": "7 to 15 working days following Gram Panchayat Secretary verification.",
    "officialLinks": [
      {
        "labelEn": "UP e-District Official Portal",
        "labelHi": "उप्र ई-डिस्ट्रिक्ट आधिकारिक पोर्टल",
        "url": "https://edistrict.up.gov.in"
      },
      {
        "labelEn": "eSathi UP Citizen Portal",
        "labelHi": "ई-साथी उप्र नागरिक पोर्टल",
        "url": "https://esathi.up.gov.in"
      },
      {
        "labelEn": "UP Panchayati Raj Vibhag",
        "labelHi": "उप्र पंचायती राज विभाग",
        "url": "https://panchayatiraj.up.nic.in"
      }
    ],
    "officeHi": "ग्राम पंचायत अधिकारी (पंचायत सचिव / VDO), ग्राम सचिवालय, खंड विकास अधिकारी (BDO) कार्यालय, या जन सेवा केंद्र (CSC)",
    "officeEn": "Village Development Officer (VDO / Secretary), Gram Panchayat Bhawan, Block Development Office (BDO), or CSC",
    "helpline": "0522-2304706 (ई-डिस्ट्रिक्ट हेल्पलाइन) / 1076 (CM Helpline)",
    "lastUpdated": "2026-10",
    "about": "उत्तर प्रदेश पंचायती राज विभाग द्वारा ग्राम पंचायत स्तर पर संधारित कुटुंब रजिस्टर की आधिकारिक प्रति। यह ग्रामीण क्षेत्रों में परिवार के सदस्यों की संख्या, आयु, वैवाहिक स्थिति और पैतृक संबंध प्रमाणित करने का सर्वमान्य कानूनी दस्तावेज है।",
    "newSteps": [
      "उत्तर प्रदेश के ई-डिस्ट्रिक्ट पोर्टल (edistrict.up.gov.in) पर 'eSathi UP' नागरिक लॉगिन या नजदीकी जन सेवा केंद्र (CSC) से आवेदन करें, अथवा ग्राम पंचायत सचिव (VDO) से संपर्क करें।",
      "आवेदन पत्र में ग्राम पंचायत, विकास खंड (Block), तहसील और जिले का सही नाम दर्ज करें।",
      "परिवार के मुखिया का नाम, मकान नंबर और रजिस्टर में दर्ज पहचान का संक्षिप्त विवरण दें।",
      "निर्धारित सरकारी आवेदन शुल्क (e-District पर ₹15 से ₹30) का ऑनलाइन भुगतान करें।",
      "आवेदन ग्राम पंचायत अधिकारी (VDO) के पास सत्यापन हेतु जाएगा। डिजिटल रूप से हस्ताक्षरित नकल 7 से 15 दिनों में ई-डिस्ट्रिक्ट पोर्टल से डाउनलोड करें।"
    ],
    "updateSteps": [
      "परिवार रजिस्टर में नया नाम जोड़ने (विवाह या जन्म के कारण) अथवा नाम संशोधन या विलोपन (मृत्यु के उपरांत) के लिए ग्राम पंचायत सचिव (VDO) को सादे कागज पर लिखित प्रार्थना पत्र दें।",
      "जन्म प्रमाण पत्र, विवाह प्रमाण पत्र, या मृत्यु प्रमाण पत्र की स्वप्रमाणित प्रति संलग्न करें।",
      "संबंधित ग्राम प्रधान से सत्यापन कराएं और ग्राम सभा की अगली खुली बैठक में प्रस्तुत करवाएं।",
      "ग्राम पंचायत अधिकारी रजिस्टर के क्रमांक में आवश्यक संशोधन दर्ज करेगा।",
      "संशोधन पूरा होने के बाद ई-डिस्ट्रिक्ट पोर्टल या सचिव से अद्यतन परिवार रजिस्टर नकल प्राप्त करें।"
    ],
    "requiredDocs": [
      "आवेदक का आधार कार्ड",
      "निवास का प्रमाण (बिजली बिल, राशन कार्ड या ग्राम प्रधान द्वारा जारी प्रमाणपत्र)",
      "संशोधन हेतु: बच्चे का जन्म प्रमाण पत्र / बहू का विवाह प्रमाण पत्र एवं मायके का अनापत्ति प्रमाण पत्र (NOC)",
      "नाम विलोपन हेतु: नगर निगम / ग्राम पंचायत द्वारा जारी मूल मृत्यु प्रमाण पत्र"
    ],
    "fees": "ई-डिस्ट्रिक्ट पोर्टल / ई-साथी शुल्क: लगभग ₹15 से ₹30 (CSC अतिरिक्त सेवा शुल्क ₹20-30 ले सकता है)।",
    "timeline": "ग्राम पंचायत सचिव सत्यापन के उपरांत 7 से 15 कार्य दिवस।",
    "office": "ग्राम पंचायत अधिकारी (पंचायत सचिव / VDO), ग्राम सचिवालय, खंड विकास अधिकारी (BDO) कार्यालय, या जन सेवा केंद्र (CSC)"
  },
  {
    "id": "bhulekh-khatauni",
    "category": "zameen",
    "titleHi": "भूलेख खतौनी / खसरा नकल (उ.प्र. राजस्व परिषद)",
    "titleEn": "UP Bhulekh Khatauni (Land Record)",
    "aboutHi": "उत्तर प्रदेश राजस्व परिषद द्वारा कंप्यूटरीकृत कृषि भूमि अभिलेख (ROR)। इसमें खेत के खातेदार का नाम, गाटा संख्या, रकबा (क्षेत्रफल) और बंधक/ऋण आदि की सटीक विधिक जानकारी दर्ज होती है।",
    "aboutEn": "Computerized agricultural land record of rights (ROR) issued by the UP Board of Revenue. Contains legally binding details of landholder names, Khasra/Gata numbers, land area (in hectares), and mortgage/lien records.",
    "youtubeId": "",
    "newStepsHi": [
      "उप्र भूलेख की आधिकारिक वेबसाइट upbhulekh.gov.in पर जाएं।",
      "होमपेज पर 'खतौनी (अधिकार अभिलेख) की नकल देखें' विकल्प पर क्लिक करें और कैप्चा कोड भरें।",
      "अपना जिला (जैसे हापुड़, गाजियाबाद, मेरठ, बुलंदशहर, गौतम बुद्ध नगर), तहसील और ग्राम चुनें।",
      "खसरा/गाटा संख्या, खाता संख्या, या खातेदार के नाम से अपनी ज़मीन का रिकॉर्ड खोजें।",
      "कंप्यूटरीकृत खतौनी स्क्रीन पर दिखाई देगी। कानूनी/बैंक कार्यों के लिए डिजिटल रूप से प्रमाणित (e-District हस्ताक्षरित) नकल जन सेवा केंद्र या तहसील से प्राप्त करें।"
    ],
    "newStepsEn": [
      "Visit the official UP Bhulekh portal at upbhulekh.gov.in.",
      "Click 'View Khatauni (Record of Rights) Copy' on the homepage and enter the captcha code.",
      "Select your District (e.g. Hapur, Ghaziabad, Meerut, Bulandshahr, Gautam Buddha Nagar), Tehsil, and Village.",
      "Search your farmland record by Khasra/Gata number, Khata number, or landholder name.",
      "View the computerized Khatauni on screen. For legal/banking use, obtain a digitally certified copy from a CSC or Tehsil."
    ],
    "updateStepsHi": [
      "खतौनी में नाम सुधारने, गाटा त्रुटि या रकबा दुरुस्ती के लिए उप्र राजस्व संहिता की धारा 38 के तहत उप-जिलाधिकारी (SDM) / तहसीलदार न्यायालय में वाद दायर करें।",
      "आवेदन के साथ वर्तमान खतौनी, पूर्व अभिलेख और क्षेत्रीय लेखपाल की स्थलीय आख्या संलग्न करें।",
      "राजस्व निरीक्षक (RI) और तहसीलदार की संस्तुति के बाद न्यायालय द्वारा आदेश पारित किया जाता है।",
      "न्यायालय आदेश के आधार पर रजिस्ट्रार कानूनगो (RK) द्वारा भूलेख सॉफ्टवेयर में रिकॉर्ड में दर्ज होना (Amaldaramad) की प्रक्रिया पूरी की जाती है।",
      "रिकॉर्ड में दर्ज होना (Amaldaramad) पूरा होने के बाद upbhulekh.gov.in पर अद्यतन खतौनी की प्रति चेक करें।"
    ],
    "updateStepsEn": [
      "To correct landholder names, Gata discrepancies, or area errors, file a case under Section 38 of the UP Revenue Code before the SDM / Tehsildar Court.",
      "Attach current Khatauni copy, prior revenue records, and the local Lekhpal's field inspection report.",
      "Following recommendations by the Revenue Inspector (RI) and Tehsildar, an official court order is passed.",
      "Based on the court order, the Registrar Kanungo (RK) completes the Amaldaramad (record update) in the Bhulekh software.",
      "Verify the updated Khatauni record online at upbhulekh.gov.in after record entry is completed."
    ],
    "requiredDocsHi": [
      "खातेदार का आधार कार्ड",
      "वर्तमान खतौनी की प्रति / पुराना खाता नंबर",
      "संशोधन हेतु: रजिस्ट्री की प्रमाणित प्रति या पूर्व खतौनी नकल",
      "क्षेत्रीय लेखपाल की जांच रिपोर्ट (विवाद निवारण हेतु)"
    ],
    "requiredDocsEn": [
      "Landholder's Aadhaar Card",
      "Current Khatauni copy / prior Khata number",
      "For correction: Certified deed copy or previous Khatauni records",
      "Field inquiry report from local Lekhpal"
    ],
    "feesHi": "वेबसाइट पर सामान्य दृश्य: पूर्णतः निःशुल्क। तहसील / CSC प्रमाणित डिजिटल नकल: ₹15 से ₹30।",
    "feesEn": "Online viewing: completely free. Certified digital copy from Tehsil / CSC: ₹15 to ₹30.",
    "timelineHi": "ऑनलाइन दर्शन: तुरंत। कानूनी शुद्धिकरण वाद: न्यायालय प्रक्रिया अनुसार 30 से 90 दिन।",
    "timelineEn": "Online viewing: Instant. Legal correction proceedings: 30 to 90 days as per court process.",
    "officialLinks": [
      {
        "labelEn": "UP Bhulekh Official Portal",
        "labelHi": "उप्र भूलेख आधिकारिक पोर्टल",
        "url": "https://upbhulekh.gov.in"
      },
      {
        "labelEn": "UP Board of Revenue",
        "labelHi": "उप्र राजस्व परिषद",
        "url": "https://bor.up.nic.in"
      }
    ],
    "officeHi": "संबंधित तहसील कार्यालय (रजिस्ट्रार कानूनगो कक्ष / तहसीलदार), क्षेत्रीय लेखपाल, या जन सेवा केंद्र (CSC)",
    "officeEn": "Tehsil Office (Registrar Kanungo room / Tehsildar), local Lekhpal, or Common Service Centre (CSC)",
    "helpline": "0522-2217145 (राजस्व परिषद उ.प्र.) / 1076 (CM Helpline)",
    "lastUpdated": "2026-10",
    "about": "उत्तर प्रदेश राजस्व परिषद द्वारा कंप्यूटरीकृत कृषि भूमि अभिलेख (ROR)। इसमें खेत के खातेदार का नाम, गाटा संख्या, रकबा (क्षेत्रफल) और बंधक/ऋण आदि की सटीक विधिक जानकारी दर्ज होती है।",
    "newSteps": [
      "उप्र भूलेख की आधिकारिक वेबसाइट upbhulekh.gov.in पर जाएं।",
      "होमपेज पर 'खतौनी (अधिकार अभिलेख) की नकल देखें' विकल्प पर क्लिक करें और कैप्चा कोड भरें।",
      "अपना जिला (जैसे हापुड़, गाजियाबाद, मेरठ, बुलंदशहर, गौतम बुद्ध नगर), तहसील और ग्राम चुनें।",
      "खसरा/गाटा संख्या, खाता संख्या, या खातेदार के नाम से अपनी ज़मीन का रिकॉर्ड खोजें।",
      "कंप्यूटरीकृत खतौनी स्क्रीन पर दिखाई देगी। कानूनी/बैंक कार्यों के लिए डिजिटल रूप से प्रमाणित (e-District हस्ताक्षरित) नकल जन सेवा केंद्र या तहसील से प्राप्त करें।"
    ],
    "updateSteps": [
      "खतौनी में नाम सुधारने, गाटा त्रुटि या रकबा दुरुस्ती के लिए उप्र राजस्व संहिता की धारा 38 के तहत उप-जिलाधिकारी (SDM) / तहसीलदार न्यायालय में वाद दायर करें।",
      "आवेदन के साथ वर्तमान खतौनी, पूर्व अभिलेख और क्षेत्रीय लेखपाल की स्थलीय आख्या संलग्न करें।",
      "राजस्व निरीक्षक (RI) और तहसीलदार की संस्तुति के बाद न्यायालय द्वारा आदेश पारित किया जाता है।",
      "न्यायालय आदेश के आधार पर रजिस्ट्रार कानूनगो (RK) द्वारा भूलेख सॉफ्टवेयर में रिकॉर्ड में दर्ज होना (Amaldaramad) की प्रक्रिया पूरी की जाती है।",
      "रिकॉर्ड में दर्ज होना (Amaldaramad) पूरा होने के बाद upbhulekh.gov.in पर अद्यतन खतौनी की प्रति चेक करें।"
    ],
    "requiredDocs": [
      "खातेदार का आधार कार्ड",
      "वर्तमान खतौनी की प्रति / पुराना खाता नंबर",
      "संशोधन हेतु: रजिस्ट्री की प्रमाणित प्रति या पूर्व खतौनी नकल",
      "क्षेत्रीय लेखपाल की जांच रिपोर्ट (विवाद निवारण हेतु)"
    ],
    "fees": "वेबसाइट पर सामान्य दृश्य: पूर्णतः निःशुल्क। तहसील / CSC प्रमाणित डिजिटल नकल: ₹15 से ₹30।",
    "timeline": "ऑनलाइन दर्शन: तुरंत। कानूनी शुद्धिकरण वाद: न्यायालय प्रक्रिया अनुसार 30 से 90 दिन।",
    "office": "संबंधित तहसील कार्यालय (रजिस्ट्रार कानूनगो कक्ष / तहसीलदार), क्षेत्रीय लेखपाल, या जन सेवा केंद्र (CSC)"
  },
  {
    "id": "varisan-dakhil-kharij",
    "category": "zameen",
    "titleHi": "वरासत / फौती नामान्तरण (उत्तराधिकार पंजीकरण)",
    "titleEn": "Varisan / Land Record Update (UP Revenue)",
    "aboutHi": "भूमि स्वामी (खातेदार) की मृत्यु के उपरांत कृषि भूमि का रिकॉर्ड में सुधार (Land Record Update) कराने की अनिवार्य प्रक्रिया। उप्र सरकार द्वारा इसे पूरी तरह ऑनलाइन और समयबद्ध किया गया है।",
    "aboutEn": "Mandatory procedure to update agricultural land records (Land Record Update) in favor of legal heirs (sons, daughters, spouse) upon the demise of a landholder. Standardized and time-bound online by the UP Government.",
    "youtubeId": "",
    "newStepsHi": [
      "राजस्व परिषद के वरासत पोर्टल vaad.up.nic.in/online_varisan/ पर जाएं।",
      "अपना मोबाइल नंबर दर्ज करके ओटीपी से लॉगिन करें और 'नवीन वरासत आवेदन (प्रपत्र 1)' चुनें।",
      "मृतक खातेदार का विवरण, मृत्यु तिथि, जिला, तहसील, परगना और ग्राम का चयन करें।",
      "मृतक के नाम दर्ज सभी गाटा संख्या और क्षेत्रफल भूलेख से फेच करके चुनें।",
      "सभी कानूनी वारिसों (पुत्र, पुत्री, विधवा आदि) के नाम, संबंध, आधार नंबर दर्ज करें और मृत्यु प्रमाण पत्र अपलोड करके फाइनल सबमिट करें।"
    ],
    "newStepsEn": [
      "Visit the UP Board of Revenue Varisan portal at vaad.up.nic.in/online_varisan/.",
      "Log in with mobile number and OTP, then select 'New Varisan Application (Form 1)'.",
      "Enter deceased landholder details, date of death, district, tehsil, pargana, and village.",
      "Select and fetch all Gata numbers and land areas registered in the deceased person's name from Bhulekh.",
      "Enter details of all legal heirs (names, relations, Aadhaar numbers), upload the death certificate, and submit."
    ],
    "updateStepsHi": [
      "यदि वरासत दर्ज होने में कोई वारिस छूट गया हो या नाम में त्रुटि हो, तो तहसीलदार न्यायालय में आपत्ति / पुनर्विचार प्रार्थना पत्र प्रस्तुत करें।",
      "आवेदन के साथ कुटुंब रजिस्टर नकल और सभी वारिसों का शपथ पत्र संलग्न करें।",
      "क्षेत्रीय लेखपाल द्वारा पुनः स्थलीय जांच की जाएगी और ग्राम प्रधान व ग्रामीणों के बयान दर्ज होंगे।",
      "तहसीलदार द्वारा गुण-दोष के आधार पर संशोधित नामान्तरण आदेश जारी किया जाएगा।",
      "आदेश के बाद राजस्व अभिलेखों में संशोधित रिकॉर्ड में दर्ज होना (Amaldaramad) कर दिया जाएगा।"
    ],
    "updateStepsEn": [
      "If any legal heir was omitted or a name is incorrect, file an objection/review petition before the Tehsildar Court.",
      "Attach Parivar Register extract and notarized affidavits from all legal heirs.",
      "The local Lekhpal conducts fresh field verification and records statements from the Pradhan and villagers.",
      "The Tehsildar issues a revised mutation order based on merit.",
      "The revised order is entered into the revenue records (Amaldaramad)."
    ],
    "requiredDocsHi": [
      "मृतक भूमि स्वामी का मूल मृत्यु प्रमाण पत्र",
      "ग्राम पंचायत / नगर पालिका द्वारा जारी परिवार रजिस्टर (कुटुंब रजिस्टर) नकल",
      "सभी वैध वारिसों के आधार कार्ड",
      "मृतक खातेदार की वर्तमान खतौनी नकल",
      "वारिसों का नोटरी शपथ पत्र (स्व-घोषणा)"
    ],
    "requiredDocsEn": [
      "Original death certificate of deceased landholder",
      "Certified Parivar Register (Kutumb Register) extract from Gram Panchayat / Nagar Palika",
      "Aadhaar cards of all legal heirs",
      "Current Khatauni copy of the deceased landholder",
      "Notarized affidavit of self-declaration by heirs"
    ],
    "feesHi": "अविवादित वरासत का ऑनलाइन आवेदन निःशुल्क है (CSC ऑपरेटर शुल्क ₹30-50 ले सकता है)।",
    "feesEn": "Online application for undisputed succession is free (CSC operator fee of ₹30-50 may apply).",
    "timelineHi": "अविवादित वरासत: लेखपाल जांच उपरांत 45 कार्य दिवस के भीतर खतौनी में नाम दर्ज।",
    "timelineEn": "Undisputed succession: Land records updated within 45 working days following Lekhpal verification.",
    "officialLinks": [
      {
        "labelEn": "UP Online Varisan Portal",
        "labelHi": "उप्र ऑनलाइन वरासत पोर्टल",
        "url": "https://vaad.up.nic.in"
      },
      {
        "labelEn": "UP Bhulekh Portal",
        "labelHi": "उप्र भूलेख पोर्टल",
        "url": "https://upbhulekh.gov.in"
      }
    ],
    "officeHi": "क्षेत्रीय लेखपाल, राजस्व निरीक्षक (RI), संबंधित तहसील में तहसीलदार न्यायालय, या CSC केंद्र",
    "officeEn": "Local Lekhpal, Revenue Inspector (RI), Tehsildar Court at Tehsil, or CSC center",
    "helpline": "1076 (मुख्यमंत्री हेल्पलाइन उत्तर प्रदेश)",
    "lastUpdated": "2026-10",
    "about": "भूमि स्वामी (खातेदार) की मृत्यु के उपरांत कृषि भूमि का रिकॉर्ड में सुधार (Land Record Update) कराने की अनिवार्य प्रक्रिया। उप्र सरकार द्वारा इसे पूरी तरह ऑनलाइन और समयबद्ध किया गया है।",
    "newSteps": [
      "राजस्व परिषद के वरासत पोर्टल vaad.up.nic.in/online_varisan/ पर जाएं।",
      "अपना मोबाइल नंबर दर्ज करके ओटीपी से लॉगिन करें और 'नवीन वरासत आवेदन (प्रपत्र 1)' चुनें।",
      "मृतक खातेदार का विवरण, मृत्यु तिथि, जिला, तहसील, परगना और ग्राम का चयन करें।",
      "मृतक के नाम दर्ज सभी गाटा संख्या और क्षेत्रफल भूलेख से फेच करके चुनें।",
      "सभी कानूनी वारिसों (पुत्र, पुत्री, विधवा आदि) के नाम, संबंध, आधार नंबर दर्ज करें और मृत्यु प्रमाण पत्र अपलोड करके फाइनल सबमिट करें।"
    ],
    "updateSteps": [
      "यदि वरासत दर्ज होने में कोई वारिस छूट गया हो या नाम में त्रुटि हो, तो तहसीलदार न्यायालय में आपत्ति / पुनर्विचार प्रार्थना पत्र प्रस्तुत करें।",
      "आवेदन के साथ कुटुंब रजिस्टर नकल और सभी वारिसों का शपथ पत्र संलग्न करें।",
      "क्षेत्रीय लेखपाल द्वारा पुनः स्थलीय जांच की जाएगी और ग्राम प्रधान व ग्रामीणों के बयान दर्ज होंगे।",
      "तहसीलदार द्वारा गुण-दोष के आधार पर संशोधित नामान्तरण आदेश जारी किया जाएगा।",
      "आदेश के बाद राजस्व अभिलेखों में संशोधित रिकॉर्ड में दर्ज होना (Amaldaramad) कर दिया जाएगा।"
    ],
    "requiredDocs": [
      "मृतक भूमि स्वामी का मूल मृत्यु प्रमाण पत्र",
      "ग्राम पंचायत / नगर पालिका द्वारा जारी परिवार रजिस्टर (कुटुंब रजिस्टर) नकल",
      "सभी वैध वारिसों के आधार कार्ड",
      "मृतक खातेदार की वर्तमान खतौनी नकल",
      "वारिसों का नोटरी शपथ पत्र (स्व-घोषणा)"
    ],
    "fees": "अविवादित वरासत का ऑनलाइन आवेदन निःशुल्क है (CSC ऑपरेटर शुल्क ₹30-50 ले सकता है)।",
    "timeline": "अविवादित वरासत: लेखपाल जांच उपरांत 45 कार्य दिवस के भीतर खतौनी में नाम दर्ज।",
    "office": "क्षेत्रीय लेखपाल, राजस्व निरीक्षक (RI), संबंधित तहसील में तहसीलदार न्यायालय, या CSC केंद्र"
  },
  {
    "id": "pm-kisan",
    "category": "kisan",
    "titleHi": "पीएम किसान सम्मान निधि (रजिस्ट्रेशन एवं eKYC)",
    "titleEn": "PM Kisan Samman Nidhi (eKYC & Status)",
    "aboutHi": "केंद्र सरकार की फ्लैगशिप योजना जिसके अंतर्गत पात्र किसान परिवारों को प्रतिवर्ष ₹6,000 की आर्थिक सहायता ₹2,000 की तीन समान किस्तों में सीधे आधार लिंक बैंक खाते (DBT) में दी जाती है।",
    "aboutEn": "Flagship Central Government welfare scheme providing ₹6,000 annual direct income support to eligible farmer families in three equal installments of ₹2,000 directly via DBT into Aadhaar-seeded bank accounts.",
    "youtubeId": "",
    "newStepsHi": [
      "आधिकारिक पोर्टल pmkisan.gov.in पर जाएं और 'New Farmer Registration' पर क्लिक करें।",
      "ग्रामीण किसान (Rural Farmer) चुनें, आधार नंबर, सक्रिय मोबाइल नंबर दर्ज करें और राज्य 'Uttar Pradesh' चुनें।",
      "मोबाइल पर प्राप्त ओटीपी दर्ज करें और जिला, तहसील, ब्लॉक, ग्राम पंचायत का चयन करें।",
      "भूमि विवरण (खतौनी की खाता संख्या, खसरा/गाटा संख्या, रकबा और भूमि स्वामित्व तिथि) भरें और खतौनी नकल अपलोड करें।",
      "बैंक खाता विवरण दर्ज करें (बैंक खाता एनपीसीआई और आधार से डीबीटी हेतु मैप होना चाहिए) और सबमिट करें। राज्य नोडल अधिकारी सत्यापन के बाद किस्त शुरू होगी।"
    ],
    "newStepsEn": [
      "Visit the official portal at pmkisan.gov.in and click 'New Farmer Registration'.",
      "Select 'Rural Farmer', enter Aadhaar number, active mobile number, and select state 'Uttar Pradesh'.",
      "Enter OTP received on mobile, then select district, tehsil, block, and village panchayat.",
      "Enter land details (Khata number, Khasra/Gata number, area, ownership date) and upload Khatauni copy.",
      "Enter bank account details (Aadhaar-seeded for DBT) and submit. Installments begin after state nodal officer approval."
    ],
    "updateStepsHi": [
      "किस्त रुकने पर pmkisan.gov.in पर 'eKYC' विकल्प पर जाएं और आधार नंबर दर्ज करके ओटीपी से eKYC पूरा करें।",
      "यदि बायोमेट्रिक eKYC करना है तो नजदीकी जन सेवा केंद्र (CSC) पर जाकर फिंगरप्रिंट लगाएं।",
      "नाम या बैंक विवरण में त्रुटि होने पर 'Name Correction as per Aadhaar' या 'Update Farmer Details' विकल्प चुनें।",
      "भूमि सीडिंग (Land Seeding) ठीक कराने हेतु खतौनी की प्रति लेकर उप कृषि निदेशक (AD Agriculture) या ब्लॉक कृषि बीज भंडार पर जाएं।",
      "'Know Your Status' लिंक पर जाकर रजिस्ट्रेशन नंबर से जांचें कि eKYC, भूमि सीडिंग (Land Seeding) और Aadhaar Bank Account तीनों 'YES' हैं या नहीं।"
    ],
    "updateStepsEn": [
      "If installments are paused, visit pmkisan.gov.in, select 'eKYC', and complete OTP-based Aadhaar verification.",
      "For biometric eKYC, visit the nearest CSC kiosk to scan your fingerprint.",
      "To correct name or bank details, use 'Name Correction as per Aadhaar' or 'Update Farmer Details'.",
      "To resolve Land Seeding issues, visit the Block Agriculture Office or Deputy Director Agriculture with Khatauni copies.",
      "Check 'Know Your Status' to ensure eKYC, Land Seeding, and Aadhaar Bank Account all show 'YES'."
    ],
    "requiredDocsHi": [
      "किसान का आधार कार्ड (मोबाइल नंबर से लिंक होना अनिवार्य)",
      "कृषि भूमि की अद्यतन खतौनी (जमीन किसान के नाम दर्ज होनी चाहिए)",
      "आधार से लिंक बैंक खाता पासबुक (NPCI DBT इनेबल्ड)",
      "सक्रिय मोबाइल नंबर",
      "घोषणा पत्र (आयकरदाता या सरकारी सेवा में न होने का)"
    ],
    "requiredDocsEn": [
      "Farmer's Aadhaar Card (linked to mobile number)",
      "Updated Farmland Khatauni (land must be in farmer's name)",
      "Bank passbook linked to Aadhaar (NPCI DBT enabled)",
      "Active mobile number",
      "Self-declaration certificate of eligibility"
    ],
    "feesHi": "पोर्टल पर स्वयं आवेदन/eKYC पूरी तरह निःशुल्क। CSC केंद्र पर बायोमेट्रिक eKYC हेतु ₹15 निर्धारित है।",
    "feesEn": "Self-registration / online eKYC is completely free. Biometric eKYC at CSC centers is ₹15.",
    "timelineHi": "कृषि विभाग एवं राजस्व विभाग के सत्यापन के बाद आगामी किस्त चक्र से लाभ शुरू।",
    "timelineEn": "Benefits start from the next installment cycle following Agriculture & Revenue Dept verification.",
    "officialLinks": [
      {
        "labelEn": "PM Kisan Official Portal",
        "labelHi": "पीएम किसान आधिकारिक पोर्टल",
        "url": "https://pmkisan.gov.in"
      },
      {
        "labelEn": "Ministry of Agriculture",
        "labelHi": "कृषि एवं किसान कल्याण मंत्रालय",
        "url": "https://agricoop.nic.in"
      }
    ],
    "officeHi": "विकास खंड (Block) का राजकीय कृषि बीज भंडार / सहायक विकास अधिकारी (कृषि), जिला उप कृषि निदेशक कार्यालय, या CSC केंद्र",
    "officeEn": "Block Government Agriculture Seed Store / ADO Agriculture, District Deputy Director Agriculture office, or CSC",
    "helpline": "155261 / 011-24300606 (PM Kisan Helpline) / 1800-115-526",
    "lastUpdated": "2026-10",
    "about": "केंद्र सरकार की फ्लैगशिप योजना जिसके अंतर्गत पात्र किसान परिवारों को प्रतिवर्ष ₹6,000 की आर्थिक सहायता ₹2,000 की तीन समान किस्तों में सीधे आधार लिंक बैंक खाते (DBT) में दी जाती है।",
    "newSteps": [
      "आधिकारिक पोर्टल pmkisan.gov.in पर जाएं और 'New Farmer Registration' पर क्लिक करें।",
      "ग्रामीण किसान (Rural Farmer) चुनें, आधार नंबर, सक्रिय मोबाइल नंबर दर्ज करें और राज्य 'Uttar Pradesh' चुनें।",
      "मोबाइल पर प्राप्त ओटीपी दर्ज करें और जिला, तहसील, ब्लॉक, ग्राम पंचायत का चयन करें।",
      "भूमि विवरण (खतौनी की खाता संख्या, खसरा/गाटा संख्या, रकबा और भूमि स्वामित्व तिथि) भरें और खतौनी नकल अपलोड करें।",
      "बैंक खाता विवरण दर्ज करें (बैंक खाता एनपीसीआई और आधार से डीबीटी हेतु मैप होना चाहिए) और सबमिट करें। राज्य नोडल अधिकारी सत्यापन के बाद किस्त शुरू होगी।"
    ],
    "updateSteps": [
      "किस्त रुकने पर pmkisan.gov.in पर 'eKYC' विकल्प पर जाएं और आधार नंबर दर्ज करके ओटीपी से eKYC पूरा करें।",
      "यदि बायोमेट्रिक eKYC करना है तो नजदीकी जन सेवा केंद्र (CSC) पर जाकर फिंगरप्रिंट लगाएं।",
      "नाम या बैंक विवरण में त्रुटि होने पर 'Name Correction as per Aadhaar' या 'Update Farmer Details' विकल्प चुनें।",
      "भूमि सीडिंग (Land Seeding) ठीक कराने हेतु खतौनी की प्रति लेकर उप कृषि निदेशक (AD Agriculture) या ब्लॉक कृषि बीज भंडार पर जाएं।",
      "'Know Your Status' लिंक पर जाकर रजिस्ट्रेशन नंबर से जांचें कि eKYC, भूमि सीडिंग (Land Seeding) और Aadhaar Bank Account तीनों 'YES' हैं या नहीं।"
    ],
    "requiredDocs": [
      "किसान का आधार कार्ड (मोबाइल नंबर से लिंक होना अनिवार्य)",
      "कृषि भूमि की अद्यतन खतौनी (जमीन किसान के नाम दर्ज होनी चाहिए)",
      "आधार से लिंक बैंक खाता पासबुक (NPCI DBT इनेबल्ड)",
      "सक्रिय मोबाइल नंबर",
      "घोषणा पत्र (आयकरदाता या सरकारी सेवा में न होने का)"
    ],
    "fees": "पोर्टल पर स्वयं आवेदन/eKYC पूरी तरह निःशुल्क। CSC केंद्र पर बायोमेट्रिक eKYC हेतु ₹15 निर्धारित है।",
    "timeline": "कृषि विभाग एवं राजस्व विभाग के सत्यापन के बाद आगामी किस्त चक्र से लाभ शुरू।",
    "office": "विकास खंड (Block) का राजकीय कृषि बीज भंडार / सहायक विकास अधिकारी (कृषि), जिला उप कृषि निदेशक कार्यालय, या CSC केंद्र"
  },
  {
    "id": "kisan-credit-card",
    "category": "kisan",
    "titleHi": "किसान क्रेडिट कार्ड (KCC)",
    "titleEn": "Kisan Credit Card (KCC Loan)",
    "aboutHi": "किसानों को फसलों की खेती, खाद-बीज खरीद, कीटनाशक और पशुपालन हेतु रियायती ब्याज दर (समय पर भुगतान पर मात्र 4% प्रभावी ब्याज) पर त्वरित कार्यशील पूंजी ऋण उपलब्ध कराने वाला आधिकारिक कार्ड।",
    "aboutEn": "Official credit card providing quick working capital crop loans to farmers at concessional interest rates (effective 4% on timely repayment) for crop cultivation, fertilizers, seeds, pesticides, and animal husbandry.",
    "youtubeId": "",
    "newStepsHi": [
      "जिस बैंक शाखा में किसान का बचत खाता है वहां जाएं या pmkisan.gov.in अथवा बैंक पोर्टल से KCC सरलीकृत फॉर्म डाउनलोड करें।",
      "फॉर्म में बोई जाने वाली फसलों, भूमि क्षेत्र और ऋण सीमा का विवरण भरें।",
      "नवीनतम खतौनी (तहसीलदार/लेखपाल द्वारा प्रमाणित) और बंधक प्रमाण पत्र (Non-Encumbrance) संलग्न करें।",
      "बैंक अधिकारी जमीन के रकबे और फसल स्केल ऑफ फाइनेंस (Scale of Finance) के अनुसार ऋण सीमा स्वीकृत करेगा।",
      "ऋण स्वीकृति उपरांत बैंक द्वारा KCC चेकबुक और RuPay KCC डेबिट कार्ड जारी किया जाता है।"
    ],
    "newStepsEn": [
      "Visit the bank branch where you have a savings account, or download the simplified KCC form from pmkisan.gov.in.",
      "Fill in crop types, cultivated land area, and requested loan limit.",
      "Attach latest Khatauni (certified by Tehsil/Lekhpal) and Non-Encumbrance certificate.",
      "The bank officer assesses the credit limit based on land area and District Scale of Finance.",
      "Upon sanction, the bank issues a KCC chequebook and RuPay KCC debit card."
    ],
    "updateStepsHi": [
      "ऋण सीमा बढ़ाने (Limit Renewal / Enhancement) के लिए हर 3 साल पर बैंक शाखा में आवेदन करें।",
      "अतिरिक्त ज़मीन खरीदने या फसल चक्र बदलने पर नवीनतम खतौनी प्रस्तुत करें।",
      "पशुपालन (डेयरी/मत्स्य) के लिए अतिरिक्त KCC उप-सीमा जोड़ने हेतु पशुपालन KCC फॉर्म भरें।",
      "यदि RuPay KCC कार्ड खो गया है या खराब हो गया है तो शाखा से डुप्लीकेट कार्ड जारी कराएं।",
      "समय पर ब्याज चुकाकर 3% ब्याज छूट (Interest Subvention) का नियमित लाभ सुनिश्चित करें।"
    ],
    "updateStepsEn": [
      "Apply at the bank branch every 3 years for credit limit renewal or enhancement.",
      "Submit updated Khatauni if you have purchased additional land or modified your cropping pattern.",
      "To add animal husbandry (dairy/fisheries) sub-limits, fill the allied activity KCC application form.",
      "Request a duplicate card from the branch if your RuPay KCC card is lost or damaged.",
      "Ensure timely annual interest repayment to avail the 3% interest subvention benefit."
    ],
    "requiredDocsHi": [
      "आवेदक का आधार कार्ड और पैन कार्ड",
      "नवीनतम भूलेख खतौनी नकल (तहसील द्वारा प्रमाणित)",
      "पटवारी / लेखपाल द्वारा जारी बोई गई फसल की रिपोर्ट (खसरा पड़ताल)",
      "2 पासपोर्ट साइज फोटो",
      "शपथ पत्र कि अन्य किसी बैंक से KCC ऋण नहीं लिया है"
    ],
    "requiredDocsEn": [
      "Applicant's Aadhaar Card and PAN Card",
      "Latest certified Bhulekh Khatauni copy from Tehsil",
      "Crop sowing inspection report (Khasra Girdawari) from Lekhpal",
      "2 passport-size photographs",
      "Affidavit confirming no outstanding KCC loan with any other bank"
    ],
    "feesHi": "₹1.60 लाख तक के ऋण हेतु कोई प्रोसेसिंग फीस, इंस्पेक्शन चार्ज या भूमि बंधक शुल्क नहीं लिया जाता।",
    "feesEn": "No processing fee, inspection fee, or mortgage charge for loans up to ₹1.60 Lakh.",
    "timelineHi": "बैंक द्वारा पूर्ण आवेदन प्राप्त होने के 14 कार्य दिवस के भीतर स्वीकृति।",
    "timelineEn": "Sanction within 14 working days of receiving complete application by the bank.",
    "officialLinks": [
      {
        "labelEn": "Department of Financial Services",
        "labelHi": "वित्तीय सेवाएं विभाग (DFS)",
        "url": "https://financialservices.gov.in"
      },
      {
        "labelEn": "Ministry of Agriculture KCC",
        "labelHi": "कृषि मंत्रालय KCC दिशा-निर्देश",
        "url": "https://agricoop.nic.in"
      },
      {
        "labelEn": "PM Kisan Portal (KCC Section)",
        "labelHi": "पीएम किसान KCC अनुभाग",
        "url": "https://pmkisan.gov.in"
      }
    ],
    "officeHi": "नजदीकी ग्रामीण बैंक (जैसे प्रथमा यूपी ग्रामीण बैंक), राष्ट्रीयकृत बैंक शाखा (SBI, PNB आदि), अथवा जिला सहकारी बैंक (DCB)",
    "officeEn": "Nearest Regional Rural Bank (e.g. Prathama UP Gramin Bank), Nationalized Bank (SBI, PNB, etc.), or District Cooperative Bank (DCB)",
    "helpline": "1800-180-1111 (Kisan Call Centre Toll-Free) / 1800-11-2211",
    "lastUpdated": "2026-10",
    "about": "किसानों को फसलों की खेती, खाद-बीज खरीद, कीटनाशक और पशुपालन हेतु रियायती ब्याज दर (समय पर भुगतान पर मात्र 4% प्रभावी ब्याज) पर त्वरित कार्यशील पूंजी ऋण उपलब्ध कराने वाला आधिकारिक कार्ड।",
    "newSteps": [
      "जिस बैंक शाखा में किसान का बचत खाता है वहां जाएं या pmkisan.gov.in अथवा बैंक पोर्टल से KCC सरलीकृत फॉर्म डाउनलोड करें।",
      "फॉर्म में बोई जाने वाली फसलों, भूमि क्षेत्र और ऋण सीमा का विवरण भरें।",
      "नवीनतम खतौनी (तहसीलदार/लेखपाल द्वारा प्रमाणित) और बंधक प्रमाण पत्र (Non-Encumbrance) संलग्न करें।",
      "बैंक अधिकारी जमीन के रकबे और फसल स्केल ऑफ फाइनेंस (Scale of Finance) के अनुसार ऋण सीमा स्वीकृत करेगा।",
      "ऋण स्वीकृति उपरांत बैंक द्वारा KCC चेकबुक और RuPay KCC डेबिट कार्ड जारी किया जाता है।"
    ],
    "updateSteps": [
      "ऋण सीमा बढ़ाने (Limit Renewal / Enhancement) के लिए हर 3 साल पर बैंक शाखा में आवेदन करें।",
      "अतिरिक्त ज़मीन खरीदने या फसल चक्र बदलने पर नवीनतम खतौनी प्रस्तुत करें।",
      "पशुपालन (डेयरी/मत्स्य) के लिए अतिरिक्त KCC उप-सीमा जोड़ने हेतु पशुपालन KCC फॉर्म भरें।",
      "यदि RuPay KCC कार्ड खो गया है या खराब हो गया है तो शाखा से डुप्लीकेट कार्ड जारी कराएं।",
      "समय पर ब्याज चुकाकर 3% ब्याज छूट (Interest Subvention) का नियमित लाभ सुनिश्चित करें।"
    ],
    "requiredDocs": [
      "आवेदक का आधार कार्ड और पैन कार्ड",
      "नवीनतम भूलेख खतौनी नकल (तहसील द्वारा प्रमाणित)",
      "पटवारी / लेखपाल द्वारा जारी बोई गई फसल की रिपोर्ट (खसरा पड़ताल)",
      "2 पासपोर्ट साइज फोटो",
      "शपथ पत्र कि अन्य किसी बैंक से KCC ऋण नहीं लिया है"
    ],
    "fees": "₹1.60 लाख तक के ऋण हेतु कोई प्रोसेसिंग फीस, इंस्पेक्शन चार्ज या भूमि बंधक शुल्क नहीं लिया जाता।",
    "timeline": "बैंक द्वारा पूर्ण आवेदन प्राप्त होने के 14 कार्य दिवस के भीतर स्वीकृति।",
    "office": "नजदीकी ग्रामीण बैंक (जैसे प्रथमा यूपी ग्रामीण बैंक), राष्ट्रीयकृत बैंक शाखा (SBI, PNB आदि), अथवा जिला सहकारी बैंक (DCB)"
  },
  {
    "id": "fasal-bima",
    "category": "bank",
    "titleHi": "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
    "titleEn": "Pradhan Mantri Fasal Bima Yojana",
    "aboutHi": "प्राकृतिक आपदाओं, सूखा, बाढ़, ओलावृष्टि, कीट रोग और बेमौसम बारिश से फसल नष्ट होने पर किसानों को न्यूनतम प्रीमियम (1.5% से 2%) पर व्यापक वित्तीय सुरक्षा व त्वरित क्षतिपूर्ति देने वाली योजना।",
    "aboutEn": "Flagship crop insurance scheme protecting farmers against crop loss due to natural calamities, drought, floods, hailstorms, pests, and unseasonal rains at minimal premium (1.5% - 2%).",
    "youtubeId": "",
    "newStepsHi": [
      "आधिकारिक पोर्टल pmfby.gov.in पर जाएं अथवा अपनी बैंक शाखा, CSC केंद्र या जिला कृषि कार्यालय से संपर्क करें।",
      "गैर-ऋणी किसान (Non-loanee) खतौनी नकल, बैंक पासबुक, आधार कार्ड और पटवारी द्वारा जारी बुवाई प्रमाण पत्र लेकर अंतिम तिथि (खरीफ 31 जुलाई / रबी 31 दिसंबर) से पूर्व आवेदन करें।",
      "फसल अनुसार निर्धारित अंश प्रीमियम (खरीफ फसलों जैसे धान/बाजरा हेतु 2%, रबी फसलों जैसे गेहूं/सरसों हेतु 1.5%) का भुगतान करें।",
      "बीमा पॉलिसी की रसीद और आवेदन क्रमांक प्राप्त करें।",
      "ऋणी किसानों (KCC धारक) का बीमा संबंधित बैंक शाखा द्वारा स्वचालित रूप से काट लिया जाता है (यदि ऑप्ट-आउट न किया हो)।"
    ],
    "newStepsEn": [
      "Visit the official portal at pmfby.gov.in or apply through your bank branch, CSC center, or District Agriculture Office.",
      "Non-loanee farmers submit Khatauni, bank passbook, Aadhaar, and sowing certificate before cutoff dates (31 July for Kharif, 31 Dec for Rabi).",
      "Pay the subsidized farmer premium (2% for Kharif crops like paddy, 1.5% for Rabi crops like wheat).",
      "Receive the insurance policy certificate and enrollment reference number.",
      "Loanee farmers with active KCC loans are automatically enrolled by their financing bank branch."
    ],
    "updateStepsHi": [
      "फसल क्षति होने की स्थिति में 72 घंटे के भीतर 'Crop Insurance App' अथवा टोल फ्री नंबर 14447 पर आपदा की सूचना दर्ज कराएं।",
      "पॉलिसी नंबर, प्रभावित फसल, नुकसान का कारण और खेत का फोटो विवरण ऐप पर अपलोड करें।",
      "बीमा कंपनी के सर्वेयर और कृषि अधिकारी की संयुक्त टीम 10 दिनों में स्थलीय निरीक्षण करेगी।",
      "बैंक खाता बदलने की स्थिति में पॉलिसी नवीनीकरण से पूर्व अपने बैंक और पोर्टल पर विवरण सही कराएं।",
      "दावा स्वीकृत होने पर मुआवजा राशि सीधे किसान के आधार लिंक बैंक खाते में डीबीटी द्वारा भेजी जाती है।"
    ],
    "updateStepsEn": [
      "In case of localized disaster (hailstorm, waterlogging), report within 72 hours via the 'Crop Insurance App' or helpline 14447.",
      "Provide policy number, affected crop, estimated damage percentage, and GPS photograph.",
      "A joint survey team (Insurance Company + Agriculture Officer) conducts field assessment within 10 days.",
      "To change bank account details, update your profile on the PMFBY portal before policy renewal.",
      "Approved compensation claims are credited directly into your Aadhaar-linked bank account via DBT."
    ],
    "requiredDocsHi": [
      "आधार कार्ड की प्रति",
      "जमीन का मालिकाना हक प्रमाण (खतौनी / भू-अभिलेख प्रति)",
      "क्षेत्रीय लेखपाल या ग्राम प्रधान द्वारा जारी बुवाई प्रमाण पत्र",
      "बैंक खाता पासबुक की प्रति (IFSC और खाता संख्या स्पष्ट हो)",
      "बटाईदार किसान होने पर अनुबंध पत्र / सहमति पत्र"
    ],
    "requiredDocsEn": [
      "Aadhaar Card copy",
      "Landownership proof (Khatauni / Bahi copy)",
      "Crop sowing certificate issued by Lekhpal or Gram Pradhan",
      "Bank passbook copy (with IFSC and account number)",
      "Tenant farmer agreement / rent deed (if applicable)"
    ],
    "feesHi": "किसान अंश: रबी फसलों पर 1.5%, खरीफ फसलों पर 2%, व्यावसायिक/बागवानी फसलों पर 5%। शेष प्रीमियम सरकार वहन करती है।",
    "feesEn": "Farmer share: 1.5% for Rabi, 2% for Kharif, 5% for commercial/horticultural crops. Balance premium subsidized by Govt.",
    "timelineHi": "कटऑफ तिथि तक बुवाई बीमा। फसल नुकसान रिपोर्ट के उपरांत 3 सप्ताह में सर्वे व दावा निस्तारण।",
    "timelineEn": "Enrollment closes per seasonal cutoff. Claim settlement within 3 weeks of survey report.",
    "officialLinks": [
      {
        "labelEn": "PMFBY Official Portal",
        "labelHi": "प्रधानमंत्री फसल बीमा योजना पोर्टल",
        "url": "https://pmfby.gov.in"
      },
      {
        "labelEn": "Ministry of Agriculture PMFBY",
        "labelHi": "कृषि मंत्रालय फसल बीमा प्रभाग",
        "url": "https://agricoop.nic.in"
      }
    ],
    "officeHi": "नजदीकी बैंक शाखा (जहाँ बचत/KCC खाता है), जन सेवा केंद्र (CSC), या जिला कृषि रक्षा अधिकारी कार्यालय",
    "officeEn": "Bank branch where you hold KCC account, CSC center, or District Agriculture Officer / Block Office",
    "helpline": "14447 (Kisan Fasal Bima Toll-Free) / help.agri-insurance@gov.in",
    "lastUpdated": "2026-10",
    "about": "प्राकृतिक आपदाओं, सूखा, बाढ़, ओलावृष्टि, कीट रोग और बेमौसम बारिश से फसल नष्ट होने पर किसानों को न्यूनतम प्रीमियम (1.5% से 2%) पर व्यापक वित्तीय सुरक्षा व त्वरित क्षतिपूर्ति देने वाली योजना।",
    "newSteps": [
      "आधिकारिक पोर्टल pmfby.gov.in पर जाएं अथवा अपनी बैंक शाखा, CSC केंद्र या जिला कृषि कार्यालय से संपर्क करें।",
      "गैर-ऋणी किसान (Non-loanee) खतौनी नकल, बैंक पासबुक, आधार कार्ड और पटवारी द्वारा जारी बुवाई प्रमाण पत्र लेकर अंतिम तिथि (खरीफ 31 जुलाई / रबी 31 दिसंबर) से पूर्व आवेदन करें।",
      "फसल अनुसार निर्धारित अंश प्रीमियम (खरीफ फसलों जैसे धान/बाजरा हेतु 2%, रबी फसलों जैसे गेहूं/सरसों हेतु 1.5%) का भुगतान करें।",
      "बीमा पॉलिसी की रसीद और आवेदन क्रमांक प्राप्त करें।",
      "ऋणी किसानों (KCC धारक) का बीमा संबंधित बैंक शाखा द्वारा स्वचालित रूप से काट लिया जाता है (यदि ऑप्ट-आउट न किया हो)।"
    ],
    "updateSteps": [
      "फसल क्षति होने की स्थिति में 72 घंटे के भीतर 'Crop Insurance App' अथवा टोल फ्री नंबर 14447 पर आपदा की सूचना दर्ज कराएं।",
      "पॉलिसी नंबर, प्रभावित फसल, नुकसान का कारण और खेत का फोटो विवरण ऐप पर अपलोड करें।",
      "बीमा कंपनी के सर्वेयर और कृषि अधिकारी की संयुक्त टीम 10 दिनों में स्थलीय निरीक्षण करेगी।",
      "बैंक खाता बदलने की स्थिति में पॉलिसी नवीनीकरण से पूर्व अपने बैंक और पोर्टल पर विवरण सही कराएं।",
      "दावा स्वीकृत होने पर मुआवजा राशि सीधे किसान के आधार लिंक बैंक खाते में डीबीटी द्वारा भेजी जाती है।"
    ],
    "requiredDocs": [
      "आधार कार्ड की प्रति",
      "जमीन का मालिकाना हक प्रमाण (खतौनी / भू-अभिलेख प्रति)",
      "क्षेत्रीय लेखपाल या ग्राम प्रधान द्वारा जारी बुवाई प्रमाण पत्र",
      "बैंक खाता पासबुक की प्रति (IFSC और खाता संख्या स्पष्ट हो)",
      "बटाईदार किसान होने पर अनुबंध पत्र / सहमति पत्र"
    ],
    "fees": "किसान अंश: रबी फसलों पर 1.5%, खरीफ फसलों पर 2%, व्यावसायिक/बागवानी फसलों पर 5%। शेष प्रीमियम सरकार वहन करती है।",
    "timeline": "कटऑफ तिथि तक बुवाई बीमा। फसल नुकसान रिपोर्ट के उपरांत 3 सप्ताह में सर्वे व दावा निस्तारण।",
    "office": "नजदीकी बैंक शाखा (जहाँ बचत/KCC खाता है), जन सेवा केंद्र (CSC), या जिला कृषि रक्षा अधिकारी कार्यालय"
  },
  {
    "id": "jan-dhan",
    "category": "bank",
    "titleHi": "प्रधानमंत्री जन धन योजना (जीरो बैलेंस बैंक खाता)",
    "titleEn": "PM Jan Dhan Yojana (Zero Balance Account)",
    "aboutHi": "प्रत्येक परिवार के लिए शून्य शेष (Zero Balance) पर खोला जाने वाला बुनियादी बचत बैंक खाता। इसमें निःशुल्क RuPay डेबिट कार्ड, ₹2 लाख का दुर्घटना बीमा और सरकारी योजनाओं की सब्सिडी बिना किसी कटौती के सीधे प्राप्त होती है।",
    "aboutEn": "Zero-balance basic savings bank deposit account for every unbanked household. Includes a free RuPay debit card, ₹2 Lakh accidental insurance cover, and direct transfer of government subsidies without minimum balance penalties.",
    "youtubeId": "",
    "newStepsHi": [
      "किसी भी सरकारी बैंक (जैसे SBI, PNB), क्षेत्रीय ग्रामीण बैंक अथवा बैंक मित्र (Bank Mitra/CSP) केंद्र पर जाएं।",
      "प्रधानमंत्री जन धन योजना (PMJDY) का सरल खाता खोलने का फॉर्म प्राप्त करें।",
      "फॉर्म में नाम, पिता/पति का नाम, जन्मतिथि, ग्राम पंचायत का पता और नामांकित व्यक्ति (Nominee) का विवरण भरें।",
      "आधार कार्ड की स्वप्रमाणित प्रति संलग्न करें।",
      "अंगूठे का निशान या हस्ताक्षर करें। खाता तुरंत खुल जाएगा और पासबुक व RuPay कार्ड प्रदान किया जाएगा।"
    ],
    "newStepsEn": [
      "Visit any commercial bank branch, regional rural bank, or Bank Mitra / Customer Service Point (CSP).",
      "Fill out the simplified PMJDY account opening form.",
      "Submit self-attested copies of Aadhaar card and PAN card (or Form 60).",
      "Complete biometric authentication or signature verification with the bank official.",
      "Collect your bank passbook and RuPay debit card on the spot or within 7 days."
    ],
    "updateStepsHi": [
      "खाते में आधार सीडिंग (Aadhaar Seeding) कराने हेतु बैंक शाखा में जाकर डीबीटी (DBT) सहमति फॉर्म भरें ताकि सरकारी योजना का पैसा आ सके।",
      "खाते के 6 महीने तक संतोषजनक संचालन के बाद ₹10,000 तक की ओवरड्राफ्ट (OD) सुविधा हेतु आवेदन करें।",
      "₹2 लाख का दुर्घटना बीमा सक्रिय रखने के लिए हर 90 दिनों में कम से कम एक बार RuPay कार्ड से लेन-देन अवश्य करें।",
      "मोबाइल नंबर बदलने या खोए कार्ड को ब्लॉक कराकर नया कार्ड प्राप्त करने हेतु बैंक शाखा में प्रार्थना पत्र दें।"
    ],
    "updateStepsEn": [
      "To link Aadhaar and enable DBT for subsidies, submit an Aadhaar seeding form to your bank branch.",
      "Request an overdraft facility (up to ₹10,000) after maintaining satisfactory account operation for 6 months.",
      "To activate the ₹2 Lakh accidental insurance, perform at least one successful transaction with your RuPay card every 90 days.",
      "Update mobile number or address by visiting your home branch with KYC proof."
    ],
    "requiredDocsHi": [
      "आधार कार्ड (पहचान व पते के लिए पूर्णतः पर्याप्त)",
      "2 पासपोर्ट साइज रंगीन फोटो",
      "पैन कार्ड (यदि उपलब्ध हो, अन्यथा फॉर्म 60)",
      "मोबाइल नंबर (एसएमएस अलर्ट हेतु)"
    ],
    "requiredDocsEn": [
      "Aadhaar Card (serves as complete KYC proof)",
      "2 passport-size photographs",
      "PAN card or Form 60 declaration",
      "Active mobile number for SMS alerts"
    ],
    "feesHi": "पूर्णतः निःशुल्क। खाता खोलने व न्यूनतम बैलेंस रखने का कोई शुल्क नहीं।",
    "feesEn": "Completely free. Zero balance account with no minimum balance requirement or charges.",
    "timelineHi": "उसी दिन अथवा 3 से 5 कार्य दिवस के भीतर पासबुक व RuPay कार्ड प्राप्त।",
    "timelineEn": "Same-day or within 3-5 working days depending on branch/CSP.",
    "officialLinks": [
      {
        "labelEn": "PM Jan Dhan Yojana Official Portal",
        "labelHi": "पीएम जन धन योजना आधिकारिक पोर्टल",
        "url": "https://pmjdy.gov.in"
      },
      {
        "labelEn": "Department of Financial Services",
        "labelHi": "वित्तीय सेवाएं विभाग",
        "url": "https://financialservices.gov.in"
      }
    ],
    "officeHi": "नजदीकी राष्ट्रीयकृत बैंक शाखा (SBI, PNB, Canara आदि), प्रथमा यूपी ग्रामीण बैंक, अथवा बैंक मित्र ग्राहक सेवा केंद्र (CSP)",
    "officeEn": "Nearest Nationalized Bank branch (SBI, PNB, Canara), Gramin Bank, or Bank Mitra / CSP kiosk",
    "helpline": "1800-180-1111 / 1800-11-0001 (राष्ट्रीय वित्तीय समावेशन टोल-फ्री)",
    "lastUpdated": "2026-10",
    "about": "प्रत्येक परिवार के लिए शून्य शेष (Zero Balance) पर खोला जाने वाला बुनियादी बचत बैंक खाता। इसमें निःशुल्क RuPay डेबिट कार्ड, ₹2 लाख का दुर्घटना बीमा और सरकारी योजनाओं की सब्सिडी बिना किसी कटौती के सीधे प्राप्त होती है।",
    "newSteps": [
      "किसी भी सरकारी बैंक (जैसे SBI, PNB), क्षेत्रीय ग्रामीण बैंक अथवा बैंक मित्र (Bank Mitra/CSP) केंद्र पर जाएं।",
      "प्रधानमंत्री जन धन योजना (PMJDY) का सरल खाता खोलने का फॉर्म प्राप्त करें।",
      "फॉर्म में नाम, पिता/पति का नाम, जन्मतिथि, ग्राम पंचायत का पता और नामांकित व्यक्ति (Nominee) का विवरण भरें।",
      "आधार कार्ड की स्वप्रमाणित प्रति संलग्न करें।",
      "अंगूठे का निशान या हस्ताक्षर करें। खाता तुरंत खुल जाएगा और पासबुक व RuPay कार्ड प्रदान किया जाएगा।"
    ],
    "updateSteps": [
      "खाते में आधार सीडिंग (Aadhaar Seeding) कराने हेतु बैंक शाखा में जाकर डीबीटी (DBT) सहमति फॉर्म भरें ताकि सरकारी योजना का पैसा आ सके।",
      "खाते के 6 महीने तक संतोषजनक संचालन के बाद ₹10,000 तक की ओवरड्राफ्ट (OD) सुविधा हेतु आवेदन करें।",
      "₹2 लाख का दुर्घटना बीमा सक्रिय रखने के लिए हर 90 दिनों में कम से कम एक बार RuPay कार्ड से लेन-देन अवश्य करें।",
      "मोबाइल नंबर बदलने या खोए कार्ड को ब्लॉक कराकर नया कार्ड प्राप्त करने हेतु बैंक शाखा में प्रार्थना पत्र दें।"
    ],
    "requiredDocs": [
      "आधार कार्ड (पहचान व पते के लिए पूर्णतः पर्याप्त)",
      "2 पासपोर्ट साइज रंगीन फोटो",
      "पैन कार्ड (यदि उपलब्ध हो, अन्यथा फॉर्म 60)",
      "मोबाइल नंबर (एसएमएस अलर्ट हेतु)"
    ],
    "fees": "पूर्णतः निःशुल्क। खाता खोलने व न्यूनतम बैलेंस रखने का कोई शुल्क नहीं।",
    "timeline": "उसी दिन अथवा 3 से 5 कार्य दिवस के भीतर पासबुक व RuPay कार्ड प्राप्त।",
    "office": "नजदीकी राष्ट्रीयकृत बैंक शाखा (SBI, PNB, Canara आदि), प्रथमा यूपी ग्रामीण बैंक, अथवा बैंक मित्र ग्राहक सेवा केंद्र (CSP)"
  },
  {
    "id": "aay-praman-patra",
    "category": "praman",
    "titleHi": "आय प्रमाण पत्र (Income Certificate)",
    "titleEn": "Income Certificate (e-District UP)",
    "aboutHi": "उत्तर प्रदेश राजस्व विभाग (तहसीलदार) द्वारा जारी आधिकारिक प्रमाण पत्र जो परिवार की समस्त स्रोतों से वार्षिक आय प्रमाणित करता है। यह छात्रवृत्ति, राशन कार्ड, पेंशन और सरकारी योजनाओं हेतु अनिवार्य है।",
    "aboutEn": "Official certificate issued by the UP Revenue Department (Tehsildar) verifying annual household income from all sources. Essential for scholarships, fee concessions, welfare schemes, and housing grants.",
    "youtubeId": "",
    "newStepsHi": [
      "उप्र सरकार के eSathi पोर्टल (esathi.up.gov.in) पर नागरिक आईडी बनाएं अथवा नजदीकी जन सेवा केंद्र (CSC) पर जाएं।",
      "'आय प्रमाण पत्र हेतु आवेदन' सेवा का चयन करें।",
      "आवेदक का नाम, पिता/पति का नाम, व्यवसाय, कृषि/मजदूरी/पेंशन से वार्षिक आय और परिवार के सदस्यों का विवरण भरें।",
      "स्व-प्रमाणित घोषणा पत्र (Self Declaration), राशन कार्ड प्रति और वेतन पर्ची/खतौनी अपलोड करें।",
      "निर्धारित सरकारी शुल्क (eSathi पर ₹15, CSC पर ₹30) का ऑनलाइन भुगतान करें। लेखपाल व तहसीलदार जांच के बाद 7-15 दिन में डिजिटल हस्ताक्षरित प्रमाण पत्र डाउनलोड करें।"
    ],
    "newStepsEn": [
      "Visit the eSathi UP portal (esathi.up.gov.in) or visit your nearest Common Service Centre (CSC).",
      "Select 'Income Certificate Application' under Revenue Services.",
      "Enter applicant name, father/husband name, occupation, annual income from agriculture/wages/pension, and family details.",
      "Upload self-declaration form, Aadhaar card, salary slip or Gram Pradhan income certificate, and photo.",
      "Pay the fee online. The local Lekhpal conducts inquiry and submits a report to the Tehsildar for digital signing."
    ],
    "updateStepsHi": [
      "आय प्रमाण पत्र की वैधता जारी होने की तिथि से 3 वर्ष होती है। 3 वर्ष पूर्ण होने पर नया आवेदन करना होता है (नवीनीकरण नहीं होता)।",
      "यदि आय विवरण में कोई लिपिकीय त्रुटि (Spelling mistake) हो, तो मूल आवेदन संदर्भ संख्या के साथ तहसील में उप-जिलाधिकारी (SDM) को प्रार्थना पत्र दें।",
      "आकस्मिक परिवर्तन या आय में संशोधन हेतु नया आवेदन करना ही नियमानुकूल प्रक्रिया है।",
      "प्रमाण पत्र की सत्यता edistrict.up.gov.in पर 'प्रमाण पत्र का सत्यापन' विकल्प में आवेदन संख्या और प्रमाण पत्र क्रमांक डालकर जांची जा सकती है।"
    ],
    "updateStepsEn": [
      "Income certificates are valid for 3 years from the date of issue.",
      "Expired certificates require a fresh application with current income documentation.",
      "If the certified income has clerical errors, submit a representation with the reference number to the SDM at Tehsil.",
      "Certificate authenticity can be verified on edistrict.up.gov.in under 'Certificate Verification'."
    ],
    "requiredDocsHi": [
      "आवेदक का आधार कार्ड",
      "स्व-प्रमाणित घोषणा पत्र (पोर्टल से डाउनलोड करके हस्ताक्षर करें)",
      "राशन कार्ड या परिवार रजिस्टर की नकल",
      "कृषि भूमि की खतौनी (किसानों के लिए) / वेतन पर्ची (कर्मचारियों के लिए)",
      "पासपोर्ट साइज रंगीन फोटो"
    ],
    "requiredDocsEn": [
      "Applicant's Aadhaar Card",
      "Self-declaration certificate (downloaded from portal and signed)",
      "Ration Card or Parivar Register extract",
      "Agricultural Khatauni copy (for farmers) / Salary slip (for employees)",
      "Passport-size color photograph"
    ],
    "feesHi": "eSathi नागरिक पोर्टल शुल्क: ₹15। CSC (जन सेवा केंद्र) सेवा शुल्क: लगभग ₹30 निर्धारित।",
    "feesEn": "eSathi citizen portal fee: ₹15. CSC (Common Service Centre) service fee: approx ₹30.",
    "timelineHi": "उप्र जनहित गारंटी अधिनियम के तहत अधिकतम 15 कार्य दिवस।",
    "timelineEn": "Maximum 15 working days under the UP Janhit Guarantee Act.",
    "officialLinks": [
      {
        "labelEn": "eSathi UP Citizen Services",
        "labelHi": "ई-साथी उप्र नागरिक सेवाएं",
        "url": "https://esathi.up.gov.in"
      },
      {
        "labelEn": "e-District UP Official Portal",
        "labelHi": "ई-डिस्ट्रिक्ट उप्र आधिकारिक पोर्टल",
        "url": "https://edistrict.up.gov.in"
      }
    ],
    "officeHi": "संबंधित तहसील (तहसीलदार न्यायालय / रजिस्ट्रार कानूनगो), क्षेत्रीय लेखपाल, या अधिकृत CSC केंद्र",
    "officeEn": "Concerned Tehsil Office (Tehsildar Court / Registrar Kanungo), local Lekhpal, or authorized CSC",
    "helpline": "0522-2304706 (ई-डिस्ट्रिक्ट हेल्पलाइन) / 1076 (मुख्यमंत्री हेल्पलाइन)",
    "lastUpdated": "2026-10",
    "about": "उत्तर प्रदेश राजस्व विभाग (तहसीलदार) द्वारा जारी आधिकारिक प्रमाण पत्र जो परिवार की समस्त स्रोतों से वार्षिक आय प्रमाणित करता है। यह छात्रवृत्ति, राशन कार्ड, पेंशन और सरकारी योजनाओं हेतु अनिवार्य है।",
    "newSteps": [
      "उप्र सरकार के eSathi पोर्टल (esathi.up.gov.in) पर नागरिक आईडी बनाएं अथवा नजदीकी जन सेवा केंद्र (CSC) पर जाएं।",
      "'आय प्रमाण पत्र हेतु आवेदन' सेवा का चयन करें।",
      "आवेदक का नाम, पिता/पति का नाम, व्यवसाय, कृषि/मजदूरी/पेंशन से वार्षिक आय और परिवार के सदस्यों का विवरण भरें।",
      "स्व-प्रमाणित घोषणा पत्र (Self Declaration), राशन कार्ड प्रति और वेतन पर्ची/खतौनी अपलोड करें।",
      "निर्धारित सरकारी शुल्क (eSathi पर ₹15, CSC पर ₹30) का ऑनलाइन भुगतान करें। लेखपाल व तहसीलदार जांच के बाद 7-15 दिन में डिजिटल हस्ताक्षरित प्रमाण पत्र डाउनलोड करें।"
    ],
    "updateSteps": [
      "आय प्रमाण पत्र की वैधता जारी होने की तिथि से 3 वर्ष होती है। 3 वर्ष पूर्ण होने पर नया आवेदन करना होता है (नवीनीकरण नहीं होता)।",
      "यदि आय विवरण में कोई लिपिकीय त्रुटि (Spelling mistake) हो, तो मूल आवेदन संदर्भ संख्या के साथ तहसील में उप-जिलाधिकारी (SDM) को प्रार्थना पत्र दें।",
      "आकस्मिक परिवर्तन या आय में संशोधन हेतु नया आवेदन करना ही नियमानुकूल प्रक्रिया है।",
      "प्रमाण पत्र की सत्यता edistrict.up.gov.in पर 'प्रमाण पत्र का सत्यापन' विकल्प में आवेदन संख्या और प्रमाण पत्र क्रमांक डालकर जांची जा सकती है।"
    ],
    "requiredDocs": [
      "आवेदक का आधार कार्ड",
      "स्व-प्रमाणित घोषणा पत्र (पोर्टल से डाउनलोड करके हस्ताक्षर करें)",
      "राशन कार्ड या परिवार रजिस्टर की नकल",
      "कृषि भूमि की खतौनी (किसानों के लिए) / वेतन पर्ची (कर्मचारियों के लिए)",
      "पासपोर्ट साइज रंगीन फोटो"
    ],
    "fees": "eSathi नागरिक पोर्टल शुल्क: ₹15। CSC (जन सेवा केंद्र) सेवा शुल्क: लगभग ₹30 निर्धारित।",
    "timeline": "उप्र जनहित गारंटी अधिनियम के तहत अधिकतम 15 कार्य दिवस।",
    "office": "संबंधित तहसील (तहसीलदार न्यायालय / रजिस्ट्रार कानूनगो), क्षेत्रीय लेखपाल, या अधिकृत CSC केंद्र"
  },
  {
    "id": "jati-praman-patra",
    "category": "praman",
    "titleHi": "जाति प्रमाण पत्र (SC / ST / OBC Caste Certificate)",
    "titleEn": "Caste Certificate (e-District UP)",
    "aboutHi": "उत्तर प्रदेश राजस्व विभाग द्वारा जारी विधिक दस्तावेज जो नागरिक की जाति व सामाजिक वर्ग (अनुसूचित जाति, जनजाति या अन्य पिछड़ा वर्ग) को प्रमाणित करता है। यह आरक्षण, छात्रवृत्ति और सरकारी भर्तियों हेतु आवश्यक है।",
    "aboutEn": "Legal certificate issued by the UP Revenue Department certifying a citizen's caste and social category (SC, ST, or OBC). Essential for reservation benefits, fee concessions, and government recruitment.",
    "youtubeId": "",
    "newStepsHi": [
      "eSathi पोर्टल (esathi.up.gov.in) पर जाएं अथवा CSC केंद्र पर जाएं।",
      "'जाति प्रमाण पत्र (हिंदी) अथवा (अंग्रेजी)' का चयन करें।",
      "आवेदक का नाम, पिता का नाम, माता का नाम, वर्तमान व स्थायी पता, मोबाइल नंबर, जाति और उपजाति चुनें।",
      "स्व-प्रमाणित घोषणा पत्र, ग्राम प्रधान द्वारा जारी जाति प्रमाण, आधार कार्ड और परिवार रजिस्टर नकल अपलोड करें।",
      "₹15 ऑनलाइन शुल्क का भुगतान करें। क्षेत्रीय लेखपाल द्वारा स्थलीय व वंशावली जांच के बाद तहसीलदार द्वारा डिजिटल प्रमाण पत्र जारी होगा।"
    ],
    "newStepsEn": [
      "Visit the eSathi portal (esathi.up.gov.in) or visit your nearest CSC kiosk.",
      "Select 'Caste Certificate Application (Hindi or English)'.",
      "Enter applicant name, parents' names, residential address, mobile number, broad category, and sub-caste.",
      "Upload self-declaration form, village Pradhan verification, Aadhaar card, and Parivar Register extract.",
      "Pay the ₹15 online fee. Following Lekhpal ancestry inquiry, the digitally signed certificate is approved by Tehsildar."
    ],
    "updateStepsHi": [
      "अनुसूचित जाति (SC) एवं जनजाति (ST) का जाति प्रमाण पत्र आजीवन मान्य होता है।",
      "अन्य पिछड़ा वर्ग (OBC) का प्रमाण पत्र क्रीमी लेयर जांच हेतु सामान्यतः 3 वर्ष के लिए मान्य माना जाता है।",
      "यदि उपजाति या नाम की स्पेलिंग में अशुद्धि हो तो पुराना प्रमाण पत्र संलग्न करके तहसील में संशोधन हेतु आवेदन करें।"
    ],
    "updateStepsEn": [
      "SC and ST caste certificates are valid for a lifetime.",
      "OBC certificates are typically valid for 3 years subject to creamy layer income criteria.",
      "For spelling errors or sub-caste correction, submit an application with prior records at Tehsil."
    ],
    "requiredDocsHi": [
      "आवेदक का आधार कार्ड",
      "स्व-प्रमाणित घोषणा पत्र",
      "ग्राम प्रधान / सभासद द्वारा जारी जाति सत्यापन पत्र",
      "पिता का जाति प्रमाण पत्र या परिवार रजिस्टर की नकल",
      "पासपोर्ट साइज रंगीन फोटो"
    ],
    "requiredDocsEn": [
      "Applicant's Aadhaar Card",
      "Self-declaration certificate",
      "Caste verification slip issued by Gram Pradhan / Ward Member",
      "Father's caste certificate or certified Parivar Register extract",
      "Passport-size color photograph"
    ],
    "feesHi": "eSathi पोर्टल शुल्क: ₹15। CSC केंद्र पर शुल्क: लगभग ₹30।",
    "feesEn": "eSathi citizen portal fee: ₹15. CSC service charge: approx ₹30.",
    "timelineHi": "राजस्व संहिता एवं जनहित गारंटी के अंतर्गत 15 से 20 कार्य दिवस।",
    "timelineEn": "15 to 20 working days under the Revenue Code and Janhit Guarantee.",
    "officialLinks": [
      {
        "labelEn": "eSathi UP Citizen Services",
        "labelHi": "ई-साथी उप्र पोर्टल",
        "url": "https://esathi.up.gov.in"
      },
      {
        "labelEn": "UP e-District Portal",
        "labelHi": "ई-डिस्ट्रिक्ट उप्र पोर्टल",
        "url": "https://edistrict.up.gov.in"
      }
    ],
    "officeHi": "संबंधित तहसील कार्यालय (नायब तहसीलदार / तहसीलदार), क्षेत्रीय लेखपाल, या CSC केंद्र",
    "officeEn": "Concerned Tehsil Office (Naib Tehsildar / Tehsildar), local Lekhpal, or CSC",
    "helpline": "0522-2304706 / 1076 (मुख्यमंत्री हेल्पलाइन)",
    "lastUpdated": "2026-10",
    "about": "उत्तर प्रदेश राजस्व विभाग द्वारा जारी विधिक दस्तावेज जो नागरिक की जाति व सामाजिक वर्ग (अनुसूचित जाति, जनजाति या अन्य पिछड़ा वर्ग) को प्रमाणित करता है। यह आरक्षण, छात्रवृत्ति और सरकारी भर्तियों हेतु आवश्यक है।",
    "newSteps": [
      "eSathi पोर्टल (esathi.up.gov.in) पर जाएं अथवा CSC केंद्र पर जाएं।",
      "'जाति प्रमाण पत्र (हिंदी) अथवा (अंग्रेजी)' का चयन करें।",
      "आवेदक का नाम, पिता का नाम, माता का नाम, वर्तमान व स्थायी पता, मोबाइल नंबर, जाति और उपजाति चुनें।",
      "स्व-प्रमाणित घोषणा पत्र, ग्राम प्रधान द्वारा जारी जाति प्रमाण, आधार कार्ड और परिवार रजिस्टर नकल अपलोड करें।",
      "₹15 ऑनलाइन शुल्क का भुगतान करें। क्षेत्रीय लेखपाल द्वारा स्थलीय व वंशावली जांच के बाद तहसीलदार द्वारा डिजिटल प्रमाण पत्र जारी होगा।"
    ],
    "updateSteps": [
      "अनुसूचित जाति (SC) एवं जनजाति (ST) का जाति प्रमाण पत्र आजीवन मान्य होता है।",
      "अन्य पिछड़ा वर्ग (OBC) का प्रमाण पत्र क्रीमी लेयर जांच हेतु सामान्यतः 3 वर्ष के लिए मान्य माना जाता है।",
      "यदि उपजाति या नाम की स्पेलिंग में अशुद्धि हो तो पुराना प्रमाण पत्र संलग्न करके तहसील में संशोधन हेतु आवेदन करें।"
    ],
    "requiredDocs": [
      "आवेदक का आधार कार्ड",
      "स्व-प्रमाणित घोषणा पत्र",
      "ग्राम प्रधान / सभासद द्वारा जारी जाति सत्यापन पत्र",
      "पिता का जाति प्रमाण पत्र या परिवार रजिस्टर की नकल",
      "पासपोर्ट साइज रंगीन फोटो"
    ],
    "fees": "eSathi पोर्टल शुल्क: ₹15। CSC केंद्र पर शुल्क: लगभग ₹30।",
    "timeline": "राजस्व संहिता एवं जनहित गारंटी के अंतर्गत 15 से 20 कार्य दिवस।",
    "office": "संबंधित तहसील कार्यालय (नायब तहसीलदार / तहसीलदार), क्षेत्रीय लेखपाल, या CSC केंद्र"
  },
  {
    "id": "niwas-praman-patra",
    "category": "praman",
    "titleHi": "निवास प्रमाण पत्र (Domicile)",
    "titleEn": "Domicile Certificate (e-District UP)",
    "aboutHi": "उत्तर प्रदेश का स्थायी निवासी होने का आधिकारिक सरकारी प्रमाण पत्र। यह राज्य सरकार की सभी नौकरियों, शिक्षण संस्थानों में प्रवेश, छात्रवृत्ति और विभिन्न कल्याणकारी योजनाओं के लिए अनिवार्य है।",
    "aboutEn": "Official government certificate proving permanent domicile in Uttar Pradesh. Mandatory for state government recruitments, higher education admissions, scholarships, and resident welfare benefits.",
    "youtubeId": "",
    "newStepsHi": [
      "eSathi UP पोर्टल (esathi.up.gov.in) पर जाएं या नजदीकी जन सेवा केंद्र (CSC) से आवेदन करें।",
      "'निवास प्रमाण पत्र हेतु आवेदन' का चयन करें।",
      "आवेदक का विवरण, निवास की अवधि (जन्म से अथवा कितने वर्षों से), मकान नंबर, मोहल्ला/ग्राम और तहसील भरें।",
      "बिजली बिल/राशन कार्ड, आधार कार्ड, स्कूल प्रमाण पत्र और स्व-घोषणा पत्र संलग्न करें।",
      "शुल्क का भुगतान करें। क्षेत्रीय लेखपाल द्वारा घर की स्थलीय जांच व पड़ोसियों के सत्यापन उपरांत तहसीलदार द्वारा प्रमाण पत्र अनुमोदित होगा।"
    ],
    "newStepsEn": [
      "Visit the eSathi UP portal (esathi.up.gov.in) or apply through your nearest Common Service Centre (CSC).",
      "Select 'Domicile Certificate Application'.",
      "Enter applicant details, duration of residence (since birth or number of years), house number, village, and tehsil.",
      "Attach electricity bill/ration card, Aadhaar card, educational records, and signed self-declaration form.",
      "Pay the fee. Following local Lekhpal field inquiry and neighbor verification, the Tehsildar approves the digital certificate."
    ],
    "updateStepsHi": [
      "मूल निवास प्रमाण पत्र सामान्यतः आजीवन मान्य होता है जब तक कि स्थायी निवास न बदला जाए।",
      "स्थान परिवर्तन (दूसरे जिले या तहसील में बसने) की स्थिति में पुराने प्रमाण पत्र का समर्पण कर नए पते पर नया आवेदन करना होता है।",
      "अक्षर विन्यास (Spelling) की गलती होने पर तहसील में प्रार्थना पत्र देकर या पुनः सही दस्तावेजों के साथ नया आवेदन करके सुधारें।"
    ],
    "updateStepsEn": [
      "Domicile certificates are generally valid for a lifetime unless permanent residence is shifted.",
      "In case of moving to another district or state, a fresh application with the new address documentation is required.",
      "For spelling errors, submit a representation with supporting records at the Tehsil."
    ],
    "requiredDocsHi": [
      "आवेदक का आधार कार्ड / वोटर आईडी",
      "निवास का प्रमाण (बिजली का बिल, पानी का बिल, मकान रजिस्ट्री, या राशन कार्ड)",
      "शैक्षणिक प्रमाण पत्र (10वीं की मार्कशीट या विद्यालय छोड़ने का प्रमाण पत्र)",
      "स्व-प्रमाणित घोषणा पत्र (Self Declaration)",
      "पासपोर्ट साइज रंगीन फोटो"
    ],
    "requiredDocsEn": [
      "Applicant's Aadhaar Card / Voter ID",
      "Proof of Residence (Electricity bill, water bill, house registry, or ration card)",
      "Educational Certificate (10th marksheet or school leaving certificate)",
      "Signed Self-declaration form",
      "Passport-size color photograph"
    ],
    "feesHi": "eSathi पोर्टल पर ₹15। CSC केंद्र पर लगभग ₹30 निर्धारित।",
    "feesEn": "eSathi citizen portal fee: ₹15. CSC service charge: approx ₹30.",
    "timelineHi": "आवेदन और सत्यापन के 15 कार्य दिवस के भीतर।",
    "timelineEn": "Within 15 working days of application and local verification.",
    "officialLinks": [
      {
        "labelEn": "eSathi UP Official Services",
        "labelHi": "ई-साथी उप्र नागरिक सेवाएं",
        "url": "https://esathi.up.gov.in"
      },
      {
        "labelEn": "UP e-District Portal",
        "labelHi": "ई-डिस्ट्रिक्ट उप्र पोर्टल",
        "url": "https://edistrict.up.gov.in"
      }
    ],
    "officeHi": "तहसील कार्यालय (उप-जिलाधिकारी / तहसीलदार), क्षेत्रीय लेखपाल, या CSC केंद्र",
    "officeEn": "Tehsil Office (Sub-Divisional Magistrate / Tehsildar), local Lekhpal, or CSC",
    "helpline": "0522-2304706 / 1076 (मुख्यमंत्री हेल्पलाइन)",
    "lastUpdated": "2026-10",
    "about": "उत्तर प्रदेश का स्थायी निवासी होने का आधिकारिक सरकारी प्रमाण पत्र। यह राज्य सरकार की सभी नौकरियों, शिक्षण संस्थानों में प्रवेश, छात्रवृत्ति और विभिन्न कल्याणकारी योजनाओं के लिए अनिवार्य है।",
    "newSteps": [
      "eSathi UP पोर्टल (esathi.up.gov.in) पर जाएं या नजदीकी जन सेवा केंद्र (CSC) से आवेदन करें।",
      "'निवास प्रमाण पत्र हेतु आवेदन' का चयन करें।",
      "आवेदक का विवरण, निवास की अवधि (जन्म से अथवा कितने वर्षों से), मकान नंबर, मोहल्ला/ग्राम और तहसील भरें।",
      "बिजली बिल/राशन कार्ड, आधार कार्ड, स्कूल प्रमाण पत्र और स्व-घोषणा पत्र संलग्न करें।",
      "शुल्क का भुगतान करें। क्षेत्रीय लेखपाल द्वारा घर की स्थलीय जांच व पड़ोसियों के सत्यापन उपरांत तहसीलदार द्वारा प्रमाण पत्र अनुमोदित होगा।"
    ],
    "updateSteps": [
      "मूल निवास प्रमाण पत्र सामान्यतः आजीवन मान्य होता है जब तक कि स्थायी निवास न बदला जाए।",
      "स्थान परिवर्तन (दूसरे जिले या तहसील में बसने) की स्थिति में पुराने प्रमाण पत्र का समर्पण कर नए पते पर नया आवेदन करना होता है।",
      "अक्षर विन्यास (Spelling) की गलती होने पर तहसील में प्रार्थना पत्र देकर या पुनः सही दस्तावेजों के साथ नया आवेदन करके सुधारें।"
    ],
    "requiredDocs": [
      "आवेदक का आधार कार्ड / वोटर आईडी",
      "निवास का प्रमाण (बिजली का बिल, पानी का बिल, मकान रजिस्ट्री, या राशन कार्ड)",
      "शैक्षणिक प्रमाण पत्र (10वीं की मार्कशीट या विद्यालय छोड़ने का प्रमाण पत्र)",
      "स्व-प्रमाणित घोषणा पत्र (Self Declaration)",
      "पासपोर्ट साइज रंगीन फोटो"
    ],
    "fees": "eSathi पोर्टल पर ₹15। CSC केंद्र पर लगभग ₹30 निर्धारित।",
    "timeline": "आवेदन और सत्यापन के 15 कार्य दिवस के भीतर।",
    "office": "तहसील कार्यालय (उप-जिलाधिकारी / तहसीलदार), क्षेत्रीय लेखपाल, या CSC केंद्र"
  },
  {
    "id": "ayushman-card",
    "category": "pension",
    "titleHi": "आयुष्मान भारत गोल्डन कार्ड (PM-JAY चिरायु कार्ड)",
    "titleEn": "Ayushman Bharat Golden Card (PM-JAY)",
    "aboutHi": "राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA) एवं उप्र सरकार द्वारा जारी स्वास्थ्य सुरक्षा कार्ड, जिसके तहत पात्र परिवारों को देश के किसी भी सूचीबद्ध सरकारी व निजी अस्पताल में प्रतिवर्ष ₹5 लाख तक का मुफ़्त कैशलेस इलाज मिलता है।",
    "aboutEn": "National health protection card issued by the National Health Authority (NHA) and UP Government, providing eligible families up to ₹5 Lakh free cashless secondary and tertiary hospital treatment per year across empaneled hospitals.",
    "youtubeId": "",
    "newStepsHi": [
      "आधिकारिक पोर्टल beneficiary.nha.gov.in पर जाएं अथवा 'Ayushman App' डाउनलोड करें।",
      "'Beneficiary' विकल्प चुनें, मोबाइल नंबर दर्ज करके ओटीपी से लॉगिन करें।",
      "योजना में 'PMJAY' चुनें, राज्य 'Uttar Pradesh', जिला और अपनी फैमिली आईडी (राशन कार्ड नंबर) या आधार नंबर दर्ज करके खोजें।",
      "यदि परिवार का नाम सूची में है, तो सदस्य के नाम के आगे 'e-KYC' पर क्लिक करें और आधार ओटीपी द्वारा चेहरे या फिंगरप्रिंट से प्रमाणीकरण करें।",
      "ई-केवाईसी सत्यापित होते ही आयुष्मान कार्ड तुरंत जनरेट हो जाएगा, जिसे वहीं से पीडीएफ में डाउनलोड व प्रिंट किया जा सकता है।"
    ],
    "newStepsEn": [
      "Visit beneficiary.nha.gov.in or download the official 'Ayushman App'.",
      "Select 'Beneficiary' login, enter your mobile number, and authenticate with OTP.",
      "Select scheme 'PMJAY', state 'Uttar Pradesh', district, and search by Family ID (Ration Card number) or Aadhaar number.",
      "If eligible, click 'e-KYC' next to the member's name and verify via Aadhaar OTP, face authentication, or biometric scan.",
      "Once approved, the Ayushman Golden Card is instantly generated for PDF download and printing."
    ],
    "updateStepsHi": [
      "परिवार के नए सदस्य का नाम जोड़ने हेतु राशन कार्ड और सदस्य का आधार कार्ड लेकर नजदीकी सरकारी अस्पताल (CHC/जिला अस्पताल) के आयुष्मान मित्र काउंटर पर जाएं।",
      "70 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों के लिए हाल ही में शुरू किए गए 'Ayushman Vaya Vandana' कार्ड हेतु पोर्टल पर अलग से तुरंत पंजीकरण कराएं।",
      "कार्ड में फोटो या नाम सुधारने के लिए पोर्टल पर दोबारा e-KYC (Redo e-KYC) विकल्प का उपयोग करें।",
      "खोए हुए कार्ड को beneficiary.nha.gov.in से दोबारा कभी भी बिना शुल्क डाउनलोड किया जा सकता है।"
    ],
    "updateStepsEn": [
      "To add family members, visit the Ayushman Mitra desk at the nearest CHC or District Hospital with ration card and Aadhaar.",
      "Senior citizens aged 70+ can independently enroll for the 'Ayushman Vaya Vandana' top-up coverage via the portal.",
      "To update photo or name details on the card, use the 'Redo e-KYC' feature on the portal.",
      "Lost cards can be re-downloaded at zero cost anytime from beneficiary.nha.gov.in."
    ],
    "requiredDocsHi": [
      "आधार कार्ड (मोबाइल नंबर से लिंक होना अनिवार्य)",
      "पात्र गृहस्थी अथवा अंत्योदय राशन कार्ड (6 या अधिक यूनिट वाला कार्ड)",
      "परिवार रजिस्टर की नकल (यदि आवश्यक हो)"
    ],
    "requiredDocsEn": [
      "Aadhaar Card (linked to active mobile number)",
      "Eligible NFSA Ration Card (or PMJAY SECC family reference)",
      "Parivar Register extract (if required for family verification)"
    ],
    "feesHi": "पोर्टल या आयुष्मान ऐप से कार्ड बनाना और डाउनलोड करना पूरी तरह निःशुल्क है।",
    "feesEn": "Creating and downloading the card via portal or Ayushman App is completely free of cost.",
    "timelineHi": "आधार ई-केवाईसी सफल होने पर तुरंत (Real-time) डाउनलोड हेतु उपलब्ध।",
    "timelineEn": "Available for instant download in real-time upon successful Aadhaar e-KYC.",
    "officialLinks": [
      {
        "labelEn": "NHA Beneficiary Portal",
        "labelHi": "NHA आयुष्मान लाभार्थी पोर्टल",
        "url": "https://beneficiary.nha.gov.in"
      },
      {
        "labelEn": "PM-JAY Official Portal",
        "labelHi": "PM-JAY आधिकारिक वेबसाइट",
        "url": "https://pmjay.gov.in"
      },
      {
        "labelEn": "Empaneled Hospitals List",
        "labelHi": "संबद्ध अस्पतालों की सूची",
        "url": "https://hospitals.pmjay.gov.in"
      }
    ],
    "officeHi": "नजदीकी सामुदायिक स्वास्थ्य केंद्र (CHC), प्राथमिक स्वास्थ्य केंद्र (PHC), जिला अस्पताल आयुष्मान मित्र काउंटर, या CSC केंद्र",
    "officeEn": "Nearest Community Health Centre (CHC), Primary Health Centre (PHC), District Hospital Ayushman Mitra desk, or CSC",
    "helpline": "14555 (National Helpline) / 1800-180-04444 (UP Toll-Free)",
    "lastUpdated": "2026-10",
    "about": "राष्ट्रीय स्वास्थ्य प्राधिकरण (NHA) एवं उप्र सरकार द्वारा जारी स्वास्थ्य सुरक्षा कार्ड, जिसके तहत पात्र परिवारों को देश के किसी भी सूचीबद्ध सरकारी व निजी अस्पताल में प्रतिवर्ष ₹5 लाख तक का मुफ़्त कैशलेस इलाज मिलता है।",
    "newSteps": [
      "आधिकारिक पोर्टल beneficiary.nha.gov.in पर जाएं अथवा 'Ayushman App' डाउनलोड करें।",
      "'Beneficiary' विकल्प चुनें, मोबाइल नंबर दर्ज करके ओटीपी से लॉगिन करें।",
      "योजना में 'PMJAY' चुनें, राज्य 'Uttar Pradesh', जिला और अपनी फैमिली आईडी (राशन कार्ड नंबर) या आधार नंबर दर्ज करके खोजें।",
      "यदि परिवार का नाम सूची में है, तो सदस्य के नाम के आगे 'e-KYC' पर क्लिक करें और आधार ओटीपी द्वारा चेहरे या फिंगरप्रिंट से प्रमाणीकरण करें।",
      "ई-केवाईसी सत्यापित होते ही आयुष्मान कार्ड तुरंत जनरेट हो जाएगा, जिसे वहीं से पीडीएफ में डाउनलोड व प्रिंट किया जा सकता है।"
    ],
    "updateSteps": [
      "परिवार के नए सदस्य का नाम जोड़ने हेतु राशन कार्ड और सदस्य का आधार कार्ड लेकर नजदीकी सरकारी अस्पताल (CHC/जिला अस्पताल) के आयुष्मान मित्र काउंटर पर जाएं।",
      "70 वर्ष या उससे अधिक आयु के वरिष्ठ नागरिकों के लिए हाल ही में शुरू किए गए 'Ayushman Vaya Vandana' कार्ड हेतु पोर्टल पर अलग से तुरंत पंजीकरण कराएं।",
      "कार्ड में फोटो या नाम सुधारने के लिए पोर्टल पर दोबारा e-KYC (Redo e-KYC) विकल्प का उपयोग करें।",
      "खोए हुए कार्ड को beneficiary.nha.gov.in से दोबारा कभी भी बिना शुल्क डाउनलोड किया जा सकता है।"
    ],
    "requiredDocs": [
      "आधार कार्ड (मोबाइल नंबर से लिंक होना अनिवार्य)",
      "पात्र गृहस्थी अथवा अंत्योदय राशन कार्ड (6 या अधिक यूनिट वाला कार्ड)",
      "परिवार रजिस्टर की नकल (यदि आवश्यक हो)"
    ],
    "fees": "पोर्टल या आयुष्मान ऐप से कार्ड बनाना और डाउनलोड करना पूरी तरह निःशुल्क है।",
    "timeline": "आधार ई-केवाईसी सफल होने पर तुरंत (Real-time) डाउनलोड हेतु उपलब्ध।",
    "office": "नजदीकी सामुदायिक स्वास्थ्य केंद्र (CHC), प्राथमिक स्वास्थ्य केंद्र (PHC), जिला अस्पताल आयुष्मान मित्र काउंटर, या CSC केंद्र"
  },
  {
    "id": "vridha-pension",
    "category": "pension",
    "titleHi": "वृद्धावस्था पेंशन योजना (उ.प्र. समाज कल्याण विभाग)",
    "titleEn": "Old Age Pension Scheme (SSPY UP)",
    "aboutHi": "उत्तर प्रदेश समाज कल्याण विभाग द्वारा 60 वर्ष या उससे अधिक आयु के ग्रामीण व शहरी वृद्धजनों को ₹1,000 प्रति माह (₹3,000 प्रति तिमाही) की आर्थिक सहायता सीधे बैंक खाते में प्रदान करने वाली योजना।",
    "aboutEn": "Social security scheme by the UP Social Welfare Department providing ₹1,000 per month (₹3,000 quarterly) direct financial assistance into the bank accounts of senior citizens aged 60 and above living below poverty line criteria.",
    "youtubeId": "",
    "newStepsHi": [
      "उत्तर प्रदेश एकीकृत सामाजिक पेंशन पोर्टल sspy-up.gov.in पर जाएं।",
      "'वृद्धावस्था पेंशन' विकल्प पर क्लिक करें और 'ऑनलाइन आवेदन करें' चुनें।",
      "आवेदक का जिला, ग्रामीण/शहरी क्षेत्र, नाम, लिंग, जन्मतिथि और पिता/पति का नाम दर्ज करें।",
      "तहसीलदार द्वारा जारी आय प्रमाण पत्र क्रमांक एवं आवेदन क्रमांक दर्ज करें (ग्रामीण आय सीमा ₹46,080 वार्षिक)।",
      "बैंक खाता विवरण भरें (खाता आधार से लिंक होना अनिवार्य), आधार कार्ड, आयु प्रमाण पत्र और रंगीन फोटो अपलोड करके फाइनल सबमिट करें।"
    ],
    "newStepsEn": [
      "Visit the UP Integrated Social Pension Portal at sspy-up.gov.in.",
      "Click 'Old Age Pension' and select 'Apply Online'.",
      "Enter applicant's district, rural/urban area, name, gender, date of birth, and father/husband name.",
      "Enter the Tehsildar-issued Income Certificate number (rural income ceiling ₹46,080 annual).",
      "Enter Aadhaar-seeded bank account details, upload Aadhaar card, age proof, and photograph, then submit."
    ],
    "updateStepsHi": [
      "पेंशन जारी रखने हेतु प्रतिवर्ष आधार आधारित वार्षिक प्रमाणीकरण (Aadhaar e-KYC) कराना अनिवार्य है।",
      "sspy-up.gov.in पर 'आवेदनकर्ता आधार e-KYC' लिंक पर क्लिक करें, पेंशन स्कीम, रजिस्ट्रेशन नंबर और आधार नंबर दर्ज कर ओटीपी से प्रमाणीकरण पूरा करें।",
      "बैंक खाता बदलने या आईएफएससी कोड सुधारने हेतु संबंधित विकास खंड कार्यालय (BDO) में समाज कल्याण सहायक अधिकारी से संपर्क करें।",
      "पेंशन की स्थिति देखने के लिए पोर्टल पर 'आवेदन की स्थिति' लिंक का प्रयोग करें।"
    ],
    "updateStepsEn": [
      "Annual Aadhaar e-KYC authentication is mandatory each year to maintain uninterrupted pension disbursement.",
      "Click 'Applicant Aadhaar e-KYC' on sspy-up.gov.in, enter registration number and Aadhaar, and authenticate via OTP.",
      "To update bank account details or IFSC code, visit the ADO Welfare officer at the Block Development Office (BDO).",
      "Track installment status anytime using 'Track Application Status' on the portal."
    ],
    "requiredDocsHi": [
      "आवेदक का आधार कार्ड (आयु 60 वर्ष या अधिक होनी चाहिए)",
      "तहसीलदार द्वारा जारी आय प्रमाण पत्र (ग्रामीण सीमा ₹46,080 / शहरी ₹56,460)",
      "बैंक खाता पासबुक की प्रति (आधार व एनपीसीआई डीबीटी इनेबल्ड)",
      "पासपोर्ट आकार की रंगीन फोटो",
      "घोषणा पत्र कि अन्य किसी सरकारी पेंशन का लाभ नहीं ले रहे हैं"
    ],
    "requiredDocsEn": [
      "Applicant's Aadhaar Card (age must be 60+)",
      "Income Certificate issued by Tehsildar (rural limit ₹46,080 / urban ₹56,460)",
      "Bank passbook copy (Aadhaar and NPCI DBT enabled)",
      "Passport-size color photograph",
      "Declaration confirming no other government pension is being drawn"
    ],
    "feesHi": "पूरी तरह निःशुल्क (CSC केंद्र पर सामान्य ऑनलाइन फॉर्म सेवा शुल्क ₹30-50 देय हो सकता है)।",
    "feesEn": "Completely free of cost (CSC center may charge standard form filling service fee of ₹30-50).",
    "timelineHi": "ग्राम पंचायत, BDO और जिला समाज कल्याण अधिकारी सत्यापन उपरांत 30 से 60 दिन।",
    "timelineEn": "30 to 60 days following Gram Panchayat, BDO, and District Social Welfare Officer verification.",
    "officialLinks": [
      {
        "labelEn": "UP Social Pension Portal (SSPY)",
        "labelHi": "उप्र सामाजिक पेंशन पोर्टल (SSPY)",
        "url": "https://sspy-up.gov.in"
      },
      {
        "labelEn": "UP Social Welfare Department",
        "labelHi": "उप्र समाज कल्याण विभाग",
        "url": "http://socialwelfareup.upsdc.gov.in"
      }
    ],
    "officeHi": "विकास खंड कार्यालय (BDO Office) - समाज कल्याण विस्तार अधिकारी (ADO Welfare), या जिला समाज कल्याण अधिकारी कार्यालय",
    "officeEn": "Block Development Office (BDO) - ADO Welfare extension desk, or District Social Welfare Office",
    "helpline": "1800-419-0001 (UP Social Welfare Toll-Free) / 1076 (CM Helpline)",
    "lastUpdated": "2026-10",
    "about": "उत्तर प्रदेश समाज कल्याण विभाग द्वारा 60 वर्ष या उससे अधिक आयु के ग्रामीण व शहरी वृद्धजनों को ₹1,000 प्रति माह (₹3,000 प्रति तिमाही) की आर्थिक सहायता सीधे बैंक खाते में प्रदान करने वाली योजना।",
    "newSteps": [
      "उत्तर प्रदेश एकीकृत सामाजिक पेंशन पोर्टल sspy-up.gov.in पर जाएं।",
      "'वृद्धावस्था पेंशन' विकल्प पर क्लिक करें और 'ऑनलाइन आवेदन करें' चुनें।",
      "आवेदक का जिला, ग्रामीण/शहरी क्षेत्र, नाम, लिंग, जन्मतिथि और पिता/पति का नाम दर्ज करें।",
      "तहसीलदार द्वारा जारी आय प्रमाण पत्र क्रमांक एवं आवेदन क्रमांक दर्ज करें (ग्रामीण आय सीमा ₹46,080 वार्षिक)।",
      "बैंक खाता विवरण भरें (खाता आधार से लिंक होना अनिवार्य), आधार कार्ड, आयु प्रमाण पत्र और रंगीन फोटो अपलोड करके फाइनल सबमिट करें।"
    ],
    "updateSteps": [
      "पेंशन जारी रखने हेतु प्रतिवर्ष आधार आधारित वार्षिक प्रमाणीकरण (Aadhaar e-KYC) कराना अनिवार्य है।",
      "sspy-up.gov.in पर 'आवेदनकर्ता आधार e-KYC' लिंक पर क्लिक करें, पेंशन स्कीम, रजिस्ट्रेशन नंबर और आधार नंबर दर्ज कर ओटीपी से प्रमाणीकरण पूरा करें।",
      "बैंक खाता बदलने या आईएफएससी कोड सुधारने हेतु संबंधित विकास खंड कार्यालय (BDO) में समाज कल्याण सहायक अधिकारी से संपर्क करें।",
      "पेंशन की स्थिति देखने के लिए पोर्टल पर 'आवेदन की स्थिति' लिंक का प्रयोग करें।"
    ],
    "requiredDocs": [
      "आवेदक का आधार कार्ड (आयु 60 वर्ष या अधिक होनी चाहिए)",
      "तहसीलदार द्वारा जारी आय प्रमाण पत्र (ग्रामीण सीमा ₹46,080 / शहरी ₹56,460)",
      "बैंक खाता पासबुक की प्रति (आधार व एनपीसीआई डीबीटी इनेबल्ड)",
      "पासपोर्ट आकार की रंगीन फोटो",
      "घोषणा पत्र कि अन्य किसी सरकारी पेंशन का लाभ नहीं ले रहे हैं"
    ],
    "fees": "पूरी तरह निःशुल्क (CSC केंद्र पर सामान्य ऑनलाइन फॉर्म सेवा शुल्क ₹30-50 देय हो सकता है)।",
    "timeline": "ग्राम पंचायत, BDO और जिला समाज कल्याण अधिकारी सत्यापन उपरांत 30 से 60 दिन।",
    "office": "विकास खंड कार्यालय (BDO Office) - समाज कल्याण विस्तार अधिकारी (ADO Welfare), या जिला समाज कल्याण अधिकारी कार्यालय"
  }
];

if (typeof window !== 'undefined') {
  window.VILLAGE_DOCUMENTS_DATA = VILLAGE_DOCUMENTS_DATA;
}
if (typeof module !== 'undefined') {
  module.exports = VILLAGE_DOCUMENTS_DATA;
}
