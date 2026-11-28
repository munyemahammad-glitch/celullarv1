/* ==========================================================================
   Celullar (সেলুলার) — Interactive Motion & E-Commerce Engine
   ========================================================================== */

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
function toBn(num) {
  return String(num).replace(/\d/g, d => BN_DIGITS[d]);
}

/* ---------- Complete Product Catalogue in Bangla ---------- */
const PRODUCTS = {
  oil: {
    id: 'oil',
    name: 'দেশি সরিষার তেল',
    enName: 'Deshi Wooden Cold-Pressed Maghi Mustard Oil',
    pack: '২ লিটার বোতল',
    price: 620,
    gif: 'assets/mustard-oil.gif',
    still: 'assets/mustard-oil-still.jpg',
    accent: '#D49B1A',
    glow: 'rgba(212, 155, 26, 0.25)',
    particleColor: 'rgba(212, 155, 26, 0.35)',
    badge: '১০০% খাঁটি মাঘী সরিষা',
    motionCaption: 'বোতল খুলছে ও খাঁটি সরিষার তেল ঢালা হচ্ছে...',
    revealNote: 'খাঁটি কাঠের ঘানির সোনালী ধারা — এখনই মূল্য দেখুন',
    revealDelayMs: 1150,
    shortDesc: 'তেঁতুল কাঠের ঘানিতে কোল্ড-প্রেসড প্রথম চাপের ১০০% খাঁটি মাঘী সরিষার তেল। কোনো কেমিক্যাল বা প্রিজারভেটিভ নেই।',
    chips: [
      { icon: '🪵', title: 'তেঁতুল কাঠের ঘানি', sub: 'কম তাপে কোল্ড-প্রেসড নিষ্কাশন' },
      { icon: '✨', title: '১০০% খাঁটি মাঘী', sub: 'প্রথম চাপের বিশুদ্ধ সরিষার তেল' },
      { icon: '🚫', title: 'কেমিক্যাল মুক্ত', sub: 'কোনো প্রিজারভেটিভ বা ভেজাল নেই' },
      { icon: '❤️', title: 'ওমেগা-৩ ও ৬ সমৃদ্ধ', sub: 'হৃদযন্ত্র সুস্থ রাখে ও কোলেস্টেরল কমায়' },
      { icon: '🍛', title: 'অতুলনীয় ঘ্রাণ', sub: 'ভর্তা, ভাজি, তরকারি ও আচারের সেরা' },
      { icon: '🌿', title: 'উষ্ণ মালিশে আরাম', sub: 'জয়েন্টের ব্যথা ও শক্তভাব কমায়' },
    ],
    lead: 'সেলুলার কাঠের ঘানির কোল্ড-প্রেসড ফার্স্ট এক্সট্র্যাক্ট মাঘী সরিষার তেলের মাধ্যমে ফিরিয়ে আনুন ঐতিহ্যের খাঁটি স্বাদ। ঐতিহ্যবাহী তেঁতুল কাঠের ঘানিতে কাঠের সাথে কাঠের ঘর্ষণে কম চাপে সরিষা পিষে তেল সংগ্রহ করা হয়, ফলে তাপমাত্রা কম থাকে এবং তেলের প্রাকৃতিক পুষ্টি ও ঝাঁঝালো ঘ্রাণ অটুট থাকে।',
    tabs: [
      {
        label: 'মূল বৈশিষ্ট্য',
        items: [
          { icon: '🏆', title: '১০০% খাঁটি মাঘী সরিষার তেল', desc: 'সেরা মানের দেশি মাঘী সরিষা বাছাই করে সরাসরি প্রথম চাপের (First Extract) বিশুদ্ধ তেল বোতলজাত করা হয়।' },
          { icon: '🪵', title: 'কাঠের ঘানিতে কোল্ড-প্রেসড', desc: 'ঐতিহ্যবাহী তেঁতুল কাঠের ঘানিতে কম চাপে ও ন্যূনতম তাপে নিষ্কাশিত, যা প্রাকৃতিক পুষ্টিগুণ বজায় রাখে।' },
          { icon: '🧪', title: 'কেমিক্যাল ও অ্যাডিটিভ মুক্ত', desc: 'কোনো কৃত্রিম রঙ, সুগন্ধি বা প্রিজারভেটিভ মেশানো হয়নি — সম্পূর্ণ নিরাপদ ও প্রাকৃতিক।' },
          { icon: '🌟', title: 'সমৃদ্ধ সোনালী রঙ ও প্রাকৃতিক ঘ্রাণ', desc: 'রান্নার স্বাদ ও পুষ্টি উভয়ই বহুগুণ বাড়িয়ে দেয় এবং প্রতিটি পদে আনে ঘরোয়া ঐতিহ্যের ছোঁয়া।' },
        ],
      },
      {
        label: 'স্বাস্থ্য উপকারিতা',
        items: [
          { icon: '🌿', title: 'হজমশক্তি ও সুস্থ ওজন নিয়ন্ত্রণ', desc: 'প্রাকৃতিক পাচক রস নিঃসরণে সহায়তা করে, হজমশক্তি উন্নত করে এবং শরীরের সুস্থ ওজন বজায় রাখতে সাহায্য করে।' },
          { icon: '❤️', title: 'হৃদযন্ত্রের সুরক্ষা (ওমেগা-৩ ও ৬)', desc: 'ওমেগা-৩ ও ওমেগা-৬ ফ্যাটি অ্যাসিডে সমৃদ্ধ, যা হৃদযন্ত্রকে সুস্থ রাখে এবং ক্ষতিকর কোলেস্টেরল কমাতে সহায়ক।' },
          { icon: '💆', title: 'জয়েন্টের ব্যথা ও শক্তভাব উপশম', desc: 'সরিষার তেল হালকা গরম করে মালিশ করলে শরীরের জয়েন্টের ব্যথা, পেশির টান ও শক্তভাব দূর করতে সাহায্য করে।' },
          { icon: '🛡️', title: 'রোগ প্রতিরোধ ক্ষমতা ও সার্বিক সুস্থতা', desc: 'প্রাকৃতিক অ্যান্টিঅক্সিডেন্ট ও অ্যান্টিব্যাকটেরিয়াল গুণাগুণ শরীরের রোগ প্রতিরোধ ক্ষমতা জোরদার করে।' },
        ],
      },
      {
        label: 'ব্যবহার ও সংরক্ষণ',
        items: [
          { icon: '🍲', title: 'রান্না ও ভর্তায় বহুমুখী ব্যবহার', desc: 'ভাজি, দেশি ভর্তা, মাছ-মাংসের তরকারি, খিচুড়ি এবং ঐতিহ্যবাহী আচার তৈরির জন্য একদম আদর্শ।' },
          { icon: '🏺', title: 'সহজ সংরক্ষণ পদ্ধতি', desc: 'সরাসরি সূর্যের আলো থেকে দূরে ঠান্ডা ও শুষ্ক স্থানে বায়ুরোধী বোতলে সংরক্ষণ করুন।' },
          { icon: '❄️', title: 'ফ্রিজে রাখার প্রয়োজন নেই', desc: 'কোনো প্রিজারভেটিভ ছাড়াই প্রাকৃতিকভাবে দীর্ঘদিন ভালো থাকে এবং ফ্রিজে রাখার কোনো দরকার হয় না।' },
        ],
      },
    ],
  },

  mushroom: {
    id: 'mushroom',
    name: 'তাজা ঝিনুক মাশরুম',
    enName: 'Fresh Organic Oyster Mushroom',
    pack: '২০০ গ্রাম প্যাক',
    price: 170,
    gif: 'assets/oyster-mushroom.gif',
    still: 'assets/oyster-mushroom-still.jpg',
    accent: '#6C7D47',
    glow: 'rgba(108, 125, 71, 0.25)',
    particleColor: 'rgba(108, 125, 71, 0.30)',
    badge: 'ফার্ম-ফ্রেশ ২০০ গ্রাম',
    motionCaption: 'প্যাক খুলছে ও তাজা ঝিনুক মাশরুম বেড়ে উঠছে...',
    revealNote: 'তাজা পুষ্টিকর ঝিনুক মাশরুম — মূল্য প্রকাশিত হলো',
    revealDelayMs: 1150,
    shortDesc: 'লো-ক্যালোরি, উদ্ভিজ্জ প্রোটিন ও প্রাকৃতিক ভিটামিন ডি-সমৃদ্ধ তাজা ঝিনুক মাশরুম — রোগ প্রতিরোধ ক্ষমতা ও সুস্থ হৃদযন্ত্রের জন্য অনন্য।',
    chips: [
      { icon: '🥗', title: 'মাত্র ১৫ ক্যালোরি', sub: 'প্রতি কাপে অত্যন্ত কম ক্যালোরি ও ফ্যাট' },
      { icon: '💪', title: 'উদ্ভিজ্জ প্রোটিন', sub: 'প্রোটিন ও প্রয়োজনীয় খনিজের চমৎকার উৎস' },
      { icon: '☀️', title: 'প্রাকৃতিক ভিটামিন ডি', sub: 'উদ্ভিদ-ভিত্তিক খাবারে অনন্য ভিটামিন ডি' },
      { icon: '🧬', title: 'আরগোথিওনিন', sub: 'কোষের ক্ষতি ও বার্ধক্য প্রতিরোধী অ্যান্টিঅক্সিডেন্ট' },
      { icon: '🩸', title: 'কম কার্বোহাইড্রেট', sub: 'রক্তে শর্করার মাত্রা স্থিতিশীল রাখে' },
      { icon: '🧠', title: 'মস্তিষ্ক ও হৃদযন্ত্র', sub: 'স্মৃতিশক্তি বাড়ায় ও কোলেস্টেরল কমায়' },
    ],
    lead: 'বিশ্বজুড়ে মানুষ যুগ যুগ ধরে রোগ নিরাময় ও সুস্বাস্থ্যের জন্য মাশরুম ব্যবহার করে আসছে। এক কাপ মাশরুমে থাকে মাত্র ১৫ ক্যালোরি, অথচ প্রচুর ভিটামিন বি (B2, B3, B5, ফোলেট), সেলেনিয়াম, তামা, ফসফরাস, পটাসিয়াম, লোহা এবং উদ্ভিদ-ভিত্তিক খাবারের মধ্যে অনন্য প্রাকৃতিক ভিটামিন ডি।',
    tabs: [
      {
        label: 'পুষ্টির মান',
        items: [
          { icon: '⚖️', title: 'অত্যন্ত কম ক্যালোরি (মাত্র ১৫ ক্যালোরি)', desc: 'এক কাপ মাশরুমে মাত্র ১৫ ক্যালোরি থাকে, সাথে সামান্য প্রোটিন, অল্প কার্বোহাইড্রেট এবং খুব কম ফ্যাট — ক্যালোরি নিয়ন্ত্রণে স্মার্ট পছন্দ।' },
          { icon: '🌱', title: 'উদ্ভিজ্জ প্রোটিনের নির্ভরযোগ্য উৎস', desc: 'যারা উদ্ভিদ-ভিত্তিক প্রোটিন বাড়াতে চান, তাদের প্রতিদিনের খাদ্যতালিকায় মাশরুম এক চমৎকার সংযোজন।' },
          { icon: '💊', title: 'ভিটামিন বি ও খনিজ পদার্থের ভাণ্ডার', desc: 'ভিটামিন B2 (রাইবোফ্লাভিন), B3 (নিয়াসিন), B5 (প্যান্টোথেনিক অ্যাসিড), ফোলেট এবং সেলেনিয়াম, তামা, ফসফরাস, পটাসিয়াম ও লোহা সমৃদ্ধ।' },
          { icon: '☀️', title: 'প্রাকৃতিক ভিটামিন ডি ও লো-কার্ব', desc: 'উদ্ভিদ-ভিত্তিক খাবারের মধ্যে ভিটামিন ডি-এর অনন্য উৎস। কার্বোহাইড্রেট খুবই কম হওয়ায় রক্তে শর্করার মাত্রা বাড়ায় না।' },
        ],
      },
      {
        label: 'উপকারিতা (১–৬)',
        items: [
          { icon: '১', title: 'রোগ প্রতিরোধ ক্ষমতা বৃদ্ধিকারী বৈশিষ্ট্য', desc: 'লিম্ফোসাইট ও প্রাকৃতিক ঘাতক কোষ সক্রিয় করে, ইন্টারলিউকিন উৎপাদন বাড়ায় এবং প্রদাহ-বিরোধী প্রতিক্রিয়া উদ্দীপ্ত করে।' },
          { icon: '২', title: 'হৃদযন্ত্রের সুরক্ষামূলক উপকারিতা', desc: 'স্বাভাবিকভাবে রক্তচাপ ও কোলেস্টেরল কমায়, রক্তনালীর প্রদাহ হ্রাস করে এবং সুস্থ রক্তের গ্লুকোজ বজায় রাখে।' },
          { icon: '৩', title: 'উল্লেখযোগ্য জ্ঞানীয় উপকারিতা', desc: 'নিয়মিত প্রতিদিন ১২ গ্রামের বেশি তাজা মাশরুম খেলে এপিসোডিক মেমরি, প্রক্রিয়াকরণের গতি এবং এক্সিকিউটিভ ফাংশন উন্নত হতে পারে।' },
          { icon: '৪', title: 'ক্যান্সার-প্রতিরোধী সম্ভাবনা', desc: 'মাশরুমে থাকা শক্তিশালী অ্যান্টিঅক্সিডেন্ট অ্যামিনো অ্যাসিড (আরগোথিওনিন) কোষের ক্ষতি প্রতিরোধে সহায়তা করে।' },
          { icon: '৫', title: 'ডায়াবেটিস ব্যবস্থাপনা', desc: 'মাশরুম পলিস্যাকারাইড ইনসুলিন প্রতিরোধ ক্ষমতা উন্নত করে এবং উপকারী ব্যাকটেরিয়ার বৃদ্ধি বাড়িয়ে পরিপাকতন্ত্র ভালো রাখে।' },
          { icon: '৬', title: 'ত্বক উন্নতকারী বৈশিষ্ট্য', desc: 'শক্তিশালী অ্যান্টিঅক্সিডেন্ট ও প্রদাহরোধী জৈব-সক্রিয় যৌগ ত্বকের জ্বালাভাব কমায়, আর্দ্রতা বাড়ায় এবং বার্ধক্য প্রতিরোধে সহায়ক।' },
        ],
      },
      {
        label: 'উপকারিতা (৭–১২)',
        items: [
          { icon: '৭', title: 'প্রিবায়োটিক ও অন্ত্রের সুস্থতা', desc: 'মাশরুমের পলিস্যাকারাইড প্রিবায়োটিক হিসেবে কাজ করে এবং অন্ত্রের উপকারী ব্যাকটেরিয়ার বৃদ্ধি ত্বরান্বিত করে।' },
          { icon: '৮', title: 'ওজন নিয়ন্ত্রণ', desc: 'প্রচুর খাদ্য আঁশ ও প্রোটিন এবং অত্যন্ত কম ক্যালোরি থাকায় ওজন নিয়ন্ত্রণের জন্য মাশরুম আদর্শ খাবার।' },
          { icon: '৯', title: 'প্রদাহরোধী বৈশিষ্ট্য', desc: 'মাশরুমে থাকা বিশেষ জৈব-সক্রিয় যৌগ শরীরের অভ্যন্তরীণ প্রদাহ কমাতে কার্যকর ভূমিকা রাখে।' },
          { icon: '১০', title: 'ভিটামিন ডি-এর প্রাকৃতিক উৎস', desc: 'মাত্র ১৫ মিনিট সূর্যের আলোতে রাখলে তিনটি কাটা মাশরুম থেকেই দৈনিক প্রস্তাবিত ভিটামিন ডি পাওয়া সম্ভব।' },
          { icon: '১১', title: 'বার্ধক্য-রোধী সুরক্ষা', desc: 'আরগোথিওনিন এবং গ্লুটাথিওন নামক দুটি অ্যান্টিঅক্সিডেন্ট বয়স-সম্পর্কিত ফ্রি র‍্যাডিক্যালের ক্ষতি থেকে কোষকে রক্ষা করে।' },
          { icon: '১২', title: 'রোগ প্রতিরোধ ক্ষমতা নিয়ন্ত্রক', desc: 'মাশরুমের ইমিউন-মডুলেটিং প্রভাব শরীরের রোগ প্রতিরোধ ক্ষমতা সুষম রাখতে ও স্ব-প্রতিরক্ষামূলক সমস্যায় সহায়ক ভূমিকা রাখে।' },
        ],
      },
    ],
  },

  corn: {
    id: 'corn',
    name: 'সতেজ বেবি কর্ন',
    enName: 'Fresh Tender Baby Corn (10 Pcs Pack)',
    pack: '১০ পিস প্যাক',
    price: 150,
    gif: 'assets/baby-corn.gif',
    still: 'assets/baby-corn-still.jpg',
    accent: '#4C8B3B',
    glow: 'rgba(76, 139, 59, 0.25)',
    particleColor: 'rgba(76, 139, 59, 0.30)',
    badge: 'খামারের তাজা ১০ পিস',
    motionCaption: 'গাছ থেকে সতেজ বেবি কর্ন সংগ্রহ করে ঝুড়িতে তোলা হচ্ছে...',
    revealNote: 'সরাসরি খামার থেকে সেলুলারের ঝুড়িতে — মূল্য দেখুন',
    revealDelayMs: 1150,
    shortDesc: 'অপরিপক্ক অবস্থায় সংগৃহীত লো-ক্যালোরি ও নন-স্টার্চি সতেজ বেবি কর্ন (১০ পিস প্যাক)। স্যুপ, সালাদ, নুডলস ও চাইনিজ রান্নার সেরা উপাদান।',
    chips: [
      { icon: '🌽', title: '২৬–৩৩ ক্যালোরি', sub: 'প্রতি ১০০ গ্রামে অত্যন্ত লো-ক্যালোরি' },
      { icon: '📉', title: 'লো গ্লাইসেমিক', sub: 'রক্তের শর্করা হঠাৎ বাড়ায় না' },
      { icon: '🌾', title: '২–৩ গ্রাম ফাইবার', sub: 'হজমশক্তি ও অন্ত্রের সুস্থতায় দারুণ' },
      { icon: '🤰', title: 'ফোলেট (ভিটামিন বি৯)', sub: 'কোষ গঠন ও গর্ভাবস্থায় উপকারী' },
      { icon: '👁️', title: 'লুটেইন ও ভিটামিন এ', sub: 'দৃষ্টিশক্তি ও রোগ প্রতিরোধ ক্ষমতা বাড়ায়' },
      { icon: '🧺', title: '১০ পিস ফ্রেশ প্যাক', sub: 'হাতে বাছাই করা কচি ও মচমচে কর্ন' },
    ],
    lead: 'বেবি কর্ন হলো অপরিপক্ক অবস্থায় (দানা শক্ত হওয়ার আগেই) সংগৃহীত একটি লো-ক্যালোরি ও নন-স্টার্চি সবজি। প্রতি ১০০ গ্রামে এতে মাত্র ২৬–৩৩ ক্যালোরি এবং প্রায় ২–৩ গ্রাম খাদ্য আঁশ (ফাইবার) থাকে। কচি অবস্থায় তোলা হয় বলে সাধারণ সুইট কর্নের তুলনায় এতে স্টার্চ ও চিনির পরিমাণ অনেক কম, অথচ জরুরি ভিটামিন, মিনারেল ও অ্যান্টিঅক্সিডেন্টে ভরপুর।',
    tabs: [
      {
        label: 'স্বাস্থ্য উপকারিতা',
        items: [
          { icon: '⚖️', title: 'ওজন ও ব্লাড সুগার নিয়ন্ত্রণ', desc: 'কম ক্যালোরি, কম ফ্যাট এবং লো গ্লাইসেমিক ইনডেক্স থাকায় দীর্ঘক্ষণ পেট ভরা রাখে এবং রক্তে শর্করার হঠাৎ বৃদ্ধি রোধ করে।' },
          { icon: '🌿', title: 'হজমশক্তি ও অন্ত্রের সুস্থতা', desc: 'পর্যাপ্ত ডায়েটারি ফাইবার নিয়মিত হজমে সহায়তা করে এবং অন্ত্রের উপকারী ব্যাকটেরিয়ার পুষ্টি জোগায়।' },
          { icon: '❤️', title: 'হৃদযন্ত্রের স্বাস্থ্য সুরক্ষা', desc: 'পটাসিয়াম, ফাইবার ও প্রাকৃতিক উদ্ভিজ্জ যৌগ সুস্থ রক্তচাপ ও কোলেস্টেরলের মাত্রা বজায় রাখতে সাহায্য করে।' },
          { icon: '🧬', title: 'গর্ভাবস্থা ও কোষের স্বাস্থ্য', desc: 'ফোলেট (ভিটামিন বি৯) সমৃদ্ধ, যা ডিএনএ সংশ্লেষণ, লোহিত রক্তকণিকা গঠন এবং গর্ভাবস্থায় শিশুর স্বাভাবিক বিকাশে সহায়ক।' },
          { icon: '👁️', title: 'দৃষ্টিশক্তি ও রোগ প্রতিরোধ ক্ষমতা', desc: 'ভিটামিন এ, ভিটামিন সি এবং লুটেইন ও জিয়াজ্যানথিনের মতো ক্যারোটিনয়েড কোষকে সুরক্ষা দেয় এবং চোখ ও ইমিউনিটি ভালো রাখে।' },
        ],
      },
      {
        label: 'ব্যবহারিক পরামর্শ',
        items: [
          { icon: '💧', title: 'সোডিয়াম সতর্কতা ও তাজা বেবি কর্নের সুবিধা', desc: 'ক্যানড বা টিনজাত বেবি কর্নে অতিরিক্ত সোডিয়াম থাকতে পারে (ব্যবহার করলে ভালোভাবে ধুয়ে নিন)। সেলুলারের তাজা বেবি কর্ন সম্পূর্ণ প্রাকৃতিক ও অতিরিক্ত লবণমুক্ত!' },
          { icon: '🥗', title: 'ধীরে ধীরে ফাইবার বাড়ান', desc: 'যারা কম ফাইবারযুক্ত খাবার খান, তারা হঠাৎ বেশি না খেয়ে ধীরে ধীরে খাদ্যতালিকায় যোগ করুন যাতে গ্যাস বা পেট ফাঁপা না হয়।' },
          { icon: '👶', title: 'ছোট শিশুদের জন্য নিরাপদ প্রস্তুতি', desc: 'ছোট শিশুদের খাওয়ানোর আগে বেবি কর্ন যথাযথভাবে লম্বালম্বি বা ছোট টুকরো করে কেটে ও নরম করে সিদ্ধ করে দিন যাতে গলায় আটকে যাওয়ার ঝুঁকি না থাকে।' },
        ],
      },
      {
        label: 'প্যাক ও রান্না',
        items: [
          { icon: '📦', title: 'প্যাকের বিবরণ', desc: 'প্রতিটি প্যাকে থাকে বাছাইকৃত ১০ পিস তাজা, কচি ও মচমচে বেবি কর্ন — দাম মাত্র ৳১৫০।' },
          { icon: '🍜', title: 'কীভাবে রান্না করবেন', desc: 'চাইনিজ ভেজিটেবল, ফ্রাইড রাইস, চিকেন স্যুপ, নুডলস, স্টিয়ার-ফ্রাই কিংবা হালকা ভাপে সালাদে অসাধারণ স্বাদ আনে।' },
        ],
      },
    ],
  },
};

