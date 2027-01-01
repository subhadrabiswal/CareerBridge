// 5 quick interest questions mapped across all 12 career areas (in English, Hindi, and Odia)

export const INTEREST_QUESTIONS = [
  {
    id: 'iq1',
    question: {
      en: 'Which weekend activity sounds most exciting to you?',
      hi: 'छुट्टी के दिन कौन-सा काम करना आपको सबसे अच्छा लगता है?',
      or: 'ଛୁଟି ଦିନରେ କେଉଁ କାମ କରିବାକୁ ଆପଣଙ୍କୁ ସବୁଠାରୁ ଭଲ ଲାଗେ?',
    },
    options: [
      {
        label: {
          en: 'Fixing a mobile app, computer, or electronic gadget',
          hi: 'मोबाइल ऐप, कंप्यूटर या कोई गैजेट सीखना या ठीक करना',
          or: 'ମୋବାଇଲ୍ ଆପ୍, କମ୍ପ୍ୟୁଟର କିମ୍ବା ଗ୍ୟାଜେଟ୍ ସଜାଡ଼ିବା',
        },
        interest: 'engineering',
      },
      {
        label: {
          en: 'Drawing posters, painting, music, or making crafts',
          hi: 'चित्र बनाना, संगीत या हस्तकला करना',
          or: 'ଚିତ୍ର ଆଙ୍କିବା, ସଙ୍ଗୀତ କିମ୍ବା ହସ୍ତଶିଳ୍ପ କରିବା',
        },
        interest: 'creative',
      },
      {
        label: {
          en: 'Helping younger students understand a school lesson',
          hi: 'छोटे बच्चों को स्कूल का पाठ समझाने में मदद करना',
          or: 'ସାନ ପିଲାଙ୍କୁ ସ୍କୁଲ୍ ପାଠ ବୁଝାଇବାରେ ସାହାଯ୍ୟ କରିବା',
        },
        interest: 'teaching',
      },
      {
        label: {
          en: 'Helping run a family shop or tracking sales',
          hi: 'परिवार की दुकान चलाने या बिक्री का हिसाब रखने में मदद करना',
          or: 'ପରିବାର ଦୋକାନ ଚଳାଇବା ବା ବିକ୍ରି ହିସାବ ରଖିବା',
        },
        interest: 'business',
      },
    ],
  },
  {
    id: 'iq2',
    question: {
      en: 'If you visit a district fair or exhibition, which stall do you stop at first?',
      hi: 'यदि आप किसी जिले के मेले या प्रदर्शनी में जाएं, तो सबसे पहले किस स्टॉल पर रुकेंगे?',
      or: 'ଯଦି ଆପଣ କୌଣସି ଜିଲ୍ଲା ମେଳା ବା ପ୍ରଦର୍ଶନୀକୁ ଯାଆନ୍ତି, ପ୍ରଥମେ କେଉଁ ଷ୍ଟଲରେ ଅଟକିବେ?',
    },
    options: [
      {
        label: {
          en: 'Modern farming tools, seeds, and soil testing',
          hi: 'आधुनिक खेती के औजार, बीज और मिट्टी जांच',
          or: 'ଆଧୁନିକ ଚାଷ ଯନ୍ତ୍ର, ବିହନ ଏବଂ ମାଟି ପରୀକ୍ଷା',
        },
        interest: 'agriculture',
      },
      {
        label: {
          en: 'Train engines, railway safety, and signalling models',
          hi: 'रेल इंजन, रेलवे सुरक्षा और सिग्नल मॉडल',
          or: 'ରେଳ ଇଞ୍ଜିନ, ରେଳ ସୁରକ୍ଷା ଏବଂ ସିଗନାଲ୍ ମଡେଲ୍',
        },
        interest: 'railways',
      },
      {
        label: {
          en: 'First-aid, health checkup, and nutrition camp',
          hi: 'प्राथमिक उपचार, स्वास्थ्य जांच और पोषण शिविर',
          or: 'ପ୍ରାଥମିକ ଚିକିତ୍ସା, ସ୍ୱାସ୍ଥ୍ୟ ପରୀକ୍ଷା ଏବଂ ପୁଷ୍ଟି ଶିବିର',
        },
        interest: 'healthcare',
      },
      {
        label: {
          en: 'District administration and public services desk',
          hi: 'जिला प्रशासन और जन-सेवा केंद्र',
          or: 'ଜିଲ୍ଲା ପ୍ରଶାସନ ଏବଂ ଜନସେବା କେନ୍ଦ୍ର',
        },
        interest: 'civil',
      },
    ],
  },
  {
    id: 'iq3',
    question: {
      en: 'Which kind of school project or activity do you enjoy most?',
      hi: 'स्कूल में किस तरह का प्रोजेक्ट या गतिविधि आपको सबसे ज्यादा पसंद आती है?',
      or: 'ସ୍କୁଲରେ କେଉଁ ପ୍ରକାରର ପ୍ରୋଜେକ୍ଟ ବା କାମ ଆପଣଙ୍କୁ ସବୁଠାରୁ ବେଶୀ ଭଲ ଲାଗେ?',
    },
    options: [
      {
        label: {
          en: 'Debating rules, rights, and fair justice in society',
          hi: 'समाज के नियम, अधिकार और न्याय पर चर्चा करना',
          or: 'ସମାଜର ନିୟମ, ଅଧିକାର ଏବଂ ନ୍ୟାୟ ଉପରେ ଆଲୋଚନା କରିବା',
        },
        interest: 'law',
      },
      {
        label: {
          en: 'Repairing wires, motors, or building practical tools',
          hi: 'बिजली के तार, मोटर ठीक करना या उपयोगी औजार बनाना',
          or: 'ବିଦ୍ୟୁତ୍ ତାର, ମୋଟର ସଜାଡ଼ିବା ବା ଉପଯୋଗୀ ଯନ୍ତ୍ର ତିଆରି କରିବା',
        },
        interest: 'skilled',
      },
      {
        label: {
          en: 'Managing a school savings club or budget chart',
          hi: 'स्कूल बचत क्लब या बजट का हिसाब संभालना',
          or: 'ସ୍କୁଲ୍ ସଞ୍ଚୟ କ୍ଲବ୍ କିମ୍ବା ବଜେଟ୍ ହିସାବ ରଖିବା',
        },
        interest: 'banking',
      },
      {
        label: {
          en: 'NCC parade, physical fitness, and team drills',
          hi: 'एनसीसी परेड, शारीरिक फिटनेस और टीम अभ्यास',
          or: 'ଏନସିସି ପ୍ୟାରେଡ୍, ଶାରୀରିକ ଫିଟନେସ୍ ଏବଂ ଦଳଗତ ଅଭ୍ୟାସ',
        },
        interest: 'defence',
      },
    ],
  },
  {
    id: 'iq4',
    question: {
      en: 'What kind of work would make you proudest in the future?',
      hi: 'भविष्य में किस तरह का काम करने पर आपको सबसे ज्यादा गर्व होगा?',
      or: 'ଭବିଷ୍ୟତରେ କେଉଁ କାମ କଲେ ଆପଣଙ୍କୁ ସବୁଠାରୁ ବେଶୀ ଗର୍ବ ଲାଗିବ?',
    },
    options: [
      {
        label: {
          en: 'Caring for patients in a clinic, hospital, or pharmacy',
          hi: 'अस्पताल, क्लिनिक या दवाखाने में मरीजों की सेवा करना',
          or: 'ଡାକ୍ତରଖାନା, କ୍ଲିନିକ୍ ବା ଫାର୍ମାସିରେ ରୋଗୀଙ୍କ ସେବା କରିବା',
        },
        interest: 'healthcare',
      },
      {
        label: {
          en: 'Serving the nation in the army or police force',
          hi: 'सेना या पुलिस बल में देश और समाज की सेवा करना',
          or: 'ସେନା କିମ୍ବା ପୋଲିସ୍ ବାହିନୀରେ ଦେଶ ଓ ସମାଜର ସେବା କରିବା',
        },
        interest: 'defence',
      },
      {
        label: {
          en: 'Helping families with banking, loans, and accounts',
          hi: 'परिवारों को बैंकिंग, बचत और खातों में मदद करना',
          or: 'ପରିବାରକୁ ବ୍ୟାଙ୍କିଙ୍ଗ୍, ଋଣ ଏବଂ ହିସାବରେ ସାହାଯ୍ୟ କରିବା',
        },
        interest: 'banking',
      },
      {
        label: {
          en: 'Designing new software, bridges, or machines',
          hi: 'नए सॉफ्टवेयर, पुल या मशीनें डिजाइन करना',
          or: 'ନୂଆ ସଫ୍ଟୱେର୍, ପୋଲ କିମ୍ବା ମେସିନ୍ ଡିଜାଇନ୍ କରିବା',
        },
        interest: 'engineering',
      },
    ],
  },
  {
    id: 'iq5',
    question: {
      en: 'When your town or village needs help, how would you like to contribute?',
      hi: 'जब आपके गांव या शहर को मदद की जरूरत हो, तो आप कैसे योगदान देना चाहेंगे?',
      or: 'ଆପଣଙ୍କ ଗାଁ କିମ୍ବା ସହରକୁ ସାହାଯ୍ୟ ଦରକାର ହେଲେ, ଆପଣ କିପରି ଯୋଗଦାନ ଦେବାକୁ ଚାହିଁବେ?',
    },
    options: [
      {
        label: {
          en: 'Work in government offices to solve local citizen issues',
          hi: 'सरकारी दफ्तर में काम कर लोगों की समस्याएं हल करना',
          or: 'ସରକାରୀ ଅଫିସ୍‌ରେ କାମ କରି ଲୋକଙ୍କ ସମସ୍ୟା ସମାଧାନ କରିବା',
        },
        interest: 'civil',
      },
      {
        label: {
          en: 'Train youth in hands-on electrical or mechanical skills',
          hi: 'युवाओं को इलेक्ट्रिकल या मैकेनिकल कौशल सिखाना',
          or: 'ଯୁବକମାନଙ୍କୁ ଇଲେକ୍ଟ୍ରିକାଲ୍ ବା ମେକାନିକାଲ୍ ଦକ୍ଷତା ଶିଖାଇବା',
        },
        interest: 'skilled',
      },
      {
        label: {
          en: 'Improve local crops, dairy, or fish farming',
          hi: 'स्थानीय फसल, पशुपालन या मछली पालन को बेहतर बनाना',
          or: 'ସ୍ଥାନୀୟ ଚାଷ, ପଶୁପାଳନ କିମ୍ବା ମାଛ ଚାଷରେ ଉନ୍ନତି ଆଣିବା',
        },
        interest: 'agriculture',
      },
      {
        label: {
          en: 'Guide people with legal rights or teach school students',
          hi: 'लोगों को कानूनी अधिकार समझाना या छात्रों को पढ़ाना',
          or: 'ଲୋକଙ୍କୁ ଆଇନଗତ ଅଧିକାର ବୁଝାଇବା କିମ୍ବା ଛାତ୍ରଙ୍କୁ ପଢ଼ାଇବା',
        },
        interest: 'law',
      },
    ],
  },
]

export const QUESTIONS = INTEREST_QUESTIONS





/*
  FILE: 5-question interest quiz mapped across all 12 career areas in English, Hindi, and Odia.
  CONTAINS: INTEREST_QUESTIONS array and QUESTIONS alias used by Step A of the guidance wizard.
  IMPORTS FROM: None.
  USED BY: src/pages/student/Test.jsx.
*/
