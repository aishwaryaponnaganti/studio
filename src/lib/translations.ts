export const translations = {
  en: {
    common: {
      generating: 'Generating...',
      language: 'Language',
      learnMore: 'Learn More',
    },
    header: {
      settings: 'Settings',
    },
    footer: {
      copyright: 'Built to empower. © {{year}} HerConnect. All rights reserved.',
    },
    tabs: {
      overview: 'Overview',
      employment: 'Employment',
      business: 'Business',
      settings: 'Settings',
    },
    dashboard: {
      welcomeTitle: 'Welcome to HerConnect',
      welcomeSubtitle: 'A complete ecosystem that empowers Indian women to find safe jobs, launch businesses, and receive constant guidance and protection.',
    },
    overview: {
      jobOpportunities: {
        title: 'Job Opportunities',
        description: 'Access verified jobs for educated & uneducated women, powered by AI-driven matching.',
      },
      businessAndEntrepreneurship: {
        title: 'Business & Entrepreneurship',
        description: 'Get AI feedback on your business ideas and guidance on funding and resources.',
      },
      unmatchedSafety: {
        title: 'Unmatched Safety',
        description: 'Work confidently with safety-verified jobs, live location tracking, and real-time alerts.',
      },
      fundingAssistance: {
        title: 'Funding Assistance',
        description: 'Explore government schemes, bank loans, and fintech options with AI-powered guidance.',
      },
      aiAssistant: {
        title: 'AI Assistant',
        description: 'Your 24/7 personal guide available in 24 Indian languages for all your queries.',
      },
      safetyMonitoring: {
        title: 'Safety Monitoring',
        description: 'Secure location tracking system to ensure your safety when you travel for work.',
      },
      appSettings: {
        title: 'App Settings',
        description: 'Customize your language, notifications, and other application preferences.',
      },
    },
    employment: {
      educatedJobsTitle: 'Jobs for Educated Women',
      uneducatedJobsTitle: 'Jobs for Uneducated & Semi-Skilled Women',
      applyNowButton: 'Apply Now',
      safetyRating: 'Safety Rating',
      outOf5Stars: 'out of 5 stars',
      via: 'via',
      jobType: {
        educated: 'Educated',
        uneducated: 'Uneducated',
      },
      jobDescriptionForm: {
        title: 'AI Job Description Generator',
        description: 'For entrepreneurs: enter a job title and keywords to generate a professional job description.',
        jobTitleLabel: 'Job Title',
        jobTitlePlaceholder: 'e.g., Master Tailor',
        keywordsLabel: 'Keywords',
        keywordsPlaceholder: 'e.g., cutting, stitching, pattern making, team supervision',
        error: {
          missingFields: 'Please provide both a job title and keywords.',
          generationFailed: 'Failed to generate job description. Please try again.',
        },
      },
      generateDescriptionButton: 'Generate Description',
      generatedJobDescription: {
        title: 'Generated Job Description',
      },
      safetyMonitoring: {
        title: 'Safety Monitoring',
        description: 'Enable live monitoring when traveling for a job to ensure your security.',
        enableMonitoring: 'Enable Monitoring',
        monitoringActive: 'Monitoring Active',
        sendAlertButton: 'Send Emergency Alert',
        status: {
          title: 'Status: Safe & Monitored',
          description: 'Your location ({{lat}}, {{long}}) is being tracked. In case of deviation into an unsafe area, your emergency contacts will be alerted.',
        },
        enabled: {
          title: 'Monitoring Enabled',
          description: 'Your location is now being securely monitored.',
        },
        disabled: {
          title: 'Monitoring Disabled',
          description: 'Location tracking has been turned off.',
        },
        error: {
          title: 'Location Error',
          unknown: 'An unknown error occurred while getting your location.',
          permissionDenied: 'Please allow location access in your browser settings to use this feature.',
          unavailable: 'Your location information is currently unavailable.',
        },
      },
    },
    business: {
      generator: {
        title: 'AI Business Plan Generator',
        description: 'Enter a simple idea, refine it with AI into a detailed prompt, and then generate a full business plan.',
      },
      recorder: {
        recordIdea: 'Record Idea',
        stop: 'Stop',
        transcribing: 'Transcribing...',
      },
      generatePromptButton: 'Generate Prompt',
      ideaLabel: 'Your Business Idea',
      ideaPlaceholder: "e.g., 'An app for selling handmade crafts by rural women' or use the voice recorder.",
      ideaHelpText: 'Start with a simple idea, then click "Generate Prompt" to let AI expand it for a better analysis.',
      generatePlanButton: 'Generate Business Plan',
      generatedPlan: {
        title: 'AI-Generated Business Plan',
        playAlt: 'Play Business Plan',
      },
      funding: {
        title: 'Funding Assistance',
        interestRate: 'Interest Rate',
        eligibility: 'Eligibility',
        schemes: {
          mudraYojana: {
            name: 'Mudra Yojana',
            description: 'Collateral-free loans up to ₹10 lakh for non-corporate, non-farm small/micro enterprises.',
            interest: 'Varies by bank',
            eligibility: 'All non-farm businesses',
          },
          standUpIndia: {
            name: 'Stand-Up India',
            description: 'Bank loans between ₹10 lakh and ₹1 Crore to at least one SC/ST and one woman borrower per bank branch.',
            interest: 'Base Rate + 3% + Tenor Premium',
            eligibility: 'SC/ST or Women Entrepreneurs',
          },
          pmegp: {
            name: 'PMEGP',
            description: 'A credit-linked subsidy programme for setting up of new micro-enterprises in the non-farm sector.',
            interest: 'Varies',
            eligibility: 'Above 18 years, passed 8th standard',
          },
        },
      },
      banks: {
        title: 'Explore Banks',
        visitWebsite: 'Visit Website',
        list: {
          sbi: { description: "India's largest public sector bank." },
          pnb: { description: 'One of the oldest banks in India.' },
          bob: { description: 'A major Indian multinational, public sector banking company.' },
          hdfc: { description: "India's largest private sector bank by assets." },
          icici: { description: 'A multinational banking and financial services company.' },
        },
      },
      errors: {
        ideaTooShortForPlan: 'Please provide a detailed business idea (at least 20 characters).',
        planGenerationFailed: 'Failed to generate business plan. Please try again.',
        ideaTooShortForPrompt: {
          title: 'Idea Too Short',
          description: 'Please enter a brief business idea first (at least 10 characters).',
        },
        promptGenerationFailed: {
          title: 'Prompt Generation Failed',
          description: 'Could not generate a better prompt. Please try again.',
        },
        transcriptionFailed: {
          title: 'Transcription Failed',
          description: 'Could not transcribe audio. Please try again.',
        },
        microphoneError: {
          title: 'Microphone Error',
          description: 'Could not access microphone. Please check permissions.',
        },
        playbackFailed: {
          title: 'Playback Failed',
          description: 'Could not generate audio for the business plan. Please try again.',
        },
      },
    },
    settings: {
      title: 'Application Settings',
      description: 'Manage your language, notification, and theme preferences.',
      language: {
        label: 'Language',
        placeholder: 'Select language',
      },
      notifications: {
        label: 'Push Notifications',
        description: 'Receive updates about new jobs and features.',
      },
      darkMode: {
        label: 'Dark Mode',
        description: 'Switch between light and dark themes.',
      },
    },
    assistant: {
      title: '24/7 AI Assistant',
      description: 'Your personal guide. Ask me anything in your native language.',
      open: 'Open AI Assistant',
      selectLanguagePlaceholder: 'Select a language',
      inputPlaceholder: 'Type your message...',
      error: "Sorry, I couldn't process your request. Please try again.",
    },
  },
  hi: {
    common: {
      generating: 'बनाया जा रहा है...',
      language: 'भाषा',
      learnMore: 'और जानें',
    },
    header: {
      settings: 'सेटिंग्स',
    },
    footer: {
      copyright: 'सशक्त बनाने के लिए निर्मित। © {{year}} हरकनेक्ट। सर्वाधिकार सुरक्षित।',
    },
    tabs: {
      overview: 'अवलोकन',
      employment: 'रोजगार',
      business: 'व्यवसाय',
      settings: 'सेटिंग्स',
    },
    dashboard: {
      welcomeTitle: 'हरकनेक्ट में आपका स्वागत है',
      welcomeSubtitle: 'एक संपूर्ण पारिस्थितिकी तंत्र जो भारतीय महिलाओं को सुरक्षित नौकरी खोजने, व्यवसाय शुरू करने और निरंतर मार्गदर्शन और सुरक्षा प्राप्त करने के लिए सशक्त बनाता है।',
    },
    overview: {
      jobOpportunities: {
        title: 'नौकरी के अवसर',
        description: 'AI-संचालित मिलान द्वारा शिक्षित और अशिक्षित महिलाओं के लिए सत्यापित नौकरियों तक पहुँचें।',
      },
      businessAndEntrepreneurship: {
        title: 'व्यवसाय और उद्यमिता',
        description: 'अपने व्यावसायिक विचारों पर AI से प्रतिक्रिया प्राप्त करें और धन और संसाधनों पर मार्गदर्शन प्राप्त करें।',
      },
      unmatchedSafety: {
        title: 'अद्वितीय सुरक्षा',
        description: 'सुरक्षा-सत्यापित नौकरियों, लाइव लोकेशन ट्रैकिंग और रीयल-टाइम अलर्ट के साथ आत्मविश्वास से काम करें।',
      },
      fundingAssistance: {
        title: 'धन सहायता',
        description: 'AI-संचालित मार्गदर्शन के साथ सरकारी योजनाओं, बैंक ऋणों और फिनटेक विकल्पों का अन्वेषण करें।',
      },
      aiAssistant: {
        title: 'AI सहायक',
        description: 'आपके सभी प्रश्नों के लिए 24 भारतीय भाषाओं में उपलब्ध आपका 24/7 व्यक्तिगत मार्गदर्शक।',
      },
      safetyMonitoring: {
        title: 'सुरक्षा निगरानी',
        description: 'काम के लिए यात्रा करते समय आपकी सुरक्षा सुनिश्चित करने के लिए सुरक्षित स्थान ट्रैकिंग प्रणाली।',
      },
      appSettings: {
        title: 'ऐप सेटिंग्स',
        description: 'अपनी भाषा, सूचनाएं और अन्य एप्लिकेशन प्राथमिकताएं अनुकूलित करें।',
      },
    },
    employment: {
      educatedJobsTitle: 'शिक्षित महिलाओं के लिए नौकरियां',
      uneducatedJobsTitle: 'अशिक्षित और अर्ध-कुशल महिलाओं के लिए नौकरियां',
      applyNowButton: 'अभी आवेदन करें',
      safetyRating: 'सुरक्षा रेटिंग',
      outOf5Stars: '5 में से',
      via: 'द्वारा',
      jobType: {
        educated: 'शिक्षित',
        uneducated: 'अशिक्षित',
      },
      jobDescriptionForm: {
        title: 'AI नौकरी विवरण जेनरेटर',
        description: 'उद्यमियों के लिए: एक पेशेवर नौकरी विवरण बनाने के लिए नौकरी का शीर्षक और कीवर्ड दर्ज करें।',
        jobTitleLabel: 'पद का नाम',
        jobTitlePlaceholder: 'जैसे, मास्टर टेलर',
        keywordsLabel: 'कीवर्ड',
        keywordsPlaceholder: 'जैसे, कटिंग, सिलाई, पैटर्न बनाना, टीम पर्यवेक्षण',
        error: {
          missingFields: 'कृपया नौकरी का शीर्षक और कीवर्ड दोनों प्रदान करें।',
          generationFailed: 'नौकरी का विवरण बनाने में विफल। कृपया फिर से प्रयास करें।',
        },
      },
      generateDescriptionButton: 'विवरण उत्पन्न करें',
      generatedJobDescription: {
        title: 'उत्पन्न नौकरी का विवरण',
      },
      safetyMonitoring: {
        title: 'सुरक्षा निगरानी',
        description: 'नौकरी के लिए यात्रा करते समय अपनी सुरक्षा सुनिश्चित करने के लिए लाइव निगरानी सक्षम करें।',
        enableMonitoring: 'निगरानी सक्षम करें',
        monitoringActive: 'निगरानी सक्रिय',
        sendAlertButton: 'आपातकालीन चेतावनी भेजें',
        status: {
          title: 'स्थिति: सुरक्षित और निगरानी में',
          description: 'आपके स्थान ({{lat}}, {{long}}) को ट्रैक किया जा रहा है। असुरक्षित क्षेत्र में विचलन के मामले में, आपके आपातकालीन संपर्कों को सतर्क किया जाएगा।',
        },
        enabled: {
          title: 'निगरानी सक्षम',
          description: 'अब आपके स्थान की सुरक्षित रूप से निगरानी की जा रही है।',
        },
        disabled: {
          title: 'निगरानी अक्षम',
          description: 'स्थान ट्रैकिंग बंद कर दी गई है।',
        },
        error: {
          title: 'स्थान त्रुटि',
          unknown: 'आपका स्थान प्राप्त करते समय एक अज्ञात त्रुटि हुई।',
          permissionDenied: 'इस सुविधा का उपयोग करने के लिए कृपया अपनी ब्राउज़र सेटिंग्स में स्थान पहुंच की अनुमति दें।',
          unavailable: 'आपकी स्थान जानकारी वर्तमान में अनुपलब्ध है।',
        },
      },
    },
    business: {
      generator: {
        title: 'AI व्यापार योजना जेनरेटर',
        description: 'एक सरल विचार दर्ज करें, इसे AI के साथ एक विस्तृत प्रॉम्प्ट में परिष्कृत करें, और फिर एक पूर्ण व्यापार योजना बनाएं।',
      },
      recorder: {
        recordIdea: 'विचार रिकॉर्ड करें',
        stop: 'रोकें',
        transcribing: 'ट्रांसक्राइब किया जा रहा है...',
      },
      generatePromptButton: 'प्रॉम्प्ट उत्पन्न करें',
      ideaLabel: 'आपका व्यापार विचार',
      ideaPlaceholder: "जैसे, 'ग्रामीण महिलाओं द्वारा हस्तनिर्मित शिल्प बेचने के लिए एक ऐप' या वॉयस रिकॉर्डर का उपयोग करें।",
      ideaHelpText: 'एक सरल विचार से शुरू करें, फिर बेहतर विश्लेषण के लिए AI को इसे विस्तारित करने देने के लिए "प्रॉम्प्ट उत्पन्न करें" पर क्लिक करें।',
      generatePlanButton: 'व्यापार योजना बनाएं',
      generatedPlan: {
        title: 'AI-जनित व्यापार योजना',
        playAlt: 'व्यापार योजना चलाएं',
      },
      funding: {
        title: 'धन सहायता',
        interestRate: 'ब्याज दर',
        eligibility: 'पात्रता',
        schemes: {
           mudraYojana: {
            name: 'मुद्रा योजना',
            description: 'गैर-कॉर्पोरेट, गैर-कृषि छोटे/सूक्ष्म उद्यमों के लिए ₹10 लाख तक का बिना गारंटी वाला ऋण।',
            interest: 'बैंक के अनुसार बदलता है',
            eligibility: 'सभी गैर-कृषि व्यवसाय',
          },
          standUpIndia: {
            name: 'स्टैंड-अप इंडिया',
            description: 'प्रति बैंक शाखा में कम से कम एक SC/ST और एक महिला उधारकर्ता को ₹10 लाख से ₹1 करोड़ के बीच बैंक ऋण।',
            interest: 'आधार दर + 3% + अवधि प्रीमियम',
            eligibility: 'SC/ST या महिला उद्यमी',
          },
          pmegp: {
            name: 'PMEGP',
            description: 'गैर-कृषि क्षेत्र में नए सूक्ष्म उद्यमों की स्थापना के लिए एक क्रेडिट-लिंक्ड सब्सिडी कार्यक्रम।',
            interest: 'बदलता रहता है',
            eligibility: '18 वर्ष से अधिक, 8वीं कक्षा उत्तीर्ण',
          },
        },
      },
      banks: {
        title: 'बैंकों का अन्वेषण करें',
        visitWebsite: 'वेबसाइट पर जाएं',
        list: {
          sbi: { description: 'भारत का सबसे बड़ा सार्वजनिक क्षेत्र का बैंक।' },
          pnb: { description: 'भारत के सबसे पुराने बैंकों में से एक।' },
          bob: { description: 'एक प्रमुख भारतीय बहुराष्ट्रीय, सार्वजनिक क्षेत्र की बैंकिंग कंपनी।' },
          hdfc: { description: 'संपत्ति के हिसाब से भारत का सबसे बड़ा निजी क्षेत्र का बैंक।' },
          icici: { description: 'एक बहुराष्ट्रीय बैंकिंग और वित्तीय सेवा कंपनी।' },
        },
      },
      errors: {
        ideaTooShortForPlan: 'कृपया एक विस्तृत व्यापार विचार प्रदान करें (कम से कम 20 अक्षर)।',
        planGenerationFailed: 'व्यापार योजना बनाने में विफल। कृपया फिर से प्रयास करें।',
        ideaTooShortForPrompt: {
          title: 'विचार बहुत छोटा है',
          description: 'कृपया पहले एक संक्षिप्त व्यापार विचार दर्ज करें (कम से कम 10 अक्षर)।',
        },
        promptGenerationFailed: {
          title: 'प्रॉम्प्ट बनाने में विफल',
          description: 'एक बेहतर प्रॉम्प्ट नहीं बना सका। कृपया फिर से प्रयास करें।',
        },
        transcriptionFailed: {
          title: 'ट्रांसक्रिप्शन विफल',
          description: 'ऑडियो को ट्रांसक्राइब नहीं किया जा सका। कृपया फिर से प्रयास करें।',
        },
        microphoneError: {
          title: 'माइक्रोफोन त्रुटि',
          description: 'माइक्रोफोन तक नहीं पहुंच सका। कृपया अनुमतियों की जांच करें।',
        },
        playbackFailed: {
          title: 'प्लेबैक विफल',
          description: 'व्यापार योजना के लिए ऑडियो नहीं बनाया जा सका। कृपया फिर से प्रयास करें।',
        },
      },
    },
    settings: {
      title: 'एप्लिकेशन सेटिंग्स',
      description: 'अपनी भाषा, अधिसूचना और थीम प्राथमिकताएं प्रबंधित करें।',
      language: {
        label: 'भाषा',
        placeholder: 'भाषा चुनें',
      },
      notifications: {
        label: 'पुश सूचनाएं',
        description: 'नई नौकरियों और सुविधाओं के बारे में अपडेट प्राप्त करें।',
      },
      darkMode: {
        label: 'डार्क मोड',
        description: 'लाइट और डार्क थीम के बीच स्विच करें।',
      },
    },
    assistant: {
      title: '24/7 AI सहायक',
      description: 'आपका व्यक्तिगत मार्गदर्शक। अपनी मूल भाषा में मुझसे कुछ भी पूछें।',
      open: 'AI सहायक खोलें',
      selectLanguagePlaceholder: 'एक भाषा चुनें',
      inputPlaceholder: 'अपना संदेश टाइप करें...',
      error: 'क्षमा करें, मैं आपके अनुरोध को संसाधित नहीं कर सका। कृपया फिर से प्रयास करें।',
    },
  },
};

type NestedObject<T> = {
  [key: string]: T | NestedObject<T>;
};

type Translations = NestedObject<string>;

const flattenObject = (obj: NestedObject<string>, prefix = ''): Record<string, string> => {
  return Object.keys(obj).reduce((acc, k) => {
    const pre = prefix.length ? prefix + '.' : '';
    if (typeof obj[k] === 'object' && obj[k] !== null) {
      Object.assign(acc, flattenObject(obj[k] as NestedObject<string>, pre + k));
    } else {
      acc[pre + k] = obj[k] as string;
    }
    return acc;
  }, {} as Record<string, string>);
};

export type TranslationKey = keyof typeof enFlattened;

const enFlattened = flattenObject(translations.en);