/* ---------- Policy & Info Pages Content ---------- */
const INFO_PAGES = {
  about: {
    title: 'আমাদের সম্পর্কে (About Celullar)',
    html: `
      <p style="margin-bottom:12px;"><strong>Celullar (সেলুলার)</strong> বাংলাদেশের প্রতিটি পরিবারে শতভাগ খাঁটি, কেমিক্যালমুক্ত ও প্রাকৃতিক খাদ্যপণ্য পৌঁছে দেওয়ার লক্ষ্যে কাজ করছে।</p>
      <p style="margin-bottom:12px;">আমরা সরাসরি কৃষক ও ঐতিহ্যবাহী কাঠের ঘানি থেকে বাছাইকৃত মাঘী সরিষার তেল, ফার্ম-ফ্রেশ ঝিনুক মাশরুম এবং খামারের কচি বেবি কর্ন সংগ্রহ করে স্বাস্থ্যসম্মত প্যাকেজিংয়ে আপনার দোরগোড়ায় পৌঁছে দিই।</p>
      <div style="background:var(--bg);padding:14px 16px;border-radius:16px;border:1px solid var(--hairline);">
        <strong>আমাদের প্রতিশ্রুতি:</strong><br/>
        • কোনো ভেজাল, কৃত্রিম রঙ বা প্রিজারভেটিভ নয়<br/>
        • দ্রুত ও নির্ভরযোগ্য হোম ডেলিভারি (সারা বাংলাদেশ)<br/>
        • পণ্য হাতে পেয়ে যাচাই করে মূল্য পরিশোধের সুবিধা
      </div>
    `,
  },
  contact: {
    title: 'যোগাযোগ করুন (Contact Us)',
    html: `
      <p style="margin-bottom:14px;">যেকোনো অর্ডার, পরামর্শ বা পণ্যের তথ্যের জন্য সরাসরি আমাদের সাথে যোগাযোগ করুন:</p>
      <div style="display:grid;gap:10px;margin-bottom:16px;background:var(--bg);padding:16px;border-radius:16px;border:1px solid var(--hairline);">
        <div>📍 <strong>ঠিকানা:</strong> ঢাকা, বাংলাদেশ</div>
        <div>📞 <strong>হটলাইন / মোবাইল:</strong> +880 1700-000000</div>
        <div>✉️ <strong>ইমেইল:</strong> contact@celullar.com</div>
        <div>⏰ <strong>সেবার সময়:</strong> প্রতিদিন সকাল ৯টা – রাত ১০টা</div>
      </div>
      <form id="contactMiniForm">
        <div class="form-group">
          <label>আপনার নাম</label>
          <input class="form-input" required placeholder="আপনার নাম লিখুন" />
        </div>
        <div class="form-group">
          <label>মোবাইল নম্বর বা ইমেইল</label>
          <input class="form-input" required placeholder="01XXXXXXXXX" />
        </div>
        <div class="form-group">
          <label>আপনার বার্তা</label>
          <textarea class="form-input" rows="3" required placeholder="কীভাবে আপনাকে সাহায্য করতে পারি?"></textarea>
        </div>
        <button type="submit" class="btn-primary" style="width:100%;">বার্তা পাঠান</button>
      </form>
    `,
  },
  terms: {
    title: 'শর্তাবলী (Terms & Conditions)',
    html: `
      <ul style="padding-left:18px;display:grid;gap:10px;color:var(--ink-soft);">
        <li><strong>অর্ডার নিশ্চিতকরণ:</strong> চেকআউটে সঠিক নাম, ঠিকানা ও সচল মোবাইল নম্বর প্রদান করা আবশ্যক।</li>
        <li><strong>ডেলিভারি সময়:</strong> ঢাকার ভেতরে ২৪–৪৮ ঘণ্টার মধ্যে এবং ঢাকার বাইরে ২–৪ কর্মদিবসের মধ্যে ডেলিভারি সম্পন্ন হয়।</li>
        <li><strong>পচনশীল পণ্য (মাশরুম ও বেবি কর্ন):</strong> সর্বোচ্চ সতেজতা নিশ্চিত করতে অর্ডারের দিন বা পরদিন সকালেই সংগ্রহ ও ডেলিভারি করা হয়।</li>
        <li><strong>রিটার্ন নীতি:</strong> ডেলিভারি ম্যানের সামনে পণ্য যাচাই করে কোনো ত্রুটি থাকলে তাৎক্ষণিক রিটার্ন বা পরিবর্তন করা যাবে।</li>
      </ul>
    `,
  },
  privacy: {
    title: 'গোপনীয়তা নীতি (Privacy Policy)',
    html: `
      <p style="margin-bottom:12px;">Celullar (সেলুলার) আপনার ব্যক্তিগত তথ্যের সর্বোচ্চ নিরাপত্তা ও গোপনীয়তা রক্ষা করে।</p>
      <ul style="padding-left:18px;display:grid;gap:10px;color:var(--ink-soft);">
        <li>অর্ডার প্রসেস ও ডেলিভারির জন্য শুধুমাত্র আপনার নাম, ঠিকানা ও মোবাইল নম্বর ব্যবহার করা হয়।</li>
        <li>আপনার কোনো ব্যক্তিগত তথ্য তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করা হয় না।</li>
        <li>আপনার ব্রাউজারে সংরক্ষিত কার্ট, উইশলিস্ট ও অর্ডার ট্র্যাকিং ডেটা শুধুমাত্র আপনার সুবিধার্থে স্থানীয়ভাবে (localStorage) রাখা হয়।</li>
      </ul>
    `,
  },
};

