// The words used in the picture memory test, in every language.
// The three steps on the instructions page reuse memoryStep1-3 from learn-more-text.js.
// These translations should be checked by a native speaker before launch.

const MEMORY_TEXT = {
  en: {
    memoryIntro: "In this test you will look at some pictures and try to remember them.",
    memoryIntroTip: "There are no trick questions. Just do your best.",
    learnTitle: "Remember these five pictures",
    learnText: "Tap each picture as you look at it. Try to remember them, because we will ask you about them later.",
    lookedAll: "I have looked at them all",
    oddTitle: "A different short task",
    oddText: "In each group, one shape is different from the others. Tap the different one as quickly as you can.",
    oddPlay: "Tap the shape that is different.",
    recallTitle: "Now, the pictures",
    recallText: "Do you remember the five pictures from the beginning? On the next screen, tap each picture you saw, then tap \"I have finished\".",
    recallPlay: "Tap the pictures you saw earlier.",
    rememberedLabel: "Pictures remembered",
    wrongPicks: "Other pictures chosen"
  },

  ar: {
    memoryIntro: "في هذا الاختبار ستنظر إلى بعض الصور وتحاول تذكّرها.",
    memoryIntroTip: "لا توجد أسئلة خادعة. فقط ابذل قصارى جهدك.",
    learnTitle: "تذكّر هذه الصور الخمس",
    learnText: "اضغط على كل صورة وأنت تنظر إليها. حاول أن تتذكرها، لأننا سنسألك عنها لاحقاً.",
    lookedAll: "نظرت إليها كلها",
    oddTitle: "مهمة قصيرة مختلفة",
    oddText: "في كل مجموعة، هناك شكل واحد مختلف عن الباقي. اضغط على الشكل المختلف بأسرع ما يمكن.",
    oddPlay: "اضغط على الشكل المختلف.",
    recallTitle: "والآن، الصور",
    recallText: "هل تتذكر الصور الخمس من البداية؟ في الشاشة التالية، اضغط على كل صورة رأيتها، ثم اضغط \"انتهيت\".",
    recallPlay: "اضغط على الصور التي رأيتها سابقاً.",
    rememberedLabel: "الصور التي تذكّرتها",
    wrongPicks: "صور أخرى تم اختيارها"
  },

  hi: {
    memoryIntro: "इस टेस्ट में आप कुछ तस्वीरें देखेंगे और उन्हें याद रखने की कोशिश करेंगे।",
    memoryIntroTip: "कोई चालाकी वाले सवाल नहीं हैं। बस अपनी पूरी कोशिश करें।",
    learnTitle: "इन पाँच तस्वीरों को याद रखें",
    learnText: "हर तस्वीर को देखते समय उस पर टैप करें। इन्हें याद रखने की कोशिश करें, क्योंकि हम बाद में इनके बारे में पूछेंगे।",
    lookedAll: "मैंने सब देख लीं",
    oddTitle: "एक अलग छोटा काम",
    oddText: "हर समूह में एक आकार बाकी से अलग है। उस अलग आकार पर जितनी जल्दी हो सके टैप करें।",
    oddPlay: "जो आकार अलग है उस पर टैप करें।",
    recallTitle: "अब, तस्वीरें",
    recallText: "क्या आपको शुरुआत की पाँच तस्वीरें याद हैं? अगली स्क्रीन पर, हर वह तस्वीर टैप करें जो आपने देखी थी, फिर \"मैंने पूरा कर लिया\" पर टैप करें।",
    recallPlay: "जो तस्वीरें आपने पहले देखी थीं उन पर टैप करें।",
    rememberedLabel: "याद रही तस्वीरें",
    wrongPicks: "चुनी गई दूसरी तस्वीरें"
  },

  ur: {
    memoryIntro: "اس ٹیسٹ میں آپ کچھ تصویریں دیکھیں گے اور انہیں یاد رکھنے کی کوشش کریں گے۔",
    memoryIntroTip: "کوئی چالاکی والے سوال نہیں ہیں۔ بس اپنی پوری کوشش کریں۔",
    learnTitle: "ان پانچ تصویروں کو یاد رکھیں",
    learnText: "ہر تصویر کو دیکھتے وقت اس پر ٹیپ کریں۔ انہیں یاد رکھنے کی کوشش کریں، کیونکہ ہم بعد میں ان کے بارے میں پوچھیں گے۔",
    lookedAll: "میں نے سب دیکھ لیں",
    oddTitle: "ایک مختلف مختصر کام",
    oddText: "ہر گروپ میں ایک شکل باقی سے مختلف ہے۔ اس مختلف شکل پر جتنی جلدی ہو سکے ٹیپ کریں۔",
    oddPlay: "جو شکل مختلف ہے اس پر ٹیپ کریں۔",
    recallTitle: "اب، تصویریں",
    recallText: "کیا آپ کو شروع کی پانچ تصویریں یاد ہیں؟ اگلی اسکرین پر، ہر وہ تصویر ٹیپ کریں جو آپ نے دیکھی تھی، پھر \"میں نے مکمل کر لیا\" پر ٹیپ کریں۔",
    recallPlay: "جو تصویریں آپ نے پہلے دیکھی تھیں ان پر ٹیپ کریں۔",
    rememberedLabel: "یاد رہی تصویریں",
    wrongPicks: "منتخب کی گئی دوسری تصویریں"
  },

  ml: {
    memoryIntro: "ഈ ടെസ്റ്റിൽ നിങ്ങൾ ചില ചിത്രങ്ങൾ നോക്കി അവ ഓർക്കാൻ ശ്രമിക്കും.",
    memoryIntroTip: "കുസൃതി ചോദ്യങ്ങളൊന്നുമില്ല. നിങ്ങളാൽ കഴിയുന്നത് ചെയ്യുക.",
    learnTitle: "ഈ അഞ്ച് ചിത്രങ്ങൾ ഓർക്കുക",
    learnText: "ഓരോ ചിത്രവും നോക്കുമ്പോൾ അതിൽ ടാപ്പ് ചെയ്യുക. അവ ഓർക്കാൻ ശ്രമിക്കുക, കാരണം പിന്നീട് ഞങ്ങൾ അവയെക്കുറിച്ച് ചോദിക്കും.",
    lookedAll: "ഞാൻ എല്ലാം നോക്കി",
    oddTitle: "മറ്റൊരു ചെറിയ ജോലി",
    oddText: "ഓരോ കൂട്ടത്തിലും ഒരു രൂപം മറ്റുള്ളവയിൽ നിന്ന് വ്യത്യസ്തമാണ്. ആ വ്യത്യസ്ത രൂപത്തിൽ കഴിയുന്നത്ര വേഗത്തിൽ ടാപ്പ് ചെയ്യുക.",
    oddPlay: "വ്യത്യസ്തമായ രൂപത്തിൽ ടാപ്പ് ചെയ്യുക.",
    recallTitle: "ഇനി, ചിത്രങ്ങൾ",
    recallText: "തുടക്കത്തിലെ അഞ്ച് ചിത്രങ്ങൾ ഓർമ്മയുണ്ടോ? അടുത്ത സ്ക്രീനിൽ, നിങ്ങൾ കണ്ട ഓരോ ചിത്രത്തിലും ടാപ്പ് ചെയ്ത്, \"ഞാൻ പൂർത്തിയാക്കി\" ടാപ്പ് ചെയ്യുക.",
    recallPlay: "നേരത്തെ കണ്ട ചിത്രങ്ങളിൽ ടാപ്പ് ചെയ്യുക.",
    rememberedLabel: "ഓർത്ത ചിത്രങ്ങൾ",
    wrongPicks: "തിരഞ്ഞെടുത്ത മറ്റ് ചിത്രങ്ങൾ"
  },

  tl: {
    memoryIntro: "Sa pagsusulit na ito, titingin ka sa ilang larawan at susubukang tandaan ang mga ito.",
    memoryIntroTip: "Walang mga panlilinlang na tanong. Gawin mo lang ang makakaya mo.",
    learnTitle: "Tandaan ang limang larawang ito",
    learnText: "I-tap ang bawat larawan habang tinitingnan mo ito. Subukang tandaan ang mga ito, dahil itatanong namin ang tungkol sa mga ito mamaya.",
    lookedAll: "Natingnan ko na lahat",
    oddTitle: "Isang ibang maikling gawain",
    oddText: "Sa bawat grupo, may isang hugis na iba sa iba. I-tap ang naiibang hugis nang pinakamabilis na kaya mo.",
    oddPlay: "I-tap ang hugis na naiiba.",
    recallTitle: "Ngayon, ang mga larawan",
    recallText: "Naaalala mo ba ang limang larawan mula sa simula? Sa susunod na screen, i-tap ang bawat larawang nakita mo, tapos i-tap ang \"Tapos na ako\".",
    recallPlay: "I-tap ang mga larawang nakita mo kanina.",
    rememberedLabel: "Mga larawang naalala",
    wrongPicks: "Ibang larawang napili"
  }
};

Object.keys(MEMORY_TEXT).forEach(function (code) {
  Object.assign(TRANSLATIONS[code], MEMORY_TEXT[code]);
});
