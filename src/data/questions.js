// 20 simple questions for Class 8-12 students: 5 each for Reasoning, Numerical, Language, and Interest
// Translated into English, Hindi (Devanagari), and Odia (Odia script)

export const QUESTIONS = [
  // --- REASONING (5) ---
  {
    id: 'r1',
    category: 'reasoning',
    question: {
      en: 'Look at the number pattern: 2, 4, 6, 8, __. What comes next?',
      hi: 'संख्या पैटर्न देखें: 2, 4, 6, 8, __। आगे क्या आएगा?',
      or: 'ସଂଖ୍ୟା କ୍ରମ ଦେଖନ୍ତୁ: 2, 4, 6, 8, __। ପରବର୍ତ୍ତୀ ସଂଖ୍ୟା କଣ ହେବ?',
    },
    options: [
      { label: { en: '9', hi: '9', or: '9' } },
      { label: { en: '10', hi: '10', or: '10' } },
      { label: { en: '11', hi: '11', or: '11' } },
      { label: { en: '12', hi: '12', or: '12' } },
    ],
    correctIndex: 1,
  },
  {
    id: 'r2',
    category: 'reasoning',
    question: {
      en: 'If Cuttack is to Mahanadi, then Sambalpur is near which river?',
      hi: 'जैसे कटक महानदी के पास है, वैसे ही संबलपुर किस नदी के पास है?',
      or: 'ଯେପରି କଟକ ମହାନଦୀ କୂଳରେ, ସେହିପରି ସମ୍ବଲପୁର କେଉଁ ନଦୀ ପାଖରେ ଅଛି?',
    },
    options: [
      { label: { en: 'Mahanadi', hi: 'महानदी', or: 'ମହାନଦୀ' } },
      { label: { en: 'Ganga', hi: 'गंगा', or: 'ଗଙ୍ଗା' } },
      { label: { en: 'Yamuna', hi: 'यमुना', or: 'ଯମୁନା' } },
      { label: { en: 'Godavari', hi: 'गोदावरी', or: 'ଗୋଦାବରୀ' } },
    ],
    correctIndex: 0,
  },
  {
    id: 'r3',
    category: 'reasoning',
    question: {
      en: 'Which item does NOT belong in this group?',
      hi: 'इनमें से कौन-सी वस्तु इस समूह से अलग है?',
      or: 'ଏଥିମଧ୍ୟରୁ କେଉଁଟି ଏହି ଦଳ ସହ ମେଳ ଖାଏ ନାହିଁ?',
    },
    options: [
      { label: { en: 'Pen', hi: 'कलम', or: 'କଲମ' } },
      { label: { en: 'Notebook', hi: 'कॉपी', or: 'ଖାତା' } },
      { label: { en: 'Chalk', hi: 'चॉक', or: 'ଚକ୍' } },
      { label: { en: 'Bicycle', hi: 'साइकिल', or: 'ସାଇକେଲ୍' } },
    ],
    correctIndex: 3,
  },
  {
    id: 'r4',
    category: 'reasoning',
    question: {
      en: 'Ramesh is taller than Sita. Sita is taller than Mohan. Who is the shortest?',
      hi: 'रमेश, सीता से लंबा है। सीता, मोहन से लंबी है। सबसे छोटा कौन है?',
      or: 'ରମେଶ ସୀତାଠାରୁ ଡେଙ୍ଗା। ସୀତା ମୋହନଠାରୁ ଡେଙ୍ଗା। ତେବେ ସବୁଠାରୁ ଗେଡ଼ା କିଏ?',
    },
    options: [
      { label: { en: 'Ramesh', hi: 'रमेश', or: 'ରମେଶ' } },
      { label: { en: 'Sita', hi: 'सीता', or: 'ସୀତା' } },
      { label: { en: 'Mohan', hi: 'मोहन', or: 'ମୋହନ' } },
      { label: { en: 'Cannot say', hi: 'कह नहीं सकते', or: 'କହିହେବ ନାହିଁ' } },
    ],
    correctIndex: 2,
  },
  {
    id: 'r5',
    category: 'reasoning',
    question: {
      en: 'If Monday is Day 1, which day is Day 4?',
      hi: 'यदि सोमवार पहला दिन है, तो चौथा दिन कौन-सा होगा?',
      or: 'ଯଦି ସୋମବାର ପ୍ରଥମ ଦିନ, ତେବେ ଚତୁର୍ଥ ଦିନ କେଉଁ ବାର ହେବ?',
    },
    options: [
      { label: { en: 'Tuesday', hi: 'मंगलवार', or: 'ମଙ୍ଗଳବାର' } },
      { label: { en: 'Wednesday', hi: 'बुधवार', or: 'ବୁଧବାର' } },
      { label: { en: 'Thursday', hi: 'गुरुवार', or: 'ଗୁରୁବାର' } },
      { label: { en: 'Friday', hi: 'शुक्रवार', or: 'ଶୁକ୍ରବାର' } },
    ],
    correctIndex: 2,
  },

  // --- NUMERICAL (5) ---
  {
    id: 'n1',
    category: 'numerical',
    question: {
      en: 'A notebook costs ₹25. How much will 4 notebooks cost?',
      hi: 'एक कॉपी की कीमत ₹25 है। 4 कॉपियों की कीमत कितनी होगी?',
      or: 'ଗୋଟିଏ ଖାତାର ଦାମ୍ ₹25। ତେବେ 4ଟି ଖାତାର ଦାମ୍ କେତେ ହେବ?',
    },
    options: [
      { label: { en: '₹75', hi: '₹75', or: '₹75' } },
      { label: { en: '₹90', hi: '₹90', or: '₹90' } },
      { label: { en: '₹100', hi: '₹100', or: '₹100' } },
      { label: { en: '₹125', hi: '₹125', or: '₹125' } },
    ],
    correctIndex: 2,
  },
  {
    id: 'n2',
    category: 'numerical',
    question: {
      en: 'What is 25% of 200?',
      hi: '200 का 25% कितना होता है?',
      or: '200 ର 25% କେତେ?',
    },
    options: [
      { label: { en: '25', hi: '25', or: '25' } },
      { label: { en: '40', hi: '40', or: '40' } },
      { label: { en: '50', hi: '50', or: '50' } },
      { label: { en: '75', hi: '75', or: '75' } },
    ],
    correctIndex: 2,
  },
  {
    id: 'n3',
    category: 'numerical',
    question: {
      en: 'A bus travels 60 km in 2 hours. What is its speed per hour?',
      hi: 'एक बस 2 घंटे में 60 किमी चलती है। उसकी चाल प्रति घंटा क्या है?',
      or: 'ଗୋଟିଏ ବସ୍ 2 ଘଣ୍ଟାରେ 60 କି.ମି. ଯାଏ। ତାହାର ଘଣ୍ଟା ପ୍ରତି ବେଗ କେତେ?',
    },
    options: [
      { label: { en: '20 km/hr', hi: '20 किमी/घंटा', or: '20 କି.ମି./ଘଣ୍ଟା' } },
      { label: { en: '30 km/hr', hi: '30 किमी/घंटा', or: '30 କି.ମି./ଘଣ୍ଟା' } },
      { label: { en: '40 km/hr', hi: '40 किमी/घंटा', or: '40 କି.ମି./ଘଣ୍ଟା' } },
      { label: { en: '120 km/hr', hi: '120 किमी/घंटा', or: '120 କି.ମି./ଘଣ୍ଟା' } },
    ],
    correctIndex: 1,
  },
  {
    id: 'n4',
    category: 'numerical',
    question: {
      en: 'Solve: 15 + (8 × 2) = ?',
      hi: 'हल करें: 15 + (8 × 2) = ?',
      or: 'ସମାଧାନ କରନ୍ତୁ: 15 + (8 × 2) = ?',
    },
    options: [
      { label: { en: '31', hi: '31', or: '31' } },
      { label: { en: '46', hi: '46', or: '46' } },
      { label: { en: '25', hi: '25', or: '25' } },
      { label: { en: '30', hi: '30', or: '30' } },
    ],
    correctIndex: 0,
  },
  {
    id: 'n5',
    category: 'numerical',
    question: {
      en: 'A farmer harvested 150 kg of rice and sold 90 kg. How much is left?',
      hi: 'एक किसान ने 150 किलो धान काटा और 90 किलो बेच दिया। कितना बचा?',
      or: 'ଜଣେ ଚାଷୀ 150 କେଜି ଧାନ ଅମଳ କଲେ ଏବଂ 90 କେଜି ବିକ୍ରି କଲେ। ଆଉ କେତେ ବାକି ରହିଲା?',
    },
    options: [
      { label: { en: '40 kg', hi: '40 किलो', or: '40 କେଜି' } },
      { label: { en: '50 kg', hi: '50 किलो', or: '50 କେଜି' } },
      { label: { en: '60 kg', hi: '60 किलो', or: '60 କେଜି' } },
      { label: { en: '70 kg', hi: '70 किलो', or: '70 କେଜି' } },
    ],
    correctIndex: 2,
  },

  // --- LANGUAGE (5) ---
  {
    id: 'l1',
    category: 'language',
    question: {
      en: 'Choose the correct English spelling:',
      hi: 'सही अंग्रेज़ी स्पेलिंग चुनें:',
      or: 'ଠିକ୍ ଇଂରାଜୀ ବନାନ ବାଛନ୍ତୁ:',
    },
    options: [
      { label: { en: 'Edukcation', hi: 'Edukcation', or: 'Edukcation' } },
      { label: { en: 'Education', hi: 'Education', or: 'Education' } },
      { label: { en: 'Educashun', hi: 'Educashun', or: 'Educashun' } },
      { label: { en: 'Edication', hi: 'Edication', or: 'Edication' } },
    ],
    correctIndex: 1,
  },
  {
    id: 'l2',
    category: 'language',
    question: {
      en: 'Choose the opposite (antonym) of "Brave":',
      hi: '"Brave" (बहादुर) का विलोम शब्द चुनें:',
      or: '"Brave" (ସାହସୀ) ର ବିପରୀତ ଶବ୍ଦ ବାଛନ୍ତୁ:',
    },
    options: [
      { label: { en: 'Strong', hi: 'Strong (मज़बूत)', or: 'Strong (ଶକ୍ତିଶାଳୀ)' } },
      { label: { en: 'Cowardly', hi: 'Cowardly (कायर)', or: 'Cowardly (ଭୀରୁ)' } },
      { label: { en: 'Happy', hi: 'Happy (खुश)', or: 'Happy (ଖୁସି)' } },
      { label: { en: 'Fast', hi: 'Fast (तेज़)', or: 'Fast (ଦ୍ରୁତ)' } },
    ],
    correctIndex: 1,
  },
  {
    id: 'l3',
    category: 'language',
    question: {
      en: 'Fill in the blank: "She ___ to school every morning."',
      hi: 'खाली स्थान भरें: "She ___ to school every morning."',
      or: 'ଶୂନ୍ୟସ୍ଥାନ ପୂରଣ କରନ୍ତୁ: "She ___ to school every morning."',
    },
    options: [
      { label: { en: 'go', hi: 'go', or: 'go' } },
      { label: { en: 'goes', hi: 'goes', or: 'goes' } },
      { label: { en: 'going', hi: 'going', or: 'going' } },
      { label: { en: 'gone', hi: 'gone', or: 'gone' } },
    ],
    correctIndex: 1,
  },
  {
    id: 'l4',
    category: 'language',
    question: {
      en: 'What does the word "Affordable" mean?',
      hi: '"Affordable" शब्द का क्या अर्थ है?',
      or: '"Affordable" ଶବ୍ଦର ଅର୍ଥ କଣ?',
    },
    options: [
      { label: { en: 'Very expensive', hi: 'बहुत महंगा', or: 'ବହୁତ ମହଙ୍ଗା' } },
      {
        label: {
          en: 'Easy to pay for / low cost',
          hi: 'कम कीमत / आसानी से खरीदने योग्य',
          or: 'କମ୍ ଦାମ୍ / ସହଜରେ କିଣିବା ଯୋଗ୍ୟ',
        },
      },
      { label: { en: 'Impossible to buy', hi: 'खरीदना असंभव', or: 'କିଣିବା ଅସମ୍ଭବ' } },
      { label: { en: 'Broken item', hi: 'टूटी हुई वस्तु', or: 'ଭଙ୍ଗା ଜିନିଷ' } },
    ],
    correctIndex: 1,
  },
  {
    id: 'l5',
    category: 'language',
    question: {
      en: 'Pick the sentence with correct punctuation:',
      hi: 'सही विराम चिह्न वाला वाक्य चुनें:',
      or: 'ଠିକ୍ ବିରାମ ଚିହ୍ନ ଥିବା ବାକ୍ୟ ବାଛନ୍ତୁ:',
    },
    options: [
      { label: { en: 'where do you live.', hi: 'where do you live.', or: 'where do you live.' } },
      { label: { en: 'Where do you live?', hi: 'Where do you live?', or: 'Where do you live?' } },
      { label: { en: 'where do you live?', hi: 'where do you live?', or: 'where do you live?' } },
      { label: { en: 'Where do you live!', hi: 'Where do you live!', or: 'Where do you live!' } },
    ],
    correctIndex: 1,
  },

  // --- INTEREST (5) — No right or wrong answer; each option maps to an interest area ---
  {
    id: 'i1',
    category: 'interest',
    question: {
      en: 'Which weekend activity sounds most exciting to you?',
      hi: 'छुट्टी के दिन कौन-सा काम करना आपको सबसे अच्छा लगता है?',
      or: 'ଛୁଟି ଦିନରେ କେଉଁ କାମ କରିବାକୁ ଆପଣଙ୍କୁ ସବୁଠାରୁ ଭଲ ଲାଗେ?',
    },
    options: [
      {
        label: {
          en: 'Fixing or building a gadget, mobile app, or computer tool',
          hi: 'मोबाइल ऐप, कंप्यूटर या कोई गैजेट सीखना या ठीक करना',
          or: 'ମୋବାଇଲ୍ ଆପ୍, କମ୍ପ୍ୟୁଟର କିମ୍ବା ଗ୍ୟାଜେଟ୍ ତିଆରି ବା ସଜାଡ଼ିବା',
        },
        interest: 'Technology',
      },
      {
        label: {
          en: 'Drawing posters, making crafts, or performing music/art',
          hi: 'चित्र बनाना, हस्तकला या संगीत/कला में भाग लेना',
          or: 'ଚିତ୍ର ଆଙ୍କିବା, ହସ୍ତଶିଳ୍ପ କିମ୍ବା ସଙ୍ଗୀତ/କଳା କରିବା',
        },
        interest: 'Creative Arts',
      },
      {
        label: {
          en: 'Helping younger students understand a school topic',
          hi: 'छोटे बच्चों को स्कूल का पाठ समझाने में मदद करना',
          or: 'ସାନ ପିଲାଙ୍କୁ ସ୍କୁଲ୍ ପାଠ ବୁଝାଇବାରେ ସାହାଯ୍ୟ କରିବା',
        },
        interest: 'Teaching',
      },
      {
        label: {
          en: 'Helping run a family shop or planning a small sale',
          hi: 'परिवार की दुकान चलाने या छोटे व्यापार की योजना बनाना',
          or: 'ପରିବାରର ଦୋକାନ ଚଳାଇବା କିମ୍ବା ଛୋଟ ବ୍ୟବସାୟ ଯୋଜନା କରିବା',
        },
        interest: 'Business',
      },
    ],
  },
  {
    id: 'i2',
    category: 'interest',
    question: {
      en: 'If you visit a village fair or exhibition, which stall do you stop at first?',
      hi: 'यदि आप किसी मेले या प्रदर्शनी में जाएं, तो सबसे पहले किस स्टॉल पर रुकेंगे?',
      or: 'ଯଦି ଆପଣ କୌଣସି ମେଳା କିମ୍ବା ପ୍ରଦର୍ଶନୀକୁ ଯାଆନ୍ତି, ତେବେ ପ୍ରଥମେ କେଉଁ ଷ୍ଟଲରେ ଅଟକିବେ?',
    },
    options: [
      {
        label: {
          en: 'Modern farming tools, seeds, and soil testing',
          hi: 'आधुनिक खेती के औजार, बीज और मिट्टी जांच',
          or: 'ଆଧୁନିକ ଚାଷ ଯନ୍ତ୍ର, ବିହନ ଏବଂ ମାଟି ପରୀକ୍ଷା',
        },
        interest: 'Agriculture',
      },
      {
        label: {
          en: 'Solar panels, bridges, and machine models',
          hi: 'सोलर पैनल, पुल और मशीनों के मॉडल',
          or: 'ସୋଲାର ପ୍ୟାନେଲ୍, ପୋଲ ଏବଂ ମେସିନ୍ ମଡେଲ୍',
        },
        interest: 'Engineering',
      },
      {
        label: {
          en: 'First-aid, health checkup, and nutrition camp',
          hi: 'प्राथमिक उपचार, स्वास्थ्य जांच और पोषण शिविर',
          or: 'ପ୍ରାଥମିକ ଚିକିତ୍ସା, ସ୍ୱାସ୍ଥ୍ୟ ପରୀକ୍ଷା ଏବଂ ପୁଷ୍ଟି ଶିବିର',
        },
        interest: 'Healthcare',
      },
      {
        label: {
          en: 'District administration & community awareness desk',
          hi: 'जिला प्रशासन और जन-जागरूकता केंद्र',
          or: 'ଜିଲ୍ଲା ପ୍ରଶାସନ ଏବଂ ସାମାଜିକ ସଚେତନତା କେନ୍ଦ୍ର',
        },
        interest: 'Civil Services',
      },
    ],
  },
  {
    id: 'i3',
    category: 'interest',
    question: {
      en: 'Which kind of school project do you enjoy most?',
      hi: 'स्कूल में किस तरह का प्रोजेक्ट आपको सबसे ज्यादा पसंद आता है?',
      or: 'ସ୍କୁଲରେ କେଉଁ ପ୍ରକାରର ପ୍ରୋଜେକ୍ଟ କରିବାକୁ ଆପଣଙ୍କୁ ସବୁଠାରୁ ବେଶୀ ଭଲ ଲାଗେ?',
    },
    options: [
      {
        label: {
          en: 'Writing a report or speech on social issues and laws',
          hi: 'सामाजिक विषयों और कानूनों पर भाषण या रिपोर्ट लिखना',
          or: 'ସାମାଜିକ ବିଷୟ ଏବଂ ନିୟମ ଉପରେ ଭାଷଣ ବା ରିପୋର୍ଟ ଲେଖିବା',
        },
        interest: 'Civil Services',
      },
      {
        label: {
          en: 'Building a working science or bridge model',
          hi: 'विज्ञान या पुल का काम करने वाला मॉडल बनाना',
          or: 'ବିଜ୍ଞାନ କିମ୍ବା ପୋଲର କାର୍ଯ୍ୟକ୍ଷମ ମଡେଲ୍ ତିଆରି କରିବା',
        },
        interest: 'Engineering',
      },
      {
        label: {
          en: 'Studying plants, water, and local crops',
          hi: 'पौधों, पानी और स्थानीय फसलों के बारे में जानना',
          or: 'ଗଛ, ପାଣି ଏବଂ ସ୍ଥାନୀୟ ଫସଲ ବିଷୟରେ ଅଧ୍ୟୟନ କରିବା',
        },
        interest: 'Agriculture',
      },
      {
        label: {
          en: 'Learning how coding or computers solve problems',
          hi: 'कोडिंग या कंप्यूटर से समस्याएं कैसे हल होती हैं, यह सीखना',
          or: 'କୋଡିଂ କିମ୍ବା କମ୍ପ୍ୟୁଟର ଦ୍ୱାରା ସମସ୍ୟା ସମାଧାନ ଶିଖିବା',
        },
        interest: 'Technology',
      },
    ],
  },
  {
    id: 'i4',
    category: 'interest',
    question: {
      en: 'What kind of work would make you proudest in the future?',
      hi: 'भविष्य में किस तरह का काम करने पर आपको सबसे ज्यादा गर्व होगा?',
      or: 'ଭବିଷ୍ୟତରେ କେଉଁ କାମ କଲେ ଆପଣଙ୍କୁ ସବୁଠାରୁ ବେଶୀ ଗର୍ବ ଲାଗିବ?',
    },
    options: [
      {
        label: {
          en: 'Caring for patients in a clinic or hospital',
          hi: 'अस्पताल या क्लिनिक में मरीजों की देखभाल करना',
          or: 'ଡାକ୍ତରଖାନା କିମ୍ବା କ୍ଲିନିକ୍‌ରେ ରୋଗୀଙ୍କ ସେବା କରିବା',
        },
        interest: 'Healthcare',
      },
      {
        label: {
          en: 'Guiding students as a school or college teacher',
          hi: 'स्कूल या कॉलेज के शिक्षक के रूप में छात्रों को पढ़ाना',
          or: 'ସ୍କୁଲ୍ ବା କଲେଜ୍ ଶିକ୍ଷକ ଭାବେ ଛାତ୍ରଛାତ୍ରୀଙ୍କୁ ପଢ଼ାଇବା',
        },
        interest: 'Teaching',
      },
      {
        label: {
          en: 'Starting a local business that creates jobs',
          hi: 'अपना स्थानीय व्यवसाय शुरू कर लोगों को रोजगार देना',
          or: 'ନିଜର ସ୍ଥାନୀୟ ବ୍ୟବସାୟ ଆରମ୍ଭ କରି ରୋଜଗାର ସୃଷ୍ଟି କରିବା',
        },
        interest: 'Business',
      },
      {
        label: {
          en: 'Designing graphics, handicrafts, or visual stories',
          hi: 'डिजाइन, हस्तकला या कहानियों को सुंदर रूप देना',
          or: 'ଡିଜାଇନ୍, ହସ୍ତଶିଳ୍ପ କିମ୍ବା ଦୃଶ୍ୟ କଳା ତିଆରି କରିବା',
        },
        interest: 'Creative Arts',
      },
    ],
  },
  {
    id: 'i5',
    category: 'interest',
    question: {
      en: 'When a problem happens in your community, how would you like to help?',
      hi: 'जब आपके गांव या शहर में कोई समस्या हो, तो आप कैसे मदद करना चाहेंगे?',
      or: 'ଆପଣଙ୍କ ଗାଁ କିମ୍ବା ସହରରେ କୌଣସି ସମସ୍ୟା ହେଲେ, ଆପଣ କିପରି ସାହାଯ୍ୟ କରିବାକୁ ଚାହିଁବେ?',
    },
    options: [
      {
        label: {
          en: 'Use technology or internet tools to share info fast',
          hi: 'तकनीक और इंटरनेट से जानकारी तेजी से पहुँचाना',
          or: 'ଟେକ୍ନୋଲୋଜି ଓ ଇଣ୍ଟରନେଟ୍ ଦ୍ୱାରା ଶୀଘ୍ର ସୂଚନା ପହଞ୍ଚାଇବା',
        },
        interest: 'Technology',
      },
      {
        label: {
          en: 'Organize people and work with local government offices',
          hi: 'लोगों को जोड़ना और सरकारी दफ्तरों के साथ मिलकर काम करना',
          or: 'ଲୋକଙ୍କୁ ଏକାଠି କରି ସ୍ଥାନୀୟ ପ୍ରଶାସନ ସହ କାମ କରିବା',
        },
        interest: 'Civil Services',
      },
      {
        label: {
          en: 'Design a practical machine or structure to fix it',
          hi: 'समस्या ठीक करने के लिए कोई उपयोगी मशीन या ढांचा बनाना',
          or: 'ସମସ୍ୟା ସମାଧାନ ପାଇଁ ଏକ ଉପଯୋଗୀ ମେସିନ୍ ବା ଢାଞ୍ଚା ତିଆରି କରିବା',
        },
        interest: 'Engineering',
      },
      {
        label: {
          en: 'Support health hygiene or teach families clearly',
          hi: 'स्वास्थ्य, स्वच्छता और परिवारों को सही जानकारी देने में मदद करना',
          or: 'ସ୍ୱାସ୍ଥ୍ୟ ସଚେତନତା ଏବଂ ପରିବାରକୁ ସଠିକ୍ ଶିକ୍ଷା ଦେବାରେ ସାହାଯ୍ୟ କରିବା',
        },
        interest: 'Healthcare',
      },
    ],
  },
]





/*
  FILE: Static bank of 20 aptitude and interest test questions in English, Hindi, and Odia.
  CONTAINS: QUESTIONS array (5 Reasoning, 5 Numerical, 5 Language, and 5 Interest questions with options).
  IMPORTS FROM: None.
  USED BY: src/pages/student/Test.jsx.
*/