/* ---------- App State (Persistent in localStorage) ---------- */
const state = {
  activeProduct: 'oil',
  activeBenefitTab: 0,
  cart: JSON.parse(localStorage.getItem('cel_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('cel_wish') || '[]'),
  user: JSON.parse(localStorage.getItem('cel_user') || 'null'),
  orders: JSON.parse(localStorage.getItem('cel_orders') || 'null') || [
    {
      id: 'CEL-2026-101',
      name: 'রহিম আহমেদ (ডেমো অর্ডার)',
      phone: '01712345678',
      address: 'বনশ্রী, রামপুরা, ঢাকা',
      items: [{ id: 'oil', name: 'দেশি সরিষার তেল (২ লিটার)', price: 620, qty: 1 }],
      delivery: 60,
      total: 680,
      payment: 'ক্যাশ অন ডেলিভারি',
      step: 2,
      date: 'আজ, সকাল ১০:৩০',
    },
  ],
  checkoutMode: 'cart', // 'cart' or 'single'
  singleCheckoutItem: null,
  priceRevealTimer: null,
};

function saveState() {
  localStorage.setItem('cel_cart', JSON.stringify(state.cart));
  localStorage.setItem('cel_wish', JSON.stringify(state.wishlist));
  localStorage.setItem('cel_orders', JSON.stringify(state.orders));
  if (state.user) localStorage.setItem('cel_user', JSON.stringify(state.user));
  else localStorage.removeItem('cel_user');
}

/* ---------- Toast Helper ---------- */
let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

/* ---------- Ambient Floating Organic Particle Canvas ---------- */
function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const particles = Array.from({ length: 28 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 2 + Math.random() * 4.5,
    vx: (Math.random() - 0.5) * 0.35,
    vy: -0.18 - Math.random() * 0.42,
    alpha: 0.15 + Math.random() * 0.4,
  }));

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  function tick() {
    ctx.clearRect(0, 0, w, h);
    const p = PRODUCTS[state.activeProduct];
    ctx.fillStyle = p.particleColor;
    for (const pt of particles) {
      pt.x += pt.vx;
      pt.y += pt.vy;
      if (pt.y < -12) { pt.y = h + 12; pt.x = Math.random() * w; }
      if (pt.x < -12) pt.x = w + 12;
      if (pt.x > w + 12) pt.x = -12;
      ctx.globalAlpha = pt.alpha;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------- Select Product & Trigger Motion Graphic Choreography ---------- */
function selectProduct(prodId, shouldScrollToStage = false) {
  const prod = PRODUCTS[prodId];
  if (!prod) return;
  state.activeProduct = prodId;
  state.activeBenefitTab = 0;

  // Update CSS theme variables
  document.documentElement.style.setProperty('--theme-accent', prod.accent);
  document.documentElement.style.setProperty('--theme-glow', prod.glow);

  // Update switcher active states
  document.querySelectorAll('.switcher-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.prod === prodId);
  });

  const stageSection = document.getElementById('scene-stage');
  stageSection.setAttribute('data-product', prodId);

  // 1. Animate GIF shell transition & reload GIF from Frame 0!
  const shell = document.getElementById('gifFrameShell');
  const gifImg = document.getElementById('activeProductGif');
  const fxOverlay = document.getElementById('fxOverlay');
  const priceCard = document.getElementById('priceRevealCard');
  const captionText = document.getElementById('motionCaptionText');

  shell.classList.add('switching');
  priceCard.classList.remove('revealed');
  stageSection.classList.remove('chips-in');

  // Set product-specific motion overlay class
  fxOverlay.className = 'fx-overlay';
  void fxOverlay.offsetWidth; // reflow to restart CSS animations
  fxOverlay.classList.add(`play-${prodId}`);

  captionText.textContent = prod.motionCaption;

  // Bust cache query string so the browser ALWAYS restarts the GIF from Frame 0 (bottle opens -> oil pours -> floor!)
  gifImg.src = `${prod.gif}?play=${Date.now()}`;
  gifImg.alt = prod.name;

  setTimeout(() => {
    shell.classList.remove('switching');
  }, 160);

  // Render 6 Arched Feature Chips (3 left, 3 right)
  const leftCol = document.getElementById('chipsLeft');
  const rightCol = document.getElementById('chipsRight');
  const makeChip = c => `
    <div class="feature-chip">
      <div class="chip-disc">${c.icon}</div>
      <div class="chip-text">
        <h4>${c.title}</h4>
        <p>${c.sub}</p>
      </div>
    </div>`;
  leftCol.innerHTML = prod.chips.slice(0, 3).map(makeChip).join('');
  rightCol.innerHTML = prod.chips.slice(3, 6).map(makeChip).join('');

  setTimeout(() => stageSection.classList.add('chips-in'), 260);

  // 2. Choreographed Delayed Price Reveal (after oil hits floor / mushroom grows / baby corn harvested!)
  document.getElementById('revealNote').textContent = prod.revealNote;
  document.getElementById('revealTitle').textContent = prod.name;
  document.getElementById('revealPrice').textContent = `৳${toBn(prod.price)}`;
  document.getElementById('revealPack').textContent = prod.pack;
  updateStageWishlistIcon();

  clearTimeout(state.priceRevealTimer);
  state.priceRevealTimer = setTimeout(() => {
    priceCard.classList.add('revealed');
  }, prod.revealDelayMs);

  // 3. Sync Scene 2 (Benefits & Nutrition)
  renderBenefitsPanel();

  if (shouldScrollToStage) {
    stageSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function replayActiveGif() {
  selectProduct(state.activeProduct, false);
  showToast('অ্যানিমেশন পুনরায় চালু হয়েছে ✨');
}

function updateStageWishlistIcon() {
  const btn = document.getElementById('stageWishBtn');
  if (!btn) return;
  const isWished = state.wishlist.includes(state.activeProduct);
  btn.classList.toggle('wished', isWished);
  btn.innerHTML = isWished ? '♥' : '♡';
  btn.setAttribute('aria-label', isWished ? 'উইশলিস্ট থেকে সরান' : 'উইশলিস্টে রাখুন');
}

/* ---------- Scene 2: Benefits & Nutrition Panel ---------- */
function renderBenefitsPanel() {
  const prod = PRODUCTS[state.activeProduct];
  document.getElementById('benefitsGif').src = prod.gif;
  document.getElementById('benefitsGif').alt = prod.name;
  document.getElementById('benefitsProdName').textContent = prod.name;
  document.getElementById('benefitsProdPack').textContent = prod.pack;
  document.getElementById('benefitsProdPrice').textContent = `৳${toBn(prod.price)}`;
  document.getElementById('benefitsHeading').textContent = `${prod.name} — পুষ্টিগুণ ও স্বাস্থ্য উপকারিতা`;
  document.getElementById('benefitsLead').textContent = prod.lead;

  const tabsEl = document.getElementById('benefitTabs');
  tabsEl.innerHTML = prod.tabs
    .map(
      (t, idx) =>
        `<button class="btab-btn ${idx === state.activeBenefitTab ? 'active' : ''}" data-tab="${idx}">${t.label}</button>`
    )
    .join('');

  tabsEl.querySelectorAll('.btab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeBenefitTab = Number(btn.dataset.tab);
      renderBenefitsPanel();
    });
  });

  const rowsEl = document.getElementById('benefitRows');
  rowsEl.classList.remove('visible');
  const items = prod.tabs[state.activeBenefitTab].items;
  rowsEl.innerHTML = items
    .map(
      (item, idx) => `
      <article class="benefit-row" style="transition-delay: ${idx * 0.07}s">
        <div class="benefit-icon">${item.icon}</div>
        <div>
          <h4>${item.title}</h4>
          <p>${item.desc}</p>
        </div>
      </article>`
    )
    .join('');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => rowsEl.classList.add('visible'));
  });
}

