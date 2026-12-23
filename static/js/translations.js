// All the words shown on the site, in every language.
// To add a language: copy the "en" block, give it a new code, and translate each line.
// Arabic and Urdu are written right to left (see RTL_LANGUAGES in app.js).
// These translations should be checked by a native speaker before launch.

const TRANSLATIONS = {
  en: {
    home: "Home",
    changeLanguage: "Change language",
    loginHeading: "How would you like to continue?",
    quickLogin: "Quick login",
    quickLoginNote: "Use your email and phone number. No password needed.",
    email: "Email address",
    phone: "Phone number",
    continue: "Continue",
    formError: "Please enter your email address and phone number.",
    guest: "Continue as guest",
    guestNote: "Take a test without saving your results.",
    chooseTest: "Which test would you like to try?",
    clockTest: "The clock-drawing test",
    memoryTest: "The picture memory test",
    dotsTest: "The join-the-dots test",
    learnMore: "Learn more about the tests",
    comingSoon: "This part is not ready yet."
  },

  ar: {
    home: "الرئيسية",
    changeLanguage: "تغيير اللغة",
    loginHeading: "كيف تريد المتابعة؟",
    quickLogin: "تسجيل دخول سريع",
    quickLoginNote: "استخدم بريدك الإلكتروني ورقم هاتفك. لا حاجة لكلمة مرور.",
    email: "البريد الإلكتروني",
    phone: "رقم الهاتف",
    continue: "متابعة",
    formError: "يرجى إدخال بريدك الإلكتروني ورقم هاتفك.",
    guest: "المتابعة كضيف",
    guestNote: "أجرِ اختباراً دون حفظ نتائجك.",
    chooseTest: "أي اختبار تود أن تجرب؟",
    clockTest: "اختبار رسم الساعة",
    memoryTest: "اختبار تذكر الصور",
    dotsTest: "اختبار توصيل النقاط",
    learnMore: "اعرف المزيد عن الاختبارات",
    comingSoon: "هذا الجزء غير جاهز بعد."
  },

  hi: {
    home: "होम",
    changeLanguage: "भाषा बदलें",
    loginHeading: "आप कैसे आगे बढ़ना चाहेंगे?",
    quickLogin: "जल्दी लॉग इन करें",
    quickLoginNote: "अपना ईमेल और फ़ोन नंबर इस्तेमाल करें। पासवर्ड की ज़रूरत नहीं है।",
    email: "ईमेल पता",
    phone: "फ़ोन नंबर",
    continue: "आगे बढ़ें",
    formError: "कृपया अपना ईमेल और फ़ोन नंबर दर्ज करें।",
    guest: "मेहमान के रूप में जारी रखें",
    guestNote: "अपने परिणाम सहेजे बिना टेस्ट दें।",
    chooseTest: "आप कौन सा टेस्ट करना चाहेंगे?",
    clockTest: "घड़ी बनाने का टेस्ट",
    memoryTest: "चित्र याद रखने का टेस्ट",
    dotsTest: "बिंदु जोड़ने का टेस्ट",
    learnMore: "टेस्ट के बारे में और जानें",
    comingSoon: "यह हिस्सा अभी तैयार नहीं है।"
  },

  ur: {
    home: "ہوم",
    changeLanguage: "زبان تبدیل کریں",
    loginHeading: "آپ کیسے آگے بڑھنا چاہیں گے؟",
    quickLogin: "فوری لاگ اِن",
    quickLoginNote: "اپنا ای میل اور فون نمبر استعمال کریں۔ پاس ورڈ کی ضرورت نہیں۔",
    email: "ای میل ایڈریس",
    phone: "فون نمبر",
    continue: "جاری رکھیں",
    formError: "براہ کرم اپنا ای میل اور فون نمبر درج کریں۔",
    guest: "مہمان کے طور پر جاری رکھیں",
    guestNote: "اپنے نتائج محفوظ کیے بغیر ٹیسٹ دیں۔",
    chooseTest: "آپ کون سا ٹیسٹ آزمانا چاہیں گے؟",
    clockTest: "گھڑی بنانے کا ٹیسٹ",
    memoryTest: "تصویر یاد رکھنے کا ٹیسٹ",
    dotsTest: "نقطے ملانے کا ٹیسٹ",
    learnMore: "ٹیسٹس کے بارے میں مزید جانیں",
    comingSoon: "یہ حصہ ابھی تیار نہیں ہے۔"
  },

  ml: {
    home: "ഹോം",
    changeLanguage: "ഭാഷ മാറ്റുക",
    loginHeading: "നിങ്ങൾ എങ്ങനെ തുടരാൻ ആഗ്രഹിക്കുന്നു?",
    quickLogin: "വേഗത്തിൽ ലോഗിൻ ചെയ്യുക",
    quickLoginNote: "നിങ്ങളുടെ ഇമെയിലും ഫോൺ നമ്പറും ഉപയോഗിക്കുക. പാസ്‌വേഡ് ആവശ്യമില്ല.",
    email: "ഇമെയിൽ വിലാസം",
    phone: "ഫോൺ നമ്പർ",
    continue: "തുടരുക",
    formError: "ദയവായി നിങ്ങളുടെ ഇമെയിലും ഫോൺ നമ്പറും നൽകുക.",
    guest: "അതിഥിയായി തുടരുക",
    guestNote: "ഫലങ്ങൾ സേവ് ചെയ്യാതെ ടെസ്റ്റ് ചെയ്യുക.",
    chooseTest: "ഏത് ടെസ്റ്റ് ചെയ്യാനാണ് നിങ്ങൾ ആഗ്രഹിക്കുന്നത്?",
    clockTest: "ക്ലോക്ക് വരയ്ക്കൽ ടെസ്റ്റ്",
    memoryTest: "ചിത്ര ഓർമ്മ ടെസ്റ്റ്",
    dotsTest: "കുത്തുകൾ യോജിപ്പിക്കൽ ടെസ്റ്റ്",
    learnMore: "ടെസ്റ്റുകളെക്കുറിച്ച് കൂടുതൽ അറിയുക",
    comingSoon: "ഈ ഭാഗം ഇതുവരെ തയ്യാറായിട്ടില്ല."
  },

  bn: {
    home: "হোম",
    changeLanguage: "ভাষা পরিবর্তন করুন",
    loginHeading: "আপনি কীভাবে এগোতে চান?",
    quickLogin: "দ্রুত লগইন",
    quickLoginNote: "আপনার ইমেল ও ফোন নম্বর ব্যবহার করুন। কোনো পাসওয়ার্ড লাগবে না।",
    email: "ইমেল ঠিকানা",
    phone: "ফোন নম্বর",
    continue: "এগিয়ে যান",
    formError: "অনুগ্রহ করে আপনার ইমেল ও ফোন নম্বর লিখুন।",
    guest: "অতিথি হিসেবে এগিয়ে যান",
    guestNote: "ফলাফল সেভ না করেই একটি টেস্ট দিন।",
    chooseTest: "আপনি কোন টেস্টটি দিতে চান?",
    clockTest: "ঘড়ি আঁকার টেস্ট",
    memoryTest: "ছবি মনে রাখার টেস্ট",
    dotsTest: "বিন্দু জোড়ার টেস্ট",
    learnMore: "টেস্টগুলো সম্পর্কে আরও জানুন",
    comingSoon: "এই অংশটি এখনও তৈরি হয়নি।"
  }
};
