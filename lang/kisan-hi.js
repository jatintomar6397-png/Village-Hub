/**
 * Village Hub — Kisan Corner Hindi Translation Layer
 * ===================================================
 * File: lang/kisan-hi.js
 * Load order: AFTER js/modules.js and js/i18n.js (kisan.html only; admin.html excluded)
 *
 * Design:
 *   - Full-string & slot-aware Hindi translation for Mandi Prices, Weather Advisory,
 *     and Production Stats panels, plus their filter dropdowns and footers.
 *   - Crop Calendar (#crop-calendar-content) manages its own bilingual JSON rendering
 *     and is intentionally untouched here.
 *   - Never touches English mode (gated by getLang() === 'hi').
 *   - Never alters prices, numbers, percentages, temperatures, years or URLs.
 *   - Unmatched names/phrases fall back cleanly to intact English (never blank,
 *     never word-by-word mixed Hindi-English).
 *
 * STYLE: lang/STYLE_HI.md
 */

(function () {
  'use strict';

  /* ─── Months (user-specified spellings) ─────────────────────────────── */
  var MONTHS_HI = [
    'जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून',
    'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'
  ];

  var MONTH_INDEX = {
    january: 0, jan: 0,
    february: 1, feb: 1,
    march: 2, mar: 2,
    april: 3, apr: 3,
    may: 4,
    june: 5, jun: 5,
    july: 6, jul: 6,
    august: 7, aug: 7,
    september: 8, sep: 8, sept: 8,
    october: 9, oct: 9,
    november: 10, nov: 10,
    december: 11, dec: 11
  };

  /* ─── Commodities, Crops & Production Categories ────────────────────── */
  var CROP_NAMES = {
    /* Grains, Cereals, Pulses & Cash Crops */
    'Wheat (Gehu)':                         'गेहूं',
    'Wheat (Dara)':                         'गेहूं (दड़ा)',
    'Wheat':                                'गेहूं',
    'Paddy (Dhan)':                         'धान',
    'Paddy (Common)':                       'धान (सामान्य)',
    'Paddy (Basmati)':                      'धान (बासमती)',
    'Paddy (Common) - DP':                  'धान (सामान्य - DP)',
    'Paddy':                                'धान',
    'Rice (Paddy)':                         'धान (चावल)',
    'Rice / Paddy':                         'चावल / धान',
    'Rice (Common)':                        'चावल (सामान्य)',
    'Rice':                                 'चावल',
    'Maize':                                'मक्का',
    'Bajra':                                'बाजरा',
    'Jowar':                                'ज्वार',
    'Barley':                               'जौ',
    'Gram (Chana)':                         'चना',
    'Gram':                                 'चना',
    'Arhar (Tur)':                          'अरहर',
    'Arhar':                                'अरहर',
    'Tur':                                  'अरहर',
    'Moong':                                'मूंग',
    'Urad':                                 'उड़द',
    'Lentil (Masoor)':                      'मसूर',
    'Masur (Lentil)':                       'मसूर',
    'Lentil':                               'मसूर',
    'Rapeseed–Mustard (Sarson/Rai)':        'सरसों / राई',
    'Rapeseed & Mustard':                   'सरसों और राई',
    'Rapeseed-Mustard':                     'सरसों / राई',
    'Mustard':                              'सरसों',
    'Groundnut':                            'मूंगफली',
    'Sesamum':                              'तिल',
    'Sugarcane (Ganna) – Autumn planted':   'गन्ना (शरद बुवाई)',
    'Sugarcane (Ganna) – Spring planted':   'गन्ना (बसंत बुवाई)',
    'Sugarcane':                            'गन्ना',
    'Sugar':                                'चीनी',
    'Gur (Jaggery)':                        'गुड़',
    'Gur':                                  'गुड़',

    /* Vegetables, Spices & Fruits */
    'Potato (Aloo)':                        'आलू',
    'Potato':                               'आलू',
    'Onion':                                'प्याज',
    'Tomato':                               'टमाटर',
    'Cauliflower':                          'फूलगोभी',
    'Cabbage':                              'पत्तागोभी',
    'Green Chilli':                         'हरी मिर्च',
    'Bhindi (Ladies Finger)':               'भिंडी',
    'Bhindi':                               'भिंडी',
    'Ladies Finger':                        'भिंडी',
    'Bottle Gourd':                         'लौकी',
    'Brinjal':                              'बैंगन',
    'Pumpkin':                              'कद्दू',
    'Cucumber':                             'खीरा',
    'Cucumber (Kheera)':                    'खीरा',
    'Carrot':                               'गाजर',
    'Radish':                               'मूली',
    'Peas':                                 'मटर',
    'Spinach':                              'पालक',
    'Coriander':                            'धनिया',
    'Garlic':                               'लहसुन',
    'Ginger':                               'अदरक',
    'Ginger (Green)':                       'हरी अदरक',
    'Lemon':                                'नींबू',
    'Apple':                                'सेब',
    'Banana':                               'केला',
    'Papaya':                               'पपीता',
    'Guava':                                'अमरूद',
    'Pomegranate':                          'अनार',
    'Orange':                               'संतरा',
    'Grapes':                               'अंगूर',
    'Mango':                                'आम',
    'Capsicum':                             'शिमला मिर्च',
    'Bitter Gourd':                         'करेला',
    'Ridge Gourd':                          'तोरई',
    'Turnip':                               'शलजम',
    'Beetroot':                             'चुकंदर',
    'Sweet Potato':                         'शकरकंद',
    'Arbi (Colocasia)':                     'अरबी',
    'Colocasia (Arbi)':                     'अरबी',
    'Colocasia':                            'अरबी',
    'Methi':                                'मेथी',

    /* Production Categories */
    'Foodgrains':                           'अनाज',
    'Pulses':                               'दालें',
    'Oilseeds':                             'तिलहन',
    'Total':                                'कुल'
  };

  /* ─── Varieties ──────────────────────────────────────────────────────── */
  var VARIETIES = {
    'Standard': 'सामान्य',
    'Other':    'अन्य',
    'Common':   'सामान्य',
    'Local':    'देसी'
  };

  /* ─── Seasons / Crop Years ───────────────────────────────────────────── */
  var SEASONS = {
    'Rabi':                     'रबी (सर्दी की फसल)',
    'Rabi (Winter)':            'रबी (सर्दी की फसल)',
    'Rabi / Spring planting':   'रबी / बसंत बुवाई',
    'Kharif':                   'खरीफ (बरसात की फसल)',
    'Kharif (Monsoon)':         'खरीफ (बरसात की फसल)',
    'Kharif / Autumn planting': 'खरीफ / शरद बुवाई',
    'Zaid':                     'जायद (गर्मी की फसल)',
    'Zaid (Summer)':            'जायद (गर्मी की फसल)',
    'All Seasons':              'सभी मौसम'
  };

  var YEAR_TAGS = {
    'Rabi':                 'रबी',
    'Kharif':               'खरीफ',
    'Zaid':                 'जायद',
    '1st Advance Estimate': 'प्रथम अग्रिम अनुमान',
    '2nd Advance Estimate': 'द्वितीय अग्रिम अनुमान',
    '3rd Advance Estimate': 'तृतीय अग्रिम अनुमान',
    'Final Estimate':       'अंतिम अनुमान'
  };

  /* ─── Districts, Regions & Known Mandi Places ───────────────────────── */
  var DISTRICTS = {
    /* Regions */
    'All Western UP': 'पूरा पश्चिमी यूपी',
    'Western UP':     'पश्चिमी यूपी',
    'West UP':        'पश्चिमी यूपी',
    'West Uttar Pradesh': 'पश्चिमी उत्तर प्रदेश',
    'West Uttar Pradesh (Sub-division / NWPZ)': 'पश्चिमी उत्तर प्रदेश (उप-मंडल / NWPZ)',
    'West Uttar Pradesh (sub-division level; not district-specific)': 'पश्चिमी उत्तर प्रदेश (उप-मंडल स्तर; ज़िला-विशेष नहीं)',
    'West Uttar Pradesh (NWPZ)': 'पश्चिमी उत्तर प्रदेश (NWPZ)',
    'Uttar Pradesh (State-level)': 'उत्तर प्रदेश (राज्य-स्तर)',
    'Uttar Pradesh': 'उत्तर प्रदेश',

    /* Cities, Towns & Districts */
    'Meerut':              'मेरठ',
    'Bulandshahr':         'बुलंदशहर',
    'Buland Shahr':        'बुलंदशहर',
    'Siyana':              'स्याना',
    'Gulavati':            'गुलावठी',
    'Hapur':               'हापुड़',
    'Ghaziabad':           'गाज़ियाबाद',
    'Gautam Buddha Nagar': 'गौतम बुद्ध नगर',
    'Noida':               'नोएडा',
    'Greater Noida':       'ग्रेटर नोएडा',
    'Aligarh':             'अलीगढ़',
    'Mawana':              'मवाना',
    'Khurja':              'खुर्जा',
    'Modinagar':           'मोदीनगर',
    'Pilkhuwa':            'पिलखुवा',
    'Baghpat':             'बागपत',
    'Muzaffarnagar':       'मुज़फ़्फ़रनगर',
    'Saharanpur':          'सहारनपुर',
    'Shamli':              'शामली',
    'Mathura':             'मथुरा',
    'Agra':                'आगरा',
    'Bijnor':              'बिजनौर',
    'Moradabad':           'मुरादाबाद',
    'Bareilly':            'बरेली',
    'Sambhal':             'संभल',
    'Amroha':              'अमरोहा',
    'Rampur':              'रामपुर',
    'Hathras':             'हाथरस',
    'Firozabad':           'फ़िरोज़ाबाद',
    'Dadri':               'दादरी',
    'Sikandrabad':         'सिकंदराबाद',
    'Anupshahr':           'अनूपशहर',
    'Debai':               'देबाई',
    'Jahangirabad':        'जहांगीराबाद',
    'Khair':               'खैर',
    'Iglas':               'इगलास',
    'Atrauli':             'अतरौली',
    'Kairana':             'कैराना',
    'Deoband':             'देवबंद',
    'Sardhana':            'सरधना',
    'Charra':              'छर्रा',
    'Jewar':               'जेवर',
    'Dankaur':             'दनकौर'
  };

  /* Exact Mandi/APMC map for backwards compatibility & fast lookup */
  var MANDI_NAMES = {
    'Meerut APMC':       'मेरठ मंडी',
    'Buland Shahr APMC': 'बुलंदशहर मंडी',
    'Bulandshahr APMC':  'बुलंदशहर मंडी',
    'Siyana APMC':       'स्याना मंडी',
    'Gulavati APMC':     'गुलावठी मंडी',
    'Hapur APMC':        'हापुड़ मंडी',
    'Ghaziabad APMC':    'गाज़ियाबाद मंडी',
    'Noida APMC':        'नोएडा मंडी',
    'Aligarh APMC':      'अलीगढ़ मंडी',
    'Khair APMC':        'खैर मंडी',
    'Atrauli APMC':      'अतरौली मंडी',
    'Charra APMC':       'छर्रा मंडी',
    'Jewar APMC':        'जेवर मंडी',
    'Dankaur APMC':      'दनकौर मंडी',
    'Dadri APMC':        'दादरी मंडी',
    'Sardhana APMC':     'सरधना मंडी'
  };

  /* ─── Units ───────────────────────────────────────────────────────────── */
  var UNITS = {
    'INR/quintal':       '₹/क्विंटल',
    'per quintal':       'प्रति क्विंटल',
    'Thousand Hectares': 'हज़ार हेक्टेयर',
    'Hectares':          'हेक्टेयर',
    'Lakh Tonnes':       'लाख टन',
    'Million Tonnes':    'मिलियन टन',
    'Tonnes':            'टन',
    'Quintal/Hectare':   'क्विंटल/हेक्टेयर',
    'Kg/Hectare':        'किग्रा/हेक्टेयर'
  };

  /* ─── Geographic Levels ───────────────────────────────────────────────── */
  var GEO_LEVELS = {
    'District': 'ज़िला',
    'State':    'राज्य'
  };

  /* ─── Advisory Types ──────────────────────────────────────────────────── */
  var ADVISORY_TYPES = {
    'Weather Warning':       'मौसम चेतावनी',
    'Crop Advisory':         'फसल सलाह',
    'Weather & Air Quality': 'मौसम और हवा की गुणवत्ता',
    'General':               'सामान्य'
  };

  /* ─── Price Types ─────────────────────────────────────────────────────── */
  var PRICE_TYPES = {
    'Wholesale modal price': 'थोक भाव (ज़्यादातर इसी भाव पर बिका)'
  };

  /* ─── Weather Phrases (case-insensitive segment lookup) ──────────────── */
  var WEATHER_PHRASES = {
    'hazy sunshine':           'धुंधली धूप',
    'dry conditions expected': 'मौसम सूखा रहने की उम्मीद',
    'clear sky':               'साफ आसमान',
    'sunny':                   'धूप खिली रहेगी',
    'partly cloudy':           'आंशिक बादल',
    'cloudy':                  'बादल छाए रहेंगे',
    'mist':                    'धुंध',
    'haze':                    'धुंध',
    'light fog':               'हल्का कोहरा',
    'dense fog':               'घना कोहरा',
    'very dense fog':          'बहुत घना कोहरा',
    'cold wave':               'शीत लहर',
    'light rain':              'हल्की बारिश',
    'moderate rain':           'मध्यम बारिश',
    'heavy rain':              'भारी बारिश',
    'thunderstorm':            'गरज के साथ बारिश',
    'gusty winds':             'तेज़ हवाएं',
    'hot':                     'गर्मी',
    'very poor':               'बहुत खराब',
    'very unhealthy':          'बहुत खराब',
    'unhealthy':               'खराब',
    'poor':                    'खराब',
    'moderate':                'मध्यम',
    'good':                    'अच्छी',
    'dense fog warning':       'घना कोहरा चेतावनी',
    'forecast':                'पूर्वानुमान'
  };

  /* ─── Exact Weather Warnings & Scopes ─────────────────────────────────── */
  var WEATHER_WARNINGS = {
    'Dense Fog':
      'घना कोहरा',
    'Dense Fog at isolated places over West Uttar Pradesh (sub-division level)':
      'पश्चिमी उत्तर प्रदेश के कुछ अलग-अलग स्थानों पर घना कोहरा (उप-मंडल स्तर)',
    'Dense Fog at isolated places over West Uttar Pradesh (sub-division level) (West Uttar Pradesh subdivision; isolated places; not a district-specific warning)':
      'पश्चिमी यूपी के कुछ अलग-अलग स्थानों पर घना कोहरा (उप-मंडल स्तर; किसी एक ज़िले के लिए पक्की चेतावनी नहीं)'
  };

  var WARNING_SCOPES = {
    'West Uttar Pradesh subdivision; isolated places; not a district-specific warning':
      'पश्चिमी यूपी उप-मंडल; अलग-अलग जगहें; ज़िला-विशेष चेतावनी नहीं',
    'West Uttar Pradesh subdivision-level bulletin; no warning shown for this date':
      'पश्चिमी यूपी उप-मंडल बुलेटिन; इस तारीख के लिए कोई चेतावनी नहीं'
  };

  /* ─── Sources (exact fallbacks beyond regex templates) ─────────────────── */
  var SOURCES = {
    'AGMARKNET': 'AGMARKNET',
    'IMD':       'IMD',
    'UP Ag Stats': 'UP कृषि सांख्यिकी',
    'AGMARKNET — Government of India':
      'AGMARKNET — भारत सरकार',
    'India Meteorological Department (IMD)':
      'भारतीय मौसम विभाग (IMD)',
    'UP Agriculture Statistics, Directorate of Agriculture':
      'UP कृषि सांख्यिकी, कृषि निदेशालय',
    'ICAR–Indian Institute of Wheat and Barley Research, Major Advisory 16–30 November 2026':
      'ICAR — भारतीय गेहूं एवं जौ अनुसंधान संस्थान, मुख्य सलाह 16–30 नवंबर 2026',
    'DES, Ministry of Agriculture and Farmers Welfare, via Dataful dataset':
      'कृषि मंत्रालय, DES — Dataful डेटासेट',
    'Directorate of Economics and Statistics, Agricultural Statistics at a Glance 2024-25':
      'आर्थिक एवं सांख्यिकी निदेशालय, कृषि सांख्यिकी 2024-25',
    'Uttar Pradesh State-level 2025-26 2nd Advance Estimate':
      'उत्तर प्रदेश राज्य-स्तर 2025-26 (द्वितीय अग्रिम अनुमान)',
    'UP Agriculture Statistics Directorate & DES.':
      'UP कृषि सांख्यिकी निदेशालय एवं DES।'
  };

  /* ─── Exact Long Free-Text Advisory & Weather Messages ───────────────── */
  var FREE_TEXT = {
    'Dense Fog Warning — West Uttar Pradesh':
      'घना कोहरा चेतावनी — पश्चिमी उत्तर प्रदेश',
    'Dense Fog Warning – West Uttar Pradesh':
      'घना कोहरा चेतावनी — पश्चिमी उत्तर प्रदेश',
    'Wheat sowing and management advisory — Rabi 2026–27':
      'गेहूं बुवाई और प्रबंधन सलाह — रबी 2026–27',
    'Wheat sowing and management advisory – Rabi 2026–27':
      'गेहूं बुवाई और प्रबंधन सलाह — रबी 2026–27',

    'No rain is indicated in this forecast window. Decide irrigation from soil moisture and crop stage; do not irrigate solely because of this forecast. During haze or poor visibility, use caution with field machinery. Check the latest local IMD/KVK bulletin before applying pesticides or making weather-sensitive decisions.':
      'इस दौरान बारिश की उम्मीद नहीं है। खेत की नमी और फसल की अवस्था देखकर ही सिंचाई करें — सिर्फ इस अनुमान पर सिंचाई न करें। धुंध और कम रोशनी में खेती की मशीन सावधानी से चलाएं। दवा छिड़काव से पहले ताज़ा IMD या KVK सलाह ज़रूर देखें।',

    'Crop focus: All standing crops / farm operations | Severity: Dense Fog. IMD\'s subdivision-wise warning issued 26 November 2026 lists dense fog over West Uttar Pradesh for 26, 27 and 28 November. Check the latest district forecast before each field operation. Take care while moving farm machinery and transporting produce in low visibility. Follow pesticide product labels and local KVK/IMD advice; do not spray solely on the basis of this general alert.':
      'फसल: सभी खड़ी फसलें और खेत का काम | चेतावनी स्तर: घना कोहरा। IMD की 26 नवंबर 2026 की बुलेटिन के मुताबिक 26, 27 और 28 नवंबर को पश्चिमी यूपी में घना कोहरा रह सकता है। खेत के काम से पहले अपने ज़िले का ताज़ा मौसम ज़रूर देखें। कम दिखने पर ट्रैक्टर-मशीन और उपज ले जाने में सावधानी रखें। सिर्फ इस सामान्य चेतावनी पर दवा न छिड़कें — स्थानीय KVK/IMD की सलाह मानें।',

    'Crop focus: Wheat | Severity: General Advisory. ICAR-IIWBR says weather conditions are suitable for timely wheat and barley sowing. West UP (NWPZ) timely-sown wheat varieties listed: HD 3386, PBW 826, HD 3406, DBW 222 and DBW 187. Use a suitable zone-specific variety and reliable seed source. Avoid sowing delays and manage irrigation and inputs judiciously. For irrigated timely-sown NWPZ wheat, bulletin gives 100 kg seed/ha and 150:60:40 kg NPK/ha; confirm dose with soil test and local KVK.':
      'फसल: गेहूं | स्तर: सामान्य सलाह। ICAR-IIWBR के अनुसार मौसम समय पर गेहूं और जौ की बुवाई के लिए सही है। पश्चिमी यूपी (NWPZ) की मुख्य किस्में: HD 3386, PBW 826, HD 3406, DBW 222 और DBW 187 हैं। भरोसेमंद बीज चुनें, बुवाई में देर न करें और पानी-खाद सोच-समझकर दें। सिंचित समय पर बुवाई के लिए 100 किग्रा बीज/हेक्टेयर और 150:60:40 किग्रा NPK/हेक्टेयर की सलाह है — सही मात्रा मिट्टी जांच और नज़दीकी KVK से पूछें।',

    'Weather Advisory': 'मौसम परामर्श'
  };

  /* ─── UI Filter Options & Labels ──────────────────────────────────────── */
  var UI = {
    /* Filter dropdown options */
    'All Districts':                            'सभी ज़िले',
    'All Commodities':                          'सभी फसल और सब्ज़ी',
    'All Districts / West UP':                  'सभी ज़िले / पश्चिमी यूपी',
    'West Uttar Pradesh (Sub-division / NWPZ)': 'पश्चिमी उत्तर प्रदेश (उप-मंडल / NWPZ)',
    'All Geographic Levels':                    'सभी स्तर (ज़िला और राज्य)',
    'District-Level Only':                      'केवल ज़िला-स्तर',
    'UP State-Level Only':                      'केवल UP राज्य-स्तर',
    'All Districts / Levels':                   'सभी ज़िले / स्तर',
    'All Crops':                                'सभी फसलें',

    /* Card Labels */
    'Variety:':          'किस्म:',
    'Min / Max:':        'सबसे कम / सबसे ज़्यादा:',
    'Arrival Date:':     'आवक की तारीख:',
    'Arrival':           'आवक',
    '(Past)':            '(पुरानी तारीख)',
    '(PAST)':            '(पुरानी तारीख)',
    'Active':            'चालू',
    'Valid':             'वैधता',
    'Dated Import':      'पुरानी तारीख का डेटा',
    'Source':            'स्रोत',
    'Category:':         'श्रेणी:',
    'Issued / Checked:': 'जारी / जांचा:',
    'Valid Date:':       'वैधता:',
    'Forecast Temp:':    'अनुमानित तापमान:',
    'Sky / Rain Prob:':  'आकाश / बारिश की संभावना:',
    'Air Quality:':      'हवा की गुणवत्ता:',
    'Cultivated Area:':  'रकबा (खेती का क्षेत्र):',
    'Total Production:': 'कुल उत्पादन:',
    'Yield:':            'पैदावार:',
    'Area':              'रकबा (खेती का क्षेत्र)',
    'Production':        'उत्पादन',
    'Year/Season':       'साल/मौसम'
  };

  /* ═══════════════════════════════════════════════════════════════════════
   * HELPER FUNCTIONS
   * ═══════════════════════════════════════════════════════════════════════ */

  function normSpaces(str) {
    return String(str || '').replace(/\s+/g, ' ').trim();
  }

  /**
   * Format YYYY-MM-DD, "DD Mon YYYY", "DD Month YYYY", or "DD Mon" into Hindi.
   * Leaves plain years ("2024-25") and non-date text unchanged.
   */
  function formatDateHi(str) {
    if (!str) return str;
    var s = normSpaces(str);

    // 1. ISO date YYYY-MM-DD
    var iso = s.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) {
      var mIdx = parseInt(iso[2], 10) - 1;
      if (mIdx >= 0 && mIdx < 12) {
        return parseInt(iso[3], 10) + ' ' + MONTHS_HI[mIdx] + ' ' + iso[1];
      }
    }

    // 2. Date range "YYYY-MM-DD to YYYY-MM-DD"
    var range = s.match(/^(\d{4}-\d{2}-\d{2})\s+to\s+(\d{4}-\d{2}-\d{2})$/i);
    if (range) {
      return formatDateHi(range[1]) + ' से ' + formatDateHi(range[2]);
    }

    // 3. "27 Nov 2026" or "27 November 2026"
    var dmy = s.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})$/);
    if (dmy) {
      var idx = MONTH_INDEX[dmy[2].toLowerCase()];
      if (idx !== undefined) {
        return parseInt(dmy[1], 10) + ' ' + MONTHS_HI[idx] + ' ' + dmy[3];
      }
    }

    // 4. "28 Nov" or "28 November"
    var dm = s.match(/^(\d{1,2})\s+([A-Za-z]+)$/);
    if (dm) {
      var dmIdx = MONTH_INDEX[dm[2].toLowerCase()];
      if (dmIdx !== undefined) {
        return parseInt(dm[1], 10) + ' ' + MONTHS_HI[dmIdx];
      }
    }

    return str;
  }

  /** Translate month names only when explicitly requested */
  function translateMonths(str) {
    if (!str) return str;
    return str.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b/gi, function (tok) {
      var idx = MONTH_INDEX[tok.toLowerCase()];
      return idx !== undefined ? MONTHS_HI[idx] : tok;
    });
  }

  function crop(s) {
    var k = normSpaces(s);
    return CROP_NAMES[k] || s;
  }
  function commodity(s) { return crop(s); }
  function variety(s) {
    var k = normSpaces(s);
    return VARIETIES[k] || s;
  }
  function season(s) {
    var k = normSpaces(s);
    return SEASONS[k] || s;
  }
  function district(s) {
    var k = normSpaces(s);
    return DISTRICTS[k] || s;
  }
  function unit(s) {
    var k = normSpaces(s);
    return UNITS[k] || s;
  }
  function geoLevel(s) {
    var k = normSpaces(s);
    return GEO_LEVELS[k] || s;
  }
  function advType(s) {
    var k = normSpaces(s);
    return ADVISORY_TYPES[k] || s;
  }
  function ui(s) {
    var k = normSpaces(s);
    return UI[k] || s;
  }

  /**
   * Translate standalone mandi name:
   * - Exact match in MANDI_NAMES → e.g. "Siyana APMC" → "स्याना मंडी"
   * - "<City> APMC" where <City> is in DISTRICTS → "<HindiCity> मंडी"
   * - Unknown mandi stays intact English (e.g. "Muradnagar APMC")
   */
  function mandi(s) {
    var k = normSpaces(s);
    if (!k) return s;
    if (MANDI_NAMES[k]) return MANDI_NAMES[k];

    var apmc = k.match(/^(.+?)\s+APMC$/i);
    if (apmc) {
      var place = apmc[1].trim();
      if (DISTRICTS[place]) return DISTRICTS[place] + ' मंडी';
      return k;
    }

    if (DISTRICTS[k]) return DISTRICTS[k];
    return s;
  }

  /**
   * Translate mandi subtitle "Siyana APMC (Bulandshahr)" → "स्याना मंडी (बुलंदशहर)"
   * Unknown mandi part keeps English; known district translates.
   */
  function translateMandiSubtitle(raw) {
    var k = normSpaces(raw);
    var m = k.match(/^(.+?)\s*\(([^()]+)\)$/);
    if (m) {
      var mPart = mandi(m[1].trim());
      var dPart = district(m[2].trim());
      return mPart + ' (' + dPart + ')';
    }
    return mandi(k);
  }

  /** Translate Mandi arrival badge */
  function translateMandiBadge(raw) {
    var k = normSpaces(raw);
    var liveM = k.match(/^●\s*Live\s*\(([^)]+)\)$/i);
    if (liveM) {
      return '● ताज़ा भाव (' + formatDateHi(liveM[1]) + ')';
    }
    var arrPast = k.match(/^Arrival:\s*(.+?)\s*\(Past\)$/i);
    if (arrPast) {
      return 'आवक: ' + formatDateHi(arrPast[1]) + ' (पुरानी तारीख)';
    }
    var arr = k.match(/^Arrival:\s*(.+)$/i);
    if (arr) {
      return 'आवक: ' + formatDateHi(arr[1]);
    }
    if (k === 'Dated Import') return 'पुरानी तारीख का डेटा';
    return raw;
  }

  /** Translate "Wholesale modal price • per quintal (not MSP/retail)" */
  function translateMandiPriceType(raw) {
    var k = normSpaces(raw);
    var m = k.match(/^(.+?)\s*•\s*per quintal\s*\(not MSP\/retail\)$/i);
    if (m) {
      var pt = PRICE_TYPES[m[1].trim()] || m[1].trim();
      return pt + ' • प्रति क्विंटल (MSP/खुदरा भाव नहीं)';
    }
    return PRICE_TYPES[k] || raw;
  }

  /** Translate Mandi explanation note with sentence templates */
  function translateMandiExplanation(raw) {
    var k = normSpaces(raw);
    if (/^Wholesale APMC price;\s*not a retail price\.?$/i.test(k)) {
      return 'थोक मंडी (APMC) भाव; खुदरा भाव नहीं।';
    }
    var upd = k.match(/^Market page updated\s+(.+?);\s*commodity arrival row dated\s+(.+?)\.?$/i);
    if (upd) {
      return 'मंडी पेज ' + formatDateHi(upd[1]) + ' को अपडेट हुआ; इस माल की आवक की तारीख ' + formatDateHi(upd[2]) + ' है।';
    }
    var rep = k.match(/^Reported under the publisher's\s+(.+?)\s+district page;\s*market label is\s+(.+?)\.\s*Verify district attribution before district-level aggregation\.?$/i);
    if (rep) {
      return 'यह डेटा वेबसाइट के ' + district(rep[1]) + ' ज़िला पेज पर दिखा; मंडी का नाम ' + mandi(rep[2]) + ' लिखा है। ज़िला-स्तर पर जोड़ने से पहले ज़िले की जांच कर लें।';
    }
    return raw;
  }

  /**
   * Translate Source strings (both "Source: ..." and raw source fields).
   * Site names stay English inside Hindi template.
   */
  function source(raw) {
    var k = normSpaces(raw);
    var hasPrefix = /^Source:\s*/i.test(k);
    var body = hasPrefix ? k.replace(/^Source:\s*/i, '').trim() : k;
    var prefix = hasPrefix ? 'स्रोत: ' : '';

    var agDmi = body.match(/^AGMARKNET\s*\/\s*DMI data as displayed by\s+(.+)$/i);
    if (agDmi) {
      return prefix + 'AGMARKNET / DMI का डेटा (' + agDmi[1].trim() + ' के अनुसार)';
    }
    var agSite = body.match(/^AGMARKNET(?:\s+data)?\s+as displayed by\s+(.+)$/i);
    if (agSite) {
      return prefix + 'AGMARKNET का डेटा (' + agSite[1].trim() + ' के अनुसार)';
    }
    var wProv = body.match(/^Weather forecast provider retrieved\s+(.+?);\s*official IMD West UP subdivision warning checked separately$/i);
    if (wProv) {
      return prefix + 'मौसम पूर्वानुमान सेवा (' + formatDateHi(wProv[1]) + '); IMD पश्चिमी यूपी उप-मंडल चेतावनी अलग से जांची';
    }
    var imdSub = body.match(/^India Meteorological Department,\s*subdivision-wise warning issued\s+(.+)$/i);
    if (imdSub) {
      return prefix + 'भारतीय मौसम विभाग (IMD), ' + formatDateHi(imdSub[1]) + ' की उप-मंडल चेतावनी';
    }
    if (SOURCES[k]) return SOURCES[k];
    if (SOURCES[body]) return prefix + SOURCES[body];

    // If has "Source:" prefix but unknown provider, translate label and keep provider English
    if (hasPrefix) return prefix + body;
    return raw;
  }

  /**
   * Translate weather phrase segment using WEATHER_PHRASES / formatDateHi / DISTRICTS.
   * Unknown segments stay intact English.
   */
  function translateWeatherSegment(seg) {
    var k = normSpaces(seg);
    if (!k) return seg;
    var lower = k.toLowerCase();
    if (WEATHER_PHRASES[lower]) return WEATHER_PHRASES[lower];
    var d = formatDateHi(k);
    if (d !== k) return d;
    if (DISTRICTS[k]) return DISTRICTS[k];
    return k;
  }

  /**
   * Weather Title & Split Translator (rule #4):
   * Splits on ";" and "—", translates each segment via WEATHER_PHRASES, rejoins cleanly.
   */
  function translateWeatherTitle(raw) {
    var k = normSpaces(raw);
    if (FREE_TEXT[k]) return FREE_TEXT[k];

    if (k.indexOf(';') === -1 && k.indexOf('—') === -1 && k.indexOf('–') === -1) {
      return translateWeatherSegment(k);
    }

    var parts = k.split(/(\s*(?:;|—|–)\s*)/);
    var out = parts.map(function (part) {
      if (/^\s*(?:;|—|–)\s*$/.test(part)) {
        if (part.indexOf(';') !== -1) return '; ';
        if (part.indexOf('—') !== -1) return ' — ';
        return ' – ';
      }
      return translateWeatherSegment(part);
    }).join('');
    return out;
  }

  function translateWeatherBadge(raw) {
    var k = normSpaces(raw);
    var m = k.match(/^Active(?:\s*•\s*(.+))?$/i);
    if (m) {
      return m[1] ? ('चालू • ' + formatDateHi(m[1])) : 'चालू';
    }
    return raw;
  }

  function translateSkyRain(raw) {
    var k = normSpaces(raw);
    var m = k.match(/^(.+?)\s*•\s*Precipitation chance:\s*Day\s*(\d+%)\s*\/\s*Night\s*(\d+%)$/i);
    if (m) {
      var cond = translateWeatherTitle(m[1]);
      return cond + ' • बारिश की संभावना: दिन ' + m[2] + ' / रात ' + m[3];
    }
    return translateWeatherTitle(k);
  }

  function translateAirQuality(raw) {
    var k = normSpaces(raw);
    var m = k.match(/^(.+?)\s*\(forecast-provider description;\s*numeric AQI not supplied\)$/i);
    if (m) {
      var level = translateWeatherSegment(m[1]);
      return level + ' (पूर्वानुमान सेवा के अनुसार; AQI अंक उपलब्ध नहीं)';
    }
    var seg = translateWeatherSegment(k);
    return seg;
  }

  function translateImdNotice(raw) {
    var k = normSpaces(raw);
    var noWarn = k.match(/^No separate\s+(.+?)\s+subdivision warning in the\s+(.+?)\s+IMD bulletin$/i);
    if (noWarn) {
      return formatDateHi(noWarn[2]) + ' के IMD बुलेटिन में ' + district(noWarn[1]) + ' उप-मंडल की कोई अलग चेतावनी नहीं';
    }
    return WEATHER_WARNINGS[k] || raw;
  }

  function translateProdSubtitle(raw) {
    var k = normSpaces(raw);
    var parts = k.split(/\s*•\s*/);
    if (parts.length !== 2) return raw;

    var yrRaw = parts[0].trim();
    var distRaw = parts[1].trim();

    var yrHi = yrRaw;
    var ym = yrRaw.match(/^([0-9–-]+)\s*\(([^)]+)\)$/);
    if (ym && YEAR_TAGS[ym[2].trim()]) {
      yrHi = ym[1] + ' (' + YEAR_TAGS[ym[2].trim()] + ')';
    }
    return yrHi + ' • ' + district(distRaw);
  }

  function translateStatVal(raw) {
    var k = normSpaces(raw);
    if (k === '— (Not reported)') return '— (जानकारी उपलब्ध नहीं)';
    var m = k.match(/^([\d.,]+)\s+(.+)$/);
    if (m) {
      var u = unit(m[2]);
      return m[1] + ' ' + u;
    }
    return UNITS[k] || raw;
  }

  function ft(str) {
    if (!str) return str;
    var k = normSpaces(str);
    if (FREE_TEXT[k]) return FREE_TEXT[k];
    return str;
  }

  /* ═══════════════════════════════════════════════════════════════════════
   * SLOT-AWARE DOM PANEL TRANSLATION
   * ═══════════════════════════════════════════════════════════════════════ */

  function setIfChanged(el, txt) {
    if (el && el.textContent !== txt) el.textContent = txt;
  }

  function setHtmlIfChanged(el, html) {
    if (el && el.innerHTML !== html) el.innerHTML = html;
  }

  function translateMetaList(container, mapFnByLabel) {
    var items = container.querySelectorAll('.meta-item');
    items.forEach(function (item) {
      var labelEl = item.querySelector('span');
      var valEl = item.querySelector('strong');
      if (!labelEl) return;
      var labelKey = normSpaces(labelEl.textContent);
      var handler = mapFnByLabel[labelKey];
      if (!handler) return;
      if (handler.label) setIfChanged(labelEl, handler.label);
      if (valEl && handler.val) {
        setIfChanged(valEl, handler.val(valEl.textContent));
      }
    });
  }

  function translateCardFooter(card, linkText) {
    var footer = card.querySelector('.card-footer-info');
    if (!footer) return;
    var srcSpan = footer.querySelector('span');
    if (srcSpan) setIfChanged(srcSpan, source(srcSpan.textContent));
    var linkEl = footer.querySelector('a');
    if (linkEl && linkText) setIfChanged(linkEl, linkText);
  }

  function translateMandiPanel(root) {
    // Loading / Error paragraph
    var onlyP = root.children.length === 1 && root.children[0].tagName === 'P' ? root.children[0] : null;
    if (onlyP) {
      var pt = normSpaces(onlyP.textContent);
      if (pt === 'Loading verified mandi prices...') setIfChanged(onlyP, 'मंडी भाव लोड हो रहे हैं...');
      else if (pt === 'Failed to load mandi prices.') setIfChanged(onlyP, 'मंडी भाव लोड नहीं हो सके।');
      return;
    }

    // Empty state
    var empty = root.querySelector('.module-empty-state');
    if (empty) {
      var h3 = empty.querySelector('h3');
      if (h3 && normSpaces(h3.textContent) === 'Mandi Market Prices') setIfChanged(h3, 'मंडी बाज़ार भाव');
      empty.querySelectorAll('p').forEach(function (p) {
        var t = normSpaces(p.textContent);
        if (t.indexOf('No mandi price records found') === 0) {
          setIfChanged(p, 'इस चुनाव के लिए कोई मंडी भाव रिकॉर्ड नहीं मिला। जांचा हुआ डेटा जुड़ने पर यहां दिखेगा।');
        } else if (t.indexOf('Official Source: AGMARKNET') === 0) {
          setIfChanged(p, 'सरकारी स्रोत: AGMARKNET पोर्टल (agmarknet.gov.in)। कोई मनगढ़ंत डेटा नहीं।');
        }
      });
      var btn = empty.querySelector('a.btn');
      if (btn && normSpaces(btn.textContent).indexOf('AGMARKNET') !== -1) {
        setIfChanged(btn, 'AGMARKNET पर ताज़ा भाव देखें →');
      }
      return;
    }

    // Banners
    root.querySelectorAll(':scope > p.geo-disclaimer').forEach(function (banner) {
      var t = normSpaces(banner.textContent);
      if (t.indexOf('All figures are Wholesale Modal Prices') === 0) {
        setHtmlIfChanged(
          banner,
          'सभी भाव <strong>थोक भाव हैं (प्रति क्विंटल = 100 किलो)</strong>। ये खुदरा भाव या MSP नहीं हैं। हर कार्ड पर <strong>AGMARKNET में दर्ज आवक की तारीख</strong> दिखाई गई है।'
        );
      } else if (t.indexOf('Hapur District Coverage Note:') === 0) {
        setHtmlIfChanged(
          banner,
          '<strong>हापुड़ ज़िला कवरेज नोट:</strong> 27 नवंबर के अपडेट में हापुड़ ज़िले की मंडी का कोई नया जांचा हुआ डेटा नहीं मिला (गाज़ियाबाद के साथ जुड़ी प्रविष्टियां अलग रखी गईं)। नीचे केवल पुराने रिकॉर्ड दिखाए गए हैं।'
        );
      }
    });

    // Price cards
    root.querySelectorAll('.price-card').forEach(function (card) {
      var titleEl = card.querySelector('.card-title');
      if (titleEl) setIfChanged(titleEl, commodity(titleEl.textContent));

      var subEl = card.querySelector('.card-top > div > span');
      if (subEl) setIfChanged(subEl, translateMandiSubtitle(subEl.textContent));

      var badgeEl = card.querySelector('.card-badge');
      if (badgeEl) setIfChanged(badgeEl, translateMandiBadge(badgeEl.textContent));

      var typeEl = card.querySelector('.mandi-price-type-label');
      if (typeEl) setIfChanged(typeEl, translateMandiPriceType(typeEl.textContent));

      var unitSpan = card.querySelector('.price-highlight span');
      if (unitSpan) setIfChanged(unitSpan, unit(unitSpan.textContent));

      translateMetaList(card, {
        'Variety:':      { label: 'किस्म:', val: variety },
        'Min / Max:':    { label: 'सबसे कम / सबसे ज़्यादा:', val: null },
        'Arrival Date:': { label: 'आवक की तारीख:', val: formatDateHi }
      });

      var expEl = card.querySelector('.mandi-explanation-note');
      if (expEl) setIfChanged(expEl, translateMandiExplanation(expEl.textContent));

      translateCardFooter(card, 'स्रोत →');
    });
  }

  function translateWeatherPanel(root) {
    // Loading / Error paragraph
    var onlyP = root.children.length === 1 && root.children[0].tagName === 'P' ? root.children[0] : null;
    if (onlyP) {
      var pt = normSpaces(onlyP.textContent);
      if (pt === 'Loading weather advisories...') setIfChanged(onlyP, 'मौसम परामर्श लोड हो रहा है...');
      else if (pt === 'Failed to load weather advisories.') setIfChanged(onlyP, 'मौसम परामर्श लोड नहीं हो सका।');
      return;
    }

    // Empty state
    var empty = root.querySelector('.module-empty-state');
    if (empty) {
      var h3 = empty.querySelector('h3');
      if (h3 && normSpaces(h3.textContent) === 'Agricultural Weather Advisories') setIfChanged(h3, 'खेती-किसानी मौसम सलाह');
      empty.querySelectorAll('p').forEach(function (p) {
        var t = normSpaces(p.textContent);
        if (t.indexOf('No active weather advisories published') === 0) {
          var exp = t.match(/\((\d+)\s+past-validity advisory/);
          var extra = exp ? ' (' + exp[1] + ' पुरानी सलाह समय पूरा होने पर हटा दी गई है।)' : '';
          setIfChanged(p, 'इस चुनाव के लिए अभी कोई सक्रिय मौसम सलाह नहीं है।' + extra + ' ताज़ा मौसम जानकारी सीधे IMD द्वारा दी जाती है।');
        } else if (t.indexOf('Official Source: India Meteorological Department') === 0) {
          setIfChanged(p, 'सरकारी स्रोत: भारतीय मौसम विभाग (IMD मौसम)।');
        }
      });
      var btn = empty.querySelector('a.btn');
      if (btn && normSpaces(btn.textContent).indexOf('IMD Mausam') !== -1) {
        setIfChanged(btn, 'IMD का सरकारी पोर्टल खोलें →');
      }
      return;
    }

    // Banner
    root.querySelectorAll(':scope > p.geo-disclaimer').forEach(function (banner) {
      var t = normSpaces(banner.textContent);
      if (t.indexOf('Forecast vs Official IMD Warnings:') === 0) {
        var dm = t.match(/IMD's\s+(\d{1,2}\s+[A-Za-z]+)\s+Dense Fog/i);
        var dHi = dm ? formatDateHi(dm[1]) : '28 नवंबर';
        setHtmlIfChanged(
          banner,
          '<strong>पूर्वानुमान और IMD की सरकारी चेतावनी में फ़र्क:</strong> तापमान, धुंधली धूप और बारिश की संभावना पूर्वानुमान देने वाली सेवा से आई है (AQI का अंक उपलब्ध नहीं)। IMD की ' + dHi + ' की घना कोहरा चेतावनी <strong>पश्चिमी यूपी के अलग-अलग जगहों के लिए</strong> है, किसी एक ज़िले के लिए पक्की चेतावनी नहीं है।'
        );
      }
    });

    // Weather cards
    root.querySelectorAll('.crop-card').forEach(function (card) {
      var titleEl = card.querySelector('.card-title');
      if (titleEl) setIfChanged(titleEl, translateWeatherTitle(titleEl.textContent));

      var locEl = card.querySelector('.card-top > div > span');
      if (locEl) {
        var locTxt = normSpaces(locEl.textContent);
        var bm = locTxt.match(/^(.+?)\s*\(([^()]+)\)$/);
        // Careful: district itself may end with "(NWPZ)" or "(sub-division level...)"!
        if (DISTRICTS[locTxt]) {
          setIfChanged(locEl, DISTRICTS[locTxt]);
        } else if (bm && DISTRICTS[bm[1].trim()]) {
          setIfChanged(locEl, DISTRICTS[bm[1].trim()] + ' (' + district(bm[2].trim()) + ')');
        } else {
          setIfChanged(locEl, district(locTxt));
        }
      }

      var badgeEl = card.querySelector('.card-badge');
      if (badgeEl) setIfChanged(badgeEl, translateWeatherBadge(badgeEl.textContent));

      translateMetaList(card, {
        'Category:':         { label: 'श्रेणी:', val: advType },
        'Issued / Checked:': { label: 'जारी / जांचा:', val: formatDateHi },
        'Valid Date:':       { label: 'वैधता:', val: formatDateHi }
      });

      // Forecast sub-box
      var fbox = card.querySelector('.weather-forecast-box');
      if (fbox) {
        var subLbl = fbox.querySelector('.weather-subbox-label');
        if (subLbl) {
          var sm = normSpaces(subLbl.textContent).match(/^Forecast Summary\s*\(([^)]+)\)$/i);
          if (sm) {
            var typeHi = translateWeatherSegment(sm[1]);
            setIfChanged(subLbl, 'पूर्वानुमान सारांश (' + typeHi + ')');
          }
        }
        translateMetaList(fbox, {
          'Forecast Temp:':   { label: 'अनुमानित तापमान:', val: null }, // keep 12°C – 25°C unchanged
          'Sky / Rain Prob:': { label: 'आकाश / बारिश की संभावना:', val: translateSkyRain },
          'Air Quality:':     { label: 'हवा की गुणवत्ता:', val: translateAirQuality }
        });
      }

      // IMD Warning box
      var wbox = card.querySelector('.weather-imd-warning-box');
      if (wbox) {
        var wStrong = wbox.querySelector('strong');
        if (wStrong && normSpaces(wStrong.textContent).indexOf('Official IMD Subdivision Warning') === 0) {
          setIfChanged(wStrong, 'IMD की सरकारी चेतावनी (अलग-अलग जगहों के लिए, किसी एक ज़िले के लिए नहीं):');
        }
        var divs = wbox.querySelectorAll('div');
        if (divs[0]) {
          var wt = normSpaces(divs[0].textContent);
          var wtHi = WEATHER_WARNINGS[wt] || WEATHER_PHRASES[wt.toLowerCase()];
          if (wtHi) setIfChanged(divs[0], wtHi);
        }
        if (divs[1]) {
          var st = normSpaces(divs[1].textContent);
          var sm2 = st.match(/^Scope:\s*(.+)$/i);
          if (sm2) {
            var sc = sm2[1].trim();
            setIfChanged(divs[1], 'दायरा: ' + (WARNING_SCOPES[sc] || sc));
          }
        }
      }

      // IMD Neutral box
      var nbox = card.querySelector('.weather-imd-neutral-box');
      if (nbox) {
        var nStrong = nbox.querySelector('strong');
        if (nStrong && normSpaces(nStrong.textContent).indexOf('Official IMD Subdivision Bulletin') === 0) {
          // Rebuild cleanly with translated notice
          var fullN = normSpaces(nbox.textContent).replace(/^Official IMD Subdivision Bulletin:\s*/i, '').trim();
          setHtmlIfChanged(nbox, '<strong>IMD उप-मंडल बुलेटिन:</strong> ' + translateImdNotice(fullN));
        }
      }

      // Farmer guidance / description paragraph
      var summaryP = card.querySelector(':scope > div > p');
      if (summaryP) {
        var sk = normSpaces(summaryP.textContent);
        if (FREE_TEXT[sk]) setIfChanged(summaryP, FREE_TEXT[sk]);
      }

      translateCardFooter(card, 'IMD बुलेटिन →');
    });

    // Bottom expired advisories note
    root.querySelectorAll(':scope > p:not(.geo-disclaimer)').forEach(function (noteP) {
      var nt = normSpaces(noteP.textContent);
      var nm = nt.match(/^Note:\s*(\d+)\s+expired advisor(?:y has|ies have) passed validity and (?:is|are) not displayed as active\.?$/i);
      if (nm) {
        setIfChanged(noteP, 'नोट: ' + nm[1] + ' पुरानी सलाह की वैधता समाप्त हो चुकी है, इसलिए सक्रिय सूची में नहीं दिखाई गई है।');
      }
    });
  }

  function translateProductionPanel(root) {
    // Loading / Error paragraph
    var onlyP = root.children.length === 1 && root.children[0].tagName === 'P' ? root.children[0] : null;
    if (onlyP) {
      var pt = normSpaces(onlyP.textContent);
      if (pt === 'Loading production statistics...') setIfChanged(onlyP, 'उत्पादन आंकड़े लोड हो रहे हैं...');
      else if (pt === 'Failed to load production statistics.') setIfChanged(onlyP, 'उत्पादन आंकड़े लोड नहीं हो सके।');
      return;
    }

    // Empty state
    var empty = root.querySelector('.module-empty-state');
    if (empty) {
      var h3 = empty.querySelector('h3');
      if (h3 && normSpaces(h3.textContent) === 'Historical Production Statistics') setIfChanged(h3, 'पिछले सालों के उत्पादन आंकड़े');
      empty.querySelectorAll('p').forEach(function (p) {
        var t = normSpaces(p.textContent);
        if (t.indexOf('No production statistics currently loaded') === 0) {
          setIfChanged(p, 'इस फिल्टर के लिए कोई उत्पादन आंकड़ा नहीं मिला। ज़िला-स्तर और उत्तर प्रदेश राज्य-स्तर के आंकड़े अलग-अलग रखे गए हैं और कोई भी अधूरा आंकड़ा मनगढ़ंत नहीं जोड़ा जाता।');
        } else if (t.indexOf('Source: UP Agriculture Statistics') === 0) {
          setIfChanged(p, 'स्रोत: UP कृषि सांख्यिकी निदेशालय एवं DES।');
        }
      });
      var btn = empty.querySelector('a.btn');
      if (btn && normSpaces(btn.textContent).indexOf('UP Agriculture Statistics') !== -1) {
        setIfChanged(btn, 'UP कृषि सांख्यिकी पोर्टल देखें →');
      }
      return;
    }

    // Section headings & subtitles
    root.querySelectorAll(':scope > div > h3').forEach(function (h3) {
      var t = normSpaces(h3.textContent);
      if (t === 'District-Level Production Statistics') {
        setIfChanged(h3, 'ज़िला-स्तरीय उत्पादन आंकड़े');
      } else {
        var sm = t.match(/^Uttar Pradesh State-Level Totals\s*&\s*([0-9–-]+)\s*Advance Estimates$/i);
        if (sm) {
          setIfChanged(h3, 'उत्तर प्रदेश राज्य-स्तरीय कुल आंकड़े और ' + sm[1] + ' अग्रिम अनुमान');
        }
      }
    });

    root.querySelectorAll(':scope > div > p').forEach(function (p) {
      var t = normSpaces(p.textContent);
      if (t === 'Official district-wise Area, Production and Yield (APY) records.') {
        setIfChanged(p, 'सरकारी ज़िलेवार रकबा, उत्पादन और पैदावार (APY) के आंकड़े।');
      } else if (t.indexOf('State-wide Uttar Pradesh figures are shown separately') === 0) {
        setIfChanged(p, 'UP के राज्य-स्तरीय आंकड़े ज़िला डेटा से अलग दिखाए गए हैं। जो ज़िला आंकड़े या रकबा/पैदावार उपलब्ध नहीं हैं, वे खाली छोड़े गए हैं।');
      }
    });

    // Production cards
    root.querySelectorAll('.crop-card').forEach(function (card) {
      var titleEl = card.querySelector('.card-title');
      if (titleEl) setIfChanged(titleEl, crop(titleEl.textContent));

      var subEl = card.querySelector('.card-top > div > span');
      if (subEl) setIfChanged(subEl, translateProdSubtitle(subEl.textContent));

      var badgeEl = card.querySelector('.card-badge');
      if (badgeEl) setIfChanged(badgeEl, geoLevel(badgeEl.textContent));

      translateMetaList(card, {
        'Cultivated Area:':  { label: 'रकबा (खेती का क्षेत्र):', val: translateStatVal },
        'Total Production:': { label: 'कुल उत्पादन:', val: translateStatVal },
        'Yield:':            { label: 'पैदावार:', val: translateStatVal }
      });

      translateCardFooter(card, 'रिपोर्ट देखें →');
    });
  }

  /* ═══════════════════════════════════════════════════════════════════════
   * PUBLIC CONTAINER DISPATCHER
   * ═══════════════════════════════════════════════════════════════════════ */

  function getLang() {
    return (window.VillageHubI18n && window.VillageHubI18n.getLang)
      ? window.VillageHubI18n.getLang() : 'en';
  }

  function translateContainer(root) {
    if (!root || getLang() !== 'hi') return;
    var id = root.id || '';
    if (id === 'mandi-prices-content') {
      translateMandiPanel(root);
    } else if (id === 'weather-content' || id === 'weather-advisory-content') {
      translateWeatherPanel(root);
    } else if (id === 'production-stats-content') {
      translateProductionPanel(root);
    }
  }

  var KISAN_PANEL_IDS = [
    'mandi-prices-content',
    'weather-content',
    'weather-advisory-content',
    'production-stats-content'
  ];

  /** Translate static footers in tabs 2, 3, 4 cleanly with EN restoration support */
  function translateStaticFooters() {
    var lang = getLang();
    var panelIds = ['panel-mandi-prices', 'panel-weather', 'panel-production'];
    panelIds.forEach(function (pid) {
      var panel = document.getElementById(pid);
      if (!panel) return;
      panel.querySelectorAll('.module-source-footer span').forEach(function (sp) {
        if (!sp.hasAttribute('data-en')) {
          sp.setAttribute('data-en', normSpaces(sp.textContent));
        }
        var en = sp.getAttribute('data-en');
        setIfChanged(sp, lang === 'hi' ? source(en) : en);
      });
    });
  }

  /** Translate all three panels + static footers */
  function translateAllKisanPanels() {
    KISAN_PANEL_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) translateContainer(el);
    });
    translateStaticFooters();
  }

  /* ─── Filter dropdown translation ───────────────────────────────────── */
  function translateKisanFilters() {
    var lang = getLang();
    var selects = [
      'mandi-filter-district', 'mandi-filter-commodity',
      'weather-filter-district',
      'prod-filter-level', 'prod-filter-district', 'prod-filter-crop'
    ];

    selects.forEach(function (id) {
      var sel = document.getElementById(id);
      if (!sel) return;
      sel.querySelectorAll('option').forEach(function (opt) {
        if (!opt.hasAttribute('data-en')) {
          opt.setAttribute('data-en', normSpaces(opt.textContent));
        }
        var en = opt.getAttribute('data-en');
        if (lang !== 'hi') {
          setIfChanged(opt, en);
          return;
        }
        var hi = UI[en] || DISTRICTS[en] || CROP_NAMES[en] || GEO_LEVELS[en] || SEASONS[en] || en;
        setIfChanged(opt, hi);
      });
    });

    translateStaticFooters();
  }

  /* ═══════════════════════════════════════════════════════════════════════
   * MUTATION OBSERVER: watch dynamic innerHTML swaps in tabs 2, 3, 4
   * ═══════════════════════════════════════════════════════════════════════ */
  function observePanel(panelId) {
    var el = document.getElementById(panelId);
    if (!el) return;
    var observer = new MutationObserver(function () {
      if (getLang() === 'hi') translateContainer(el);
    });
    observer.observe(el, { childList: true, subtree: false });
  }

  /* ═══════════════════════════════════════════════════════════════════════
   * BOOT
   * ═══════════════════════════════════════════════════════════════════════ */
  function boot() {
    if (!document.getElementById('kisan-tabs')) return;

    KISAN_PANEL_IDS.forEach(observePanel);
    translateKisanFilters();
    translateAllKisanPanels();

    window.addEventListener('vh_language_changed', function () {
      translateKisanFilters();
      setTimeout(translateAllKisanPanels, 80);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  /* ─── Export for inspection & testing ────────────────────────────────── */
  window.KISAN_HI = {
    cropNames:      CROP_NAMES,
    varieties:      VARIETIES,
    seasons:        SEASONS,
    districts:      DISTRICTS,
    mandiNames:     MANDI_NAMES,
    commodities:    CROP_NAMES,
    units:          UNITS,
    geoLevels:      GEO_LEVELS,
    advisoryTypes:  ADVISORY_TYPES,
    weatherPhrases: WEATHER_PHRASES,
    sources:        SOURCES,
    ui:             UI,
    freeText:       FREE_TEXT,
    helpers: {
      crop: crop, commodity: commodity, variety: variety, season: season,
      district: district, mandi: mandi, unit: unit, geoLevel: geoLevel,
      advType: advType, source: source, ft: ft, ui: ui,
      formatDateHi: formatDateHi, translateMonths: translateMonths,
      translateMandiSubtitle: translateMandiSubtitle,
      translateWeatherTitle: translateWeatherTitle
    },
    translateContainer:       translateContainer,
    translateAllKisanPanels:  translateAllKisanPanels,
    translateKisanFilters:    translateKisanFilters
  };

})();