/* ---------- Scene 3: All 3 Products Shop Grid ---------- */
function renderShopGrid() {
  const grid = document.getElementById('shopGrid');
  grid.innerHTML = Object.values(PRODUCTS)
    .map(p => {
      const wished = state.wishlist.includes(p.id);
      return `
      <div class="shop-card" data-prod="${p.id}">
        <div class="shop-card-media" data-hover-gif="${p.gif}" data-still="${p.still}">
          <img src="${p.still}" alt="${p.name}" loading="lazy" />
          <span class="shop-card-badge">${p.badge}</span>
          <button class="shop-wish-btn ${wished ? 'wished' : ''}" data-wish="${p.id}" aria-label="উইশলিস্ট">
            ${wished ? '♥' : '♡'}
          </button>
        </div>
        <div class="shop-card-body">
          <h3>${p.name}</h3>
          <p>${p.shortDesc}</p>
        </div>
        <div class="shop-card-price-row">
          <span class="shop-price">৳${toBn(p.price)}</span>
          <span class="shop-pack">${p.pack}</span>
        </div>
        <div class="shop-card-actions">
          <button class="btn-pill-light" data-add-cart="${p.id}">কার্টে যোগ করুন</button>
          <button class="btn-pill-gold" data-buy-now="${p.id}">অর্ডার করুন</button>
        </div>
      </div>`;
    })
    .join('');

  // Hover GIF live preview on shop cards!
  grid.querySelectorAll('.shop-card-media').forEach(media => {
    const img = media.querySelector('img');
    const gif = media.dataset.hoverGif;
    const still = media.dataset.still;
    media.addEventListener('mouseenter', () => { img.src = `${gif}?h=${Date.now()}`; });
    media.addEventListener('mouseleave', () => { img.src = still; });
    media.addEventListener('click', e => {
      if (e.target.closest('.shop-wish-btn')) return;
      const pid = media.closest('.shop-card').dataset.prod;
      selectProduct(pid, true);
    });
  });

  grid.querySelectorAll('[data-wish]').forEach(btn => {
    btn.addEventListener('click', () => toggleWishlist(btn.dataset.wish));
  });
  grid.querySelectorAll('[data-add-cart]').forEach(btn => {
    btn.addEventListener('click', () => addToCart(btn.dataset.addCart, 1));
  });
  grid.querySelectorAll('[data-buy-now]').forEach(btn => {
    btn.addEventListener('click', () => openDirectCheckout(btn.dataset.buyNow));
  });
}

/* ---------- Cart & Wishlist Logic ---------- */
function addToCart(prodId, qty = 1) {
  const prod = PRODUCTS[prodId];
  if (!prod) return;
  const existing = state.cart.find(i => i.id === prodId);
  if (existing) existing.qty += qty;
  else state.cart.push({ id: prodId, qty });
  saveState();
  updateCounters(true);
  renderCartDrawer();
  showToast(`"${prod.name}" কার্টে যোগ হয়েছে 🛒`);
}

function updateCartQty(prodId, delta) {
  const item = state.cart.find(i => i.id === prodId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== prodId);
  saveState();
  updateCounters(false);
  renderCartDrawer();
}

function toggleWishlist(prodId) {
  const prod = PRODUCTS[prodId];
  if (!prod) return;
  if (state.wishlist.includes(prodId)) {
    state.wishlist = state.wishlist.filter(id => id !== prodId);
    showToast(`"${prod.name}" উইশলিস্ট থেকে সরানো হয়েছে`);
  } else {
    state.wishlist.push(prodId);
    showToast(`"${prod.name}" উইশলিস্টে সংরক্ষিত হয়েছে ♥`);
  }
  saveState();
  updateCounters(true);
  updateStageWishlistIcon();
  renderShopGrid();
  renderWishlistDrawer();
}

function getCartTotals() {
  let count = 0;
  let subtotal = 0;
  for (const item of state.cart) {
    const p = PRODUCTS[item.id];
    if (p) {
      count += item.qty;
      subtotal += p.price * item.qty;
    }
  }
  return { count, subtotal };
}

function updateCounters(animatePop = false) {
  const { count, subtotal } = getCartTotals();
  const cartBadge = document.getElementById('cartBadge');
  const wishBadge = document.getElementById('wishBadge');
  cartBadge.textContent = toBn(count);
  wishBadge.textContent = toBn(state.wishlist.length);

  document.getElementById('fcpCount').textContent = `${toBn(count)} টি পণ্য`;
  document.getElementById('fcpTotal').textContent = `৳${toBn(subtotal)}`;

  if (animatePop) {
    cartBadge.classList.add('pop');
    wishBadge.classList.add('pop');
    setTimeout(() => {
      cartBadge.classList.remove('pop');
      wishBadge.classList.remove('pop');
    }, 320);
  }

  // Update Sign In nav text if logged in
  const signInBtn = document.getElementById('navSignInBtn');
  if (state.user) {
    signInBtn.innerHTML = `👤 ${state.user.name.split(' ')[0]}`;
  } else {
    signInBtn.textContent = 'সাইন ইন';
  }
}

function renderCartDrawer() {
  const body = document.getElementById('cartDrawerBody');
  const foot = document.getElementById('cartDrawerFooter');
  const { subtotal } = getCartTotals();

  if (state.cart.length === 0) {
    body.innerHTML = `
      <div style="text-align:center;padding:48px 16px;color:var(--ink-soft);">
        <div style="font-size:2.6rem;margin-bottom:10px;">🛒</div>
        <p style="font-weight:600;margin-bottom:6px;">আপনার কার্ট এখনো খালি!</p>
        <p style="font-size:0.88rem;">পছন্দের পণ্য বেছে নিয়ে কার্টে যোগ করুন।</p>
      </div>`;
    foot.style.display = 'none';
    return;
  }

  foot.style.display = 'flex';
  body.innerHTML = state.cart
    .map(item => {
      const p = PRODUCTS[item.id];
      return `
      <div class="cart-item-row">
        <img src="${p.still}" alt="${p.name}" />
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <div style="font-size:0.8rem;color:var(--ink-soft);">${p.pack}</div>
          <div class="ci-price">৳${toBn(p.price * item.qty)}</div>
          <div class="qty-box">
            <button data-cdec="${p.id}">−</button>
            <span>${toBn(item.qty)}</span>
            <button data-cinc="${p.id}">+</button>
          </div>
        </div>
        <button class="close-x" style="width:30px;height:30px;font-size:0.9rem;" data-crem="${p.id}" title="মুছুন">✕</button>
      </div>`;
    })
    .join('');

  document.getElementById('cartSubtotalTxt').textContent = `৳${toBn(subtotal)}`;

  body.querySelectorAll('[data-cdec]').forEach(b => b.addEventListener('click', () => updateCartQty(b.dataset.cdec, -1)));
  body.querySelectorAll('[data-cinc]').forEach(b => b.addEventListener('click', () => updateCartQty(b.dataset.cinc, 1)));
  body.querySelectorAll('[data-crem]').forEach(b => b.addEventListener('click', () => updateCartQty(b.dataset.crem, -999)));
}

function renderWishlistDrawer() {
  const body = document.getElementById('wishDrawerBody');
  if (state.wishlist.length === 0) {
    body.innerHTML = `
      <div style="text-align:center;padding:48px 16px;color:var(--ink-soft);">
        <div style="font-size:2.6rem;margin-bottom:10px;">♡</div>
        <p style="font-weight:600;margin-bottom:6px;">উইশলিস্টে কোনো পণ্য নেই</p>
        <p style="font-size:0.88rem;">পছন্দের পণ্যগুলোতে হার্ট আইকনে ক্লিক করে সংরক্ষণ করুন।</p>
      </div>`;
    return;
  }

  body.innerHTML = state.wishlist
    .map(id => {
      const p = PRODUCTS[id];
      return `
      <div class="cart-item-row">
        <img src="${p.still}" alt="${p.name}" />
        <div class="cart-item-info">
          <h4>${p.name}</h4>
          <div style="font-size:0.8rem;color:var(--ink-soft);">${p.pack}</div>
          <div class="ci-price">৳${toBn(p.price)}</div>
          <div style="display:flex;gap:8px;margin-top:8px;">
            <button class="btn-primary" style="padding:6px 12px;font-size:0.8rem;" data-wcart="${p.id}">কার্টে নিন</button>
            <button class="btn-secondary" style="padding:6px 12px;font-size:0.8rem;" data-worder="${p.id}">অর্ডার</button>
          </div>
        </div>
        <button class="close-x" style="width:30px;height:30px;font-size:0.9rem;" data-wrem="${p.id}" title="সরান">✕</button>
      </div>`;
    })
    .join('');

  body.querySelectorAll('[data-wcart]').forEach(b =>
    b.addEventListener('click', () => {
      addToCart(b.dataset.wcart, 1);
      openDrawer('cartDrawer');
    })
  );
  body.querySelectorAll('[data-worder]').forEach(b =>
    b.addEventListener('click', () => openDirectCheckout(b.dataset.worder))
  );
  body.querySelectorAll('[data-wrem]').forEach(b =>
    b.addEventListener('click', () => toggleWishlist(b.dataset.wrem))
  );
}

/* ---------- Overlay / Drawer / Modal Manager ---------- */
function closeAllOverlays() {
  document.getElementById('overlayBackdrop').classList.remove('open');
  document.querySelectorAll('.drawer.open, .modal-shell.open').forEach(el => el.classList.remove('open'));
  document.getElementById('moreDropdownWrap').classList.remove('open');
}

function openDrawer(drawerId) {
  closeAllOverlays();
  if (drawerId === 'cartDrawer') renderCartDrawer();
  if (drawerId === 'wishDrawer') renderWishlistDrawer();
  document.getElementById('overlayBackdrop').classList.add('open');
  document.getElementById(drawerId).classList.add('open');
}

function openModal(modalId) {
  closeAllOverlays();
  document.getElementById('overlayBackdrop').classList.add('open');
  document.getElementById(modalId).classList.add('open');
}

/* ---------- Checkout Page (আপনার নাম, ঠিকানা, মোবাইল নম্বর) ---------- */
function openDirectCheckout(prodId) {
  const p = PRODUCTS[prodId];
  if (!p) return;
  state.checkoutMode = 'single';
  state.singleCheckoutItem = { id: prodId, qty: 1 };
  renderCheckoutModal();
  openModal('checkoutModal');
}

function openCartCheckout() {
  if (state.cart.length === 0) {
    showToast('প্রথমে কার্টে অন্তত একটি পণ্য যোগ করুন!');
    return;
  }
  state.checkoutMode = 'cart';
  renderCheckoutModal();
  openModal('checkoutModal');
}

function renderCheckoutModal() {
  const formWrap = document.getElementById('checkoutFormWrap');
  const successWrap = document.getElementById('checkoutSuccessWrap');
  formWrap.style.display = 'block';
  successWrap.style.display = 'none';

  // Auto-fill if signed in
  if (state.user) {
    const nm = document.getElementById('coName');
    const ph = document.getElementById('coPhone');
    const ad = document.getElementById('coAddress');
    if (!nm.value) nm.value = state.user.name || '';
    if (!ph.value) ph.value = state.user.phone || '';
    if (!ad.value) ad.value = state.user.address || '';
  }

  updateCheckoutSummary();
}

function updateCheckoutSummary() {
  const items = state.checkoutMode === 'single' && state.singleCheckoutItem
    ? [state.singleCheckoutItem]
    : state.cart;

  const deliveryRadio = document.querySelector('input[name="deliveryZone"]:checked');
  const deliveryCost = deliveryRadio ? Number(deliveryRadio.value) : 60;

  let subtotal = 0;
  const itemsHtml = items
    .map(item => {
      const p = PRODUCTS[item.id];
      const lineTotal = p.price * item.qty;
      subtotal += lineTotal;
      return `
      <div class="summary-line" style="align-items:center;">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="${p.still}" style="width:42px;height:42px;border-radius:10px;object-fit:cover;" alt="${p.name}" />
          <div>
            <div style="font-weight:700;font-size:0.92rem;">${p.name}</div>
            <div style="font-size:0.78rem;color:var(--ink-soft);">${p.pack} × ${toBn(item.qty)}</div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          ${
            state.checkoutMode === 'single'
              ? `<div class="qty-box" style="margin:0;">
                   <button type="button" id="coSingleDec">−</button>
                   <span>${toBn(item.qty)}</span>
                   <button type="button" id="coSingleInc">+</button>
                 </div>`
              : ''
          }
          <strong>৳${toBn(lineTotal)}</strong>
        </div>
      </div>`;
    })
    .join('');

  const grandTotal = subtotal + deliveryCost;
  document.getElementById('checkoutSummaryBox').innerHTML = `
    ${itemsHtml}
    <div class="summary-line" style="margin-top:6px;color:var(--ink-soft);">
      <span>ডেলিভারি চার্জ</span>
      <span>৳${toBn(deliveryCost)}</span>
    </div>
    <div class="summary-line total">
      <span>সর্বমোট পরিশোধযোগ্য</span>
      <span>৳${toBn(grandTotal)}</span>
    </div>
  `;

  if (state.checkoutMode === 'single') {
    const dec = document.getElementById('coSingleDec');
    const inc = document.getElementById('coSingleInc');
    if (dec) dec.onclick = () => {
      if (state.singleCheckoutItem.qty > 1) {
        state.singleCheckoutItem.qty--;
        updateCheckoutSummary();
      }
    };
    if (inc) inc.onclick = () => {
      state.singleCheckoutItem.qty++;
      updateCheckoutSummary();
    };
  }
}

function handleCheckoutSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('coName').value.trim();
  const address = document.getElementById('coAddress').value.trim();
  const phone = document.getElementById('coPhone').value.trim();
  const deliveryCost = Number(document.querySelector('input[name="deliveryZone"]:checked').value);
  const payment = document.querySelector('input[name="payMethod"]:checked').value;

  if (!name || !address || phone.length < 10) {
    showToast('অনুগ্রহ করে আপনার নাম, ঠিকানা ও সঠিক মোবাইল নম্বর দিন।');
    return;
  }

  const rawItems = state.checkoutMode === 'single' && state.singleCheckoutItem
    ? [state.singleCheckoutItem]
    : [...state.cart];

  let subtotal = 0;
  const orderItems = rawItems.map(i => {
    const p = PRODUCTS[i.id];
    subtotal += p.price * i.qty;
    return { id: p.id, name: `${p.name} (${p.pack})`, price: p.price, qty: i.qty };
  });

  const orderId = `CEL-2026-${Math.floor(1000 + Math.random() * 9000)}`;
  const newOrder = {
    id: orderId,
    name,
    address,
    phone,
    items: orderItems,
    delivery: deliveryCost,
    total: subtotal + deliveryCost,
    payment,
    step: 1,
    date: 'এইমাত্র অর্ডার করা হয়েছে',
  };

  state.orders.unshift(newOrder);
  if (state.checkoutMode === 'cart') {
    state.cart = [];
  }
  saveState();
  updateCounters(true);
  renderCartDrawer();

  // Show Order Success Confirmation
  document.getElementById('checkoutFormWrap').style.display = 'none';
  document.getElementById('checkoutSuccessWrap').style.display = 'block';
  document.getElementById('confirmedOrderId').textContent = orderId;
  document.getElementById('confirmedDetails').innerHTML = `
    <strong>নাম:</strong> ${name}<br/>
    <strong>মোবাইল:</strong> ${phone}<br/>
    <strong>ঠিকানা:</strong> ${address}<br/>
    <strong>পেমেন্ট:</strong> ${payment} • <strong>সর্বমোট:</strong> ৳${toBn(newOrder.total)}
  `;
  document.getElementById('trackNowBtn').onclick = () => {
    openModal('trackModal');
    document.getElementById('trackInput').value = orderId;
    renderTrackResult(orderId);
  };
  showToast(`অর্ডার সফল হয়েছে! আইডি: ${orderId} 🎉`);
}

/* ---------- Track Order View ---------- */
function renderTrackResult(query) {
  const out = document.getElementById('trackResultArea');
  const q = (query || '').trim().toLowerCase();
  if (!q) {
    out.innerHTML = `<p style="font-size:0.9rem;color:var(--ink-soft);">উদাহরণ হিসেবে <strong>CEL-2026-101</strong> অথবা আপনার নতুন অর্ডার আইডি/মোবাইল নম্বর দিয়ে ট্র্যাক করুন।</p>`;
    return;
  }

  const found = state.orders.find(
    o => o.id.toLowerCase() === q || o.phone.replace(/\s+/g, '').includes(q)
  );

  if (!found) {
    out.innerHTML = `
      <div style="padding:16px;border-radius:16px;background:#FFF2F0;border:1px solid #F2B8B5;color:#8B1E1E;">
        দুঃখিত! "${query}" দিয়ে কোনো অর্ডার পাওয়া যায়নি। সঠিক অর্ডার আইডি (যেমন: CEL-2026-101) বা মোবাইল নম্বর দিন।
      </div>`;
    return;
  }

  const steps = ['অর্ডার গৃহীত', 'প্যাকিং সম্পন্ন', 'কুরিয়ারে হস্তান্তর', 'ডেলিভারি পথে'];
  out.innerHTML = `
    <div style="background:var(--bg);border:1px solid var(--hairline);border-radius:20px;padding:18px;">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
        <strong>অর্ডার আইডি: ${found.id}</strong>
        <span style="color:var(--corn-green);font-weight:700;">● সক্রিয় অর্ডার</span>
      </div>
      <div style="font-size:0.88rem;color:var(--ink-soft);margin-bottom:10px;">
        গ্রাহক: <strong>${found.name}</strong> • ${found.phone}<br/>
        ঠিকানা: ${found.address} • মোট: <strong>৳${toBn(found.total)}</strong> (${found.payment})
      </div>
      <div class="track-steps">
        ${steps
          .map((lbl, idx) => {
            const cls = idx < found.step ? 'done' : idx === found.step ? 'current' : '';
            return `
            <div class="track-step ${cls}">
              <div class="step-circle">${idx < found.step ? '✓' : toBn(idx + 1)}</div>
              <span>${lbl}</span>
            </div>`;
          })
          .join('')}
      </div>
      <div style="font-size:0.85rem;border-top:1px dashed var(--hairline);padding-top:10px;">
        <strong>পণ্য তালিকা:</strong> ${found.items.map(i => `${i.name} × ${toBn(i.qty)}`).join(', ')}
      </div>
    </div>`;
}

/* ---------- Sign In / Register View ---------- */
function renderSignInView() {
  const wrap = document.getElementById('signInContent');
  if (state.user) {
    wrap.innerHTML = `
      <div style="text-align:center;padding:12px 0;">
        <div style="width:68px;height:68px;border-radius:50%;background:var(--bg-panel);display:inline-flex;align-items:center;justify-content:center;font-size:2rem;margin-bottom:12px;">👤</div>
        <h4 style="font-family:var(--font-serif);font-size:1.3rem;">স্বাগতম, ${state.user.name}!</h4>
        <p style="color:var(--ink-soft);font-size:0.92rem;margin:6px 0 18px;">মোবাইল: ${state.user.phone}<br/>ঠিকানা: ${state.user.address || 'দেওয়া হয়নি'}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
          <button class="btn-secondary" id="viewMyOrdersBtn">আমার অর্ডার ট্র্যাক করুন</button>
          <button class="btn-primary" id="signOutBtn" style="background:#9C2C2C;">সাইন আউট করুন</button>
        </div>
      </div>`;
    document.getElementById('viewMyOrdersBtn').onclick = () => {
      openModal('trackModal');
      if (state.orders[0]) {
        document.getElementById('trackInput').value = state.orders[0].id;
        renderTrackResult(state.orders[0].id);
      }
    };
    document.getElementById('signOutBtn').onclick = () => {
      state.user = null;
      saveState();
      updateCounters();
      renderSignInView();
      showToast('সফলভাবে সাইন আউট করা হয়েছে।');
    };
    return;
  }

  wrap.innerHTML = `
    <form id="signInForm">
      <div class="form-group">
        <label>আপনার নাম *</label>
        <input id="siName" class="form-input" required placeholder="যেমন: তানভীর হাসান" />
      </div>
      <div class="form-group">
        <label>মোবাইল নম্বর *</label>
        <input id="siPhone" class="form-input" type="tel" required placeholder="01XXXXXXXXX" />
      </div>
      <div class="form-group">
        <label>ঠিকানা (ঐচ্ছিক — চেকআউটে অটো-ফিল হবে)</label>
        <input id="siAddress" class="form-input" placeholder="বাসা, রোড, এলাকা, ঢাকা" />
      </div>
      <button type="submit" class="btn-primary" style="width:100%;">সাইন ইন / অ্যাকাউন্ট তৈরি করুন</button>
    </form>`;

  document.getElementById('signInForm').addEventListener('submit', e => {
    e.preventDefault();
    state.user = {
      name: document.getElementById('siName').value.trim(),
      phone: document.getElementById('siPhone').value.trim(),
      address: document.getElementById('siAddress').value.trim(),
    };
    saveState();
    updateCounters();
    renderSignInView();
    showToast(`স্বাগতম, ${state.user.name}! সাইন ইন সম্পন্ন হয়েছে।`);
  });
}

/* ---------- Info Modal (About Us, Contact, Terms, Privacy) ---------- */
function openInfoModal(pageKey) {
  const page = INFO_PAGES[pageKey];
  if (!page) return;
  document.getElementById('infoModalTitle').textContent = page.title;
  document.getElementById('infoModalBody').innerHTML = page.html;
  openModal('infoModal');

  const contactForm = document.getElementById('contactMiniForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      closeAllOverlays();
      showToast('ধন্যবাদ! আপনার বার্তা আমাদের কাছে পৌঁছেছে। শীঘ্রই যোগাযোগ করা হবে।');
    });
  }
}

/* ---------- Scene Observer (Adaptive Dark Header & Right Progress Rail) ---------- */
function initSceneObserver() {
  const sections = [
    document.getElementById('scene-hero'),
    document.getElementById('scene-stage'),
    document.getElementById('scene-benefits'),
    document.getElementById('scene-dark'),
  ];
  const header = document.getElementById('siteHeader');
  const dots = document.querySelectorAll('.rail-dot');

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.35) {
          const idx = sections.indexOf(entry.target);
          if (idx === -1) return;
          dots.forEach((d, i) => {
            d.classList.toggle('active', i === idx);
            d.classList.toggle('dark', idx === 3);
          });
          header.classList.toggle('dark-mode', idx === 3);
        }
      });
    },
    { threshold: [0.35, 0.6] }
  );

  sections.forEach(s => s && observer.observe(s));

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      sections[idx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Keyboard navigation between scenes (when no input/modal is focused)
  window.addEventListener('keydown', e => {
    if (document.querySelector('.modal-shell.open, .drawer.open')) {
      if (e.key === 'Escape') closeAllOverlays();
      return;
    }
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    const activeIdx = [...dots].findIndex(d => d.classList.contains('active'));
    if (e.key === 'ArrowRight' || e.key === 'PageDown') {
      const next = Math.min(sections.length - 1, activeIdx + 1);
      sections[next]?.scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      const prev = Math.max(0, activeIdx - 1);
      sections[prev]?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ---------- Bootstrap Everything on DOMContentLoaded ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Smooth HIVEN-style load intro rise
  requestAnimationFrame(() => {
    setTimeout(() => document.documentElement.classList.remove('intro-loading'), 120);
  });

  initAmbientCanvas();
  initSceneObserver();
  renderShopGrid();
  updateCounters(false);

  // Initialize default product on Stage without scrolling
  selectProduct('oil', false);

  // Hero 3-product cards click -> smoothly transition to Motion Stage + run GIF & Price Reveal!
  document.querySelectorAll('.hero-product-card').forEach(card => {
    card.addEventListener('click', () => selectProduct(card.dataset.prod, true));
  });

  // Switcher tabs inside Scene 1
  document.querySelectorAll('.switcher-btn').forEach(btn => {
    btn.addEventListener('click', () => selectProduct(btn.dataset.prod, false));
  });

  // Stage actions
  document.getElementById('replayGifBtn').addEventListener('click', replayActiveGif);
  document.getElementById('stageOrderBtn').addEventListener('click', () => openDirectCheckout(state.activeProduct));
  document.getElementById('stageCartBtn').addEventListener('click', () => addToCart(state.activeProduct, 1));
  document.getElementById('stageWishBtn').addEventListener('click', () => toggleWishlist(state.activeProduct));
  document.getElementById('benefitsOrderBtn').addEventListener('click', () => openDirectCheckout(state.activeProduct));

  // Header & Mobile Navigation
  const mainNav = document.getElementById('mainNav');
  document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    mainNav.classList.toggle('mobile-open');
  });

  document.getElementById('navProductsBtn').addEventListener('click', () => {
    mainNav.classList.remove('mobile-open');
    document.getElementById('scene-stage').scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('navTrackBtn').addEventListener('click', () => {
    mainNav.classList.remove('mobile-open');
    openModal('trackModal');
    renderTrackResult(state.orders[0]?.id || 'CEL-2026-101');
  });

  document.getElementById('navSignInBtn').addEventListener('click', () => {
    mainNav.classList.remove('mobile-open');
    renderSignInView();
    openModal('signInModal');
  });

  document.getElementById('navWishBtn').addEventListener('click', () => {
    mainNav.classList.remove('mobile-open');
    openDrawer('wishDrawer');
  });

  document.getElementById('navCartBtn').addEventListener('click', () => {
    mainNav.classList.remove('mobile-open');
    openDrawer('cartDrawer');
  });

  document.getElementById('floatingCartPill').addEventListener('click', () => openDrawer('cartDrawer'));

  // More Dropdown
  const moreWrap = document.getElementById('moreDropdownWrap');
  document.getElementById('navMoreBtn').addEventListener('click', e => {
    e.stopPropagation();
    moreWrap.classList.toggle('open');
  });
  document.addEventListener('click', e => {
    if (!moreWrap.contains(e.target)) moreWrap.classList.remove('open');
  });

  // Info modal triggers (from More dropdown & Footer)
  document.querySelectorAll('[data-info]').forEach(btn => {
    btn.addEventListener('click', () => {
      mainNav.classList.remove('mobile-open');
      openInfoModal(btn.dataset.info);
    });
  });

  // Footer product shortcuts -> jump straight to product GIF stage
  document.querySelectorAll('[data-jump-prod]').forEach(btn => {
    btn.addEventListener('click', () => selectProduct(btn.dataset.jumpProd, true));
  });

  // Footer Track Order shortcut
  document.querySelectorAll('[data-open-track]').forEach(btn => {
    btn.addEventListener('click', () => {
      openModal('trackModal');
      renderTrackResult(state.orders[0]?.id || 'CEL-2026-101');
    });
  });

  // Overlay & close buttons
  document.getElementById('overlayBackdrop').addEventListener('click', closeAllOverlays);
  document.querySelectorAll('[data-close-overlay]').forEach(b => b.addEventListener('click', closeAllOverlays));

  // Cart drawer checkout button
  document.getElementById('cartCheckoutBtn').addEventListener('click', openCartCheckout);

  // Checkout form events
  document.querySelectorAll('input[name="deliveryZone"]').forEach(r =>
    r.addEventListener('change', updateCheckoutSummary)
  );
  document.getElementById('checkoutForm').addEventListener('submit', handleCheckoutSubmit);

  // Track order form
  document.getElementById('trackForm').addEventListener('submit', e => {
    e.preventDefault();
    renderTrackResult(document.getElementById('trackInput').value);
  });

  // Newsletter form in Footer
  document.getElementById('newsletterForm').addEventListener('submit', e => {
    e.preventDefault();
    e.target.reset();
    showToast('ধন্যবাদ! সেলুলারের বিশেষ অফার ও আপডেট আপনি সবার আগে পাবেন।');
  });

  // Back to Top
  document.getElementById('backTopBtn').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});
