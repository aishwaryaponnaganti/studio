
export const translations = {
  en: {
    common: {
      generating: 'Generating...',
      language: 'Language',
      learnMore: 'Learn More',
      error: 'Error',
    },
    header: {
      settings: 'Settings',
    },
    footer: {
      copyright: 'Built to empower. © {{year}} Her Connect. All rights reserved.',
    },
    tabs: {
      overview: 'Overview',
      employment: 'Employment',
      business: 'Business',
      freelance: 'Freelance',
      settings: 'Settings',
    },
    dashboard: {
      welcomeTitle: 'Welcome to Her Connect',
      welcomeSubtitle: 'A complete ecosystem that empowers Indian women to find safe jobs, launch businesses, and receive constant guidance and protection.',
    },
    overview: {
       careerPath: {
        title: 'AI Career Path',
        description: 'Get a personalized career plan from our AI, suggesting jobs and skills just for you.',
      },
      jobOpportunities: {
        title: 'Job Opportunities',
        description: 'Access verified jobs for educated & uneducated women, powered by AI-driven matching.',
      },
      businessAndEntrepreneurship: {
        title: 'Business & Entrepreneurship',
        description: 'Get AI feedback on your business ideas and guidance on funding and resources.',
      },
      fraudProtection: {
        title: 'AI Fraud Protection',
        description: 'Stay safe with an AI layer that detects scam messages, fake employers, and risky websites.',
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
      freelance: {
        title: 'Freelance Marketplace',
        description: 'Offer your services, find projects, and earn money remotely in a safe, women-only platform.'
      }
    },
    employment: {
      professionalJobsTitle: 'Recommended Professional Roles',
      localJobsTitle: 'Nearby Home-Based Opportunities',
      applyNowButton: 'Apply Now',
      safetyRating: 'Safety Rating',
      outOf5Stars: 'out of 5 stars',
      via: 'via',
      jobType: {
        professional: 'Professional',
        local: 'Local / Home-Based',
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
      familySafety: {
        title: 'Family Safety Sync',
        description: 'Build family trust by sharing your live location and work schedule with trusted contacts.',
        liveLocation: 'Share Live Location',
        shareSchedule: {
            label: 'Share My Work Schedule',
            description: 'Optionally share your work hours for peace of mind.'
        }
      },
      monitoring: {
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
      branding: {
        title: 'AI Branding Kit Generator',
        description: 'Describe your business idea to get a unique name, tagline, logo, and color theme.',
        placeholder: 'e.g., "A home-based bakery selling organic cakes in my local area."',
        button: 'Generate Branding Kit',
        results: {
          title: 'Your AI-Generated Branding Kit',
          description: 'Here are the creative assets for your new business idea.',
          colorTheme: 'Brand Color Theme',
        },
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
      registration: {
        title: 'Registration & Compliance',
        benefits: 'Benefits',
        items: {
          gst: {
            name: 'GST Registration',
            description: 'Required for businesses with an annual turnover above a certain limit, allowing you to collect taxes.',
            benefits: 'Input tax credit, legal recognition, and easier interstate trade.'
          },
          msme: {
            name: 'MSME Registration (Udyam)',
            description: 'Registers your business as a Micro, Small, or Medium Enterprise with the government.',
            benefits: 'Access to government schemes, loans at lower interest rates, and other benefits.'
          },
          fssai: {
            name: 'FSSAI License',
            description: 'Mandatory for any business involved in the manufacturing, processing, or selling of food products.',
            benefits: 'Ensures food safety, builds consumer trust, and is a legal requirement.'
          },
          trademark: {
            name: 'Trademark Basics',
            description: 'Protects your brand name, logo, and tagline from being used by others.',
            benefits: 'Creates a unique brand identity and provides legal protection for your brand.'
          }
        }
      },
      financialTools: {
        title: 'Financial Independence Tools',
        button: 'Use Tool',
        tools: {
          sipCalculator: {
            title: 'SIP Calculator',
            description: 'Plan your mutual fund investments for long-term goals.',
          },
          autoSaving: {
            title: 'Piggy Bank Auto-Saving',
            description: 'Automatically save small amounts to build your savings.',
          },
          insurance: {
            title: 'Insurance Awareness',
            description: 'Learn about insurance to protect your family and business.',
          },
          loanComparison: {
            title: 'Loan Comparison Engine',
            description: 'Compare loan offers from different banks and NBFCs.',
          },
          emiPlanner: {
            title: 'EMI Planner',
            description: 'Calculate your monthly loan installments and plan your budget.',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'Please provide a detailed business idea (at least 20 characters).',
        planGenerationFailed: 'Failed to generate business plan. Please try again.',
        ideaTooShortForPrompt: {
          title: 'Idea Too Short',
          description: 'Please enter a brief business idea first (at least 10 characters).',
        },
        ideaTooShortForBranding: 'Please provide a brief business idea (at least 10 characters) to generate branding.',
        brandingGenerationFailed: 'Could not generate branding assets. Please try again.',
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
    freelance: {
      title: 'Women-Only Freelancer Marketplace',
      description: 'Offer your skills, find projects, and earn remotely in a safe and supportive community.',
      featuredFreelancers: {
        title: 'Featured Freelancers',
        viewProfile: 'View Profile',
        rating: 'Rating',
        reviews: 'Reviews'
      },
      availableProjects: {
        title: 'Available Projects',
        apply: 'Apply',
        budget: 'Budget'
      },
      createProfile: {
        title: 'Become a Freelancer',
        description: "Ready to offer your skills? Create your profile now and start connecting with clients.",
        button: 'Create Your Profile'
      },
      profiles: {
        writer: { name: 'Priya S.', skill: 'Content Writer' },
        designer: { name: 'Anjali K.', skill: 'Graphic Designer' },
        cook: { name: 'Sunita M.', skill: 'Home Cook' }
      },
      projects: {
        logoDesign: {
          title: 'Logo Design for a New Cafe',
          description: 'We need a modern and friendly logo for our new cafe opening in Mumbai. Looking for a creative designer.'
        },
        blogWriting: {
          title: 'Blog Articles on Health Topics',
          description: 'Seeking a writer to create 5 well-researched blog posts (800 words each) on women\'s health and wellness.'
        },
        translation: {
          title: 'Translate a Document from English to Hindi',
          description: 'We have a 10-page user manual that needs to be accurately translated from English to Hindi for our app.'
        }
      }
    },
    settings: {
      title: 'Application Settings',
      description: 'Manage your app preferences and account settings.',
      language: {
        label: 'Language',
        placeholder: 'Select language',
      },
      notifications: {
        title: 'Notification Preferences',
        description: 'Choose what updates you want to receive.',
        jobAlerts: {
          label: 'Job Alerts',
          description: 'Get notified about new job opportunities matching your profile.',
        },
        projectAlerts: {
          label: 'Freelance Project Alerts',
          description: 'Receive alerts for new freelance projects in your skill category.',
        },
      },
      darkMode: {
        label: 'Dark Mode',
        description: 'Switch between light and dark themes.',
      },
      privacy: {
        title: 'Privacy & Safety',
        description: 'Manage your safety settings and personal data.',
        trustedContacts: {
          label: 'Trusted Contacts',
          description: 'Add or remove family members for your Family Safety Sync.',
          button: 'Manage',
        },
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
    careerAdvisor: {
      title: 'AI Career Advisor',
      description: "Don't know where to start? Tell us your skills and interests, and our AI will create a personalized career plan for you.",
      skillsLabel: 'Your Skills',
      skillsPlaceholder: 'e.g., cooking, cleaning, can read a little',
      interestsLabel: 'Your Interests',
      interestsPlaceholder: 'e.g., making clothes, helping people, driving',
      button: 'Get My Career Plan',
      errors: {
        missingFields: 'Please tell us your skills and interests.',
        generationFailed: 'Could not generate a career plan. Please try again later.',
      },
      results: {
        jobSuggestions: {
          title: 'Recommended Job Roles',
          immediateFit: 'Immediate Fit',
        },
        skillPlan: {
          title: 'Your Skill Development Plan',
          nextStep: 'A Better Career is a Step Away',
        },
        futureCareers: {
          title: 'Your Future Career Path',
        },
      },
    },
    interviewSimulator: {
      title: 'AI Interview Simulator',
      description: 'Practice for your next job interview. Enter a job title to get started.',
      jobTitleLabel: 'Job Title to Practice For',
      jobTitlePlaceholder: 'e.g., "React Developer" or "Store Helper"',
      button: 'Start Practice Session',
      errors: {
        missingJobTitle: 'Please enter a job title to start the simulation.',
        generationFailed: 'Failed to generate interview session. Please try again.',
      },
      results: {
        title: 'Your Interview Practice Session',
        description: 'Review the questions and model answers below to prepare.',
        questionsTitle: 'Interview Questions',
        modelAnswer: 'Model Answer',
        prepTipsTitle: 'Preparation Tips',
        confidenceTipsTitle: 'Confidence Tips',
      },
    },
    scholarships: {
      title: 'Scholarship &amp; Grants Finder',
      description: 'Find financial support for your education and skill development from various sources.',
      findButton: 'Find Opportunities',
      categories: {
        college: {
          title: 'College Scholarships',
          description: 'Funding for undergraduate and postgraduate degrees.',
        },
        skill: {
          title: 'Skill Scholarships',
          description: 'Grants for vocational training and certification courses.',
        },
        government: {
          title: 'Government Funding',
          description: 'Explore schemes and financial aid from government programs.',
        },
        ngo: {
          title: 'NGO &amp; Private Grants',
          description: 'Financial support from non-profits and private organizations.',
        },
      },
    },
  },
  hi: {
    common: {
      generating: 'बनाया जा रहा है...',
      language: 'भाषा',
      learnMore: 'और जानें',
      error: 'त्रुटि',
    },
    header: {
      settings: 'सेटिंग्स',
    },
    footer: {
      copyright: 'सशक्त बनाने के लिए निर्मित। © {{year}} हर कनेक्ट। सर्वाधिकार सुरक्षित।',
    },
    tabs: {
      overview: 'अवलोकन',
      employment: 'रोजगार',
      business: 'व्यवसाय',
      freelance: 'फ्रीलांस',
      settings: 'सेटिंग्स',
    },
    dashboard: {
      welcomeTitle: 'हर कनेक्ट में आपका स्वागत है',
      welcomeSubtitle: 'एक संपूर्ण पारिस्थितिकी तंत्र जो भारतीय महिलाओं को सुरक्षित नौकरी खोजने, व्यवसाय शुरू करने और निरंतर मार्गदर्शन और सुरक्षा प्राप्त करने के लिए सशक्त बनाता है।',
    },
    overview: {
      careerPath: {
        title: 'AI करियर पथ',
        description: 'हमारे AI से एक व्यक्तिगत करियर योजना प्राप्त करें, जो सिर्फ आपके लिए नौकरियों और कौशल का सुझाव देती है।',
      },
      jobOpportunities: {
        title: 'नौकरी के अवसर',
        description: 'AI-संचालित मिलान द्वारा शिक्षित और अशिक्षित महिलाओं के लिए सत्यापित नौकरियों तक पहुँचें।',
      },
      businessAndEntrepreneurship: {
        title: 'व्यवसाय और उद्यमिता',
        description: 'अपने व्यावसायिक विचारों पर AI से प्रतिक्रिया प्राप्त करें और धन और संसाधनों पर मार्गदर्शन प्राप्त करें।',
      },
      fraudProtection: {
        title: 'AI धोखाधड़ी से सुरक्षा',
        description: 'घोटाले के संदेशों, नकली नियोक्ताओं और जोखिम भरी वेबसाइटों का पता लगाने वाली AI परत से सुरक्षित रहें।',
      },
      fundingAssistance: {
        title: 'धन सहायता',
        description: 'AI-संचालित मार्गदर्शन के साथ सरकारी योजनाओं, बैंक ऋणों और फिनटेक विकल्पों का अन्वेषण करें।',
      },
      aiAssistant: {
        title: 'AI सहायक',
        description: 'आपके सभी प्रश्नों के لیے 24 भारतीय भाषाओं में उपलब्ध आपका 24/7 व्यक्तिगत मार्गदर्शक।',
      },
      safetyMonitoring: {
        title: 'सुरक्षा निगरानी',
        description: 'काम के लिए यात्रा करते समय आपकी सुरक्षा सुनिश्चित करने के लिए सुरक्षित स्थान ट्रैकिंग प्रणाली।',
      },
      appSettings: {
        title: 'ऐप सेटिंग्स',
        description: 'अपनी भाषा, सूचनाएं और अन्य एप्लिकेशन प्राथमिकताएं अनुकूलित करें।',
      },
      freelance: {
        title: 'फ्रीलांस मार्केटप्लेस',
        description: 'एक सुरक्षित, केवल-महिलाओं के लिए बने मंच में अपनी सेवाएं प्रदान करें, प्रोजेक्ट खोजें और दूर से पैसे कमाएँ।'
      }
    },
    employment: {
      professionalJobsTitle: 'अनुशंसित व्यावसायिक भूमिकाएँ',
      localJobsTitle: 'आस-पास के घर-आधारित अवसर',
      applyNowButton: 'अभी आवेदन करें',
      safetyRating: 'सुरक्षा रेटिंग',
      outOf5Stars: '5 में से',
      via: 'द्वारा',
      jobType: {
        professional: 'व्यावसायिक',
        local: 'स्थानीय / घर-आधारित',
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
      familySafety: {
        title: 'पारिवारिक सुरक्षा सिंक',
        description: 'विश्वसनीय संपर्कों के साथ अपना लाइव स्थान और कार्य शेड्यूल साझा करके पारिवारिक विश्वास बनाएँ।',
        liveLocation: 'लाइव स्थान साझा करें',
        shareSchedule: {
          label: 'मेरा कार्य शेड्यूल साझा करें',
          description: 'मन की शांति के लिए वैकल्पिक रूप से अपने काम के घंटे साझा करें।'
        }
      },
      monitoring: {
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
      ideaHelpText: 'एक सरल विचार से शुरू करें, फिर बेहतर विश्लेषण के लिए AI को इसे विस्तारित करने देने के لیے "प्रॉम्प्ट उत्पन्न करें" पर क्लिक करें।',
      generatePlanButton: 'व्यापार योजना बनाएं',
      generatedPlan: {
        title: 'AI-जनित व्यापार योजना',
        playAlt: 'व्यापार योजना चलाएं',
      },
      branding: {
        title: 'AI ब्रांडिंग किट जेनरेटर',
        description: 'एक अनूठा नाम, टैगलाइन, लोगो और रंग थीम प्राप्त करने के लिए अपने व्यापार के विचार का वर्णन करें।',
        placeholder: 'जैसे, "मेरे स्थानीय क्षेत्र में जैविक केक बेचने वाली एक घर-आधारित बेकरी।"',
        button: 'ब्रांडिंग किट बनाएं',
        results: {
          title: 'आपकी AI-जनित ब्रांडिंग किट',
          description: 'यहाँ आपके नए व्यापार विचार के लिए रचनात्मक संपत्ति हैं।',
          colorTheme: 'ब्रांड रंग थीम',
        },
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
      registration: {
        title: 'पंजीकरण और अनुपालन',
        benefits: 'लाभ',
        items: {
          gst: {
            name: 'GST पंजीकरण',
            description: 'एक निश्चित सीमा से अधिक वार्षिक कारोबार वाले व्यवसायों के लिए आवश्यक, आपको कर एकत्र करने की अनुमति देता है।',
            benefits: 'इनपुट टैक्स क्रेडिट, कानूनी मान्यता, और आसान अंतर-राज्यीय व्यापार।'
          },
          msme: {
            name: 'MSME पंजीकरण (उद्योग)',
            description: 'आपके व्यवसाय को सरकार के साथ सूक्ष्म, लघु, या मध्यम उद्यम के रूप में पंजीकृत करता है।',
            benefits: 'सरकारी योजनाओं, कम ब्याज दरों पर ऋण, और अन्य लाभों तक पहुंच।'
          },
          fssai: {
            name: 'FSSAI लाइसेंस',
            description: 'खाद्य उत्पादों के निर्माण, प्रसंस्करण, या बिक्री में शामिल किसी भी व्यवसाय के लिए अनिवार्य।',
            benefits: 'खाद्य सुरक्षा सुनिश्चित करता है, उपभोक्ता विश्वास बनाता है, और एक कानूनी आवश्यकता है।'
          },
          trademark: {
            name: 'ट्रेडमार्क मूल बातें',
            description: 'आपके ब्रांड नाम, लोगो और टैगलाइन को दूसरों द्वारा उपयोग किए जाने से बचाता है।',
            benefits: 'एक अद्वितीय ब्रांड पहचान बनाता है और आपके ब्रांड के लिए कानूनी सुरक्षा प्रदान करता है।'
          }
        }
      },
      financialTools: {
        title: 'वित्तीय स्वतंत्रता उपकरण',
        button: 'उपकरण का उपयोग करें',
        tools: {
          sipCalculator: {
            title: 'SIP कैलकुलेटर',
            description: 'दीर्घकालिक लक्ष्यों के लिए अपने म्यूचुअल फंड निवेश की योजना बनाएं।',
          },
          autoSaving: {
            title: 'पिगी बैंक ऑटो-सेविंग',
            description: 'अपनी बचत बनाने के लिए स्वचालित रूप से छोटी राशि बचाएं।',
          },
          insurance: {
            title: 'बीमा जागरूकता',
            description: 'अपने परिवार और व्यवसाय की सुरक्षा के लिए बीमा के बारे में जानें।',
          },
          loanComparison: {
            title: 'ऋण तुलना इंजन',
            description: 'विभिन्न बैंकों और NBFC से ऋण प्रस्तावों की तुलना करें।',
          },
          emiPlanner: {
            title: 'EMI प्लानर',
            description: 'अपनी मासिक ऋण किस्तों की गणना करें और अपने बजट की योजना बनाएं।',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'कृपया एक विस्तृत व्यापार विचार प्रदान करें (कम से कम 20 अक्षर)।',
        planGenerationFailed: 'व्यापार योजना बनाने में विफल। कृपया फिर से प्रयास करें।',
        ideaTooShortForPrompt: {
          title: 'विचार बहुत छोटा है',
          description: 'कृपया पहले एक संक्षिप्त व्यापार विचार दर्ज करें (कम से कम 10 अक्षर)।',
        },
        ideaTooShortForBranding: 'ब्रांडिंग बनाने के लिए कृपया एक संक्षिप्त व्यावसायिक विचार (कम से कम 10 अक्षर) प्रदान करें।',
        brandingGenerationFailed: 'ब्रांडिंग संपत्ति बनाने में विफल। कृपया फिर से प्रयास करें।',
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
    freelance: {
      title: 'केवल-महिलाओं के लिए फ्रीलांसर मार्केटप्लेस',
      description: 'एक सुरक्षित और सहायक समुदाय में अपनी कौशल प्रदान करें, परियोजनाएं खोजें, और दूर से कमाएँ।',
      featuredFreelancers: {
        title: 'विशेष रुप से प्रदर्शित फ्रीलांसर',
        viewProfile: 'प्रोफ़ाइल देखें',
        rating: 'रेटिंग',
        reviews: 'समीक्षाएं'
      },
      availableProjects: {
        title: 'उपलब्ध परियोजनाएं',
        apply: 'आवेदन करें',
        budget: 'बजट'
      },
      createProfile: {
        title: 'एक फ्रीलांसर बनें',
        description: 'अपनी कौशल प्रदान करने के लिए तैयार हैं? अभी अपनी प्रोफ़ाइल बनाएं और ग्राहकों से जुड़ना शुरू करें।',
        button: 'अपनी प्रोफ़ाइल बनाएं'
      },
      profiles: {
        writer: { name: 'प्रिया एस.', skill: 'कंटेंट राइटर' },
        designer: { name: 'अंजलि के.', skill: 'ग्राफिक डिजाइनर' },
        cook: { name: 'सुनीता एम.', skill: 'होम कुक' }
      },
      projects: {
        logoDesign: {
          title: 'एक नए कैफे के लिए लोगो डिजाइन',
          description: 'हमें मुंबई में खुलने वाले हमारे नए कैफे के लिए एक आधुनिक और मैत्रीपूर्ण लोगो चाहिए। एक रचनात्मक डिजाइनर की तलाश है।'
        },
        blogWriting: {
          title: 'स्वास्थ्य विषयों पर ब्लॉग लेख',
          description: 'महिलाओं के स्वास्थ्य और कल्याण पर 5 अच्छी तरह से शोध किए गए ब्लॉग पोस्ट (प्रत्येक 800 शब्द) बनाने के لیے एक लेखक की तलाश है।'
        },
        translation: {
          title: 'एक दस्तावेज़ का अंग्रेजी से हिंदी में अनुवाद करें',
          description: 'हमारे पास एक 10-पृष्ठ का उपयोगकर्ता मैनुअल है जिसका हमारे ऐप के लिए अंग्रेजी से हिंदी में सटीक अनुवाद करने की आवश्यकता है।'
        }
      }
    },
    settings: {
      title: 'एप्लिकेशन सेटिंग्स',
      description: 'अपनी ऐप प्राथमिकताएं और खाता सेटिंग्स प्रबंधित करें।',
      language: {
        label: 'भाषा',
        placeholder: 'भाषा चुनें',
      },
      notifications: {
        title: 'अधिसूचना प्राथमिकताएं',
        description: 'चुनें कि आप कौन से अपडेट प्राप्त करना चाहते हैं।',
        jobAlerts: {
          label: 'नौकरी अलर्ट',
          description: 'अपनी प्रोफ़ाइल से मेल खाने वाले नए नौकरी के अवसरों के बारे में सूचित करें।',
        },
        projectAlerts: {
          label: 'फ्रीलांस प्रोजेक्ट अलर्ट',
          description: 'अपनी कौशल श्रेणी में नए फ्रीलांस प्रोजेक्ट के लिए अलर्ट प्राप्त करें।',
        },
      },
      darkMode: {
        label: 'डार्क मोड',
        description: 'लाइट और डार्क थीम के बीच स्विच करें।',
      },
      privacy: {
        title: 'गोपनीयता और सुरक्षा',
        description: 'अपनी सुरक्षा सेटिंग्स और व्यक्तिगत डेटा प्रबंधित करें।',
        trustedContacts: {
          label: 'विश्वसनीय संपर्क',
          description: 'अपनी पारिवारिक सुरक्षा सिंक के लिए परिवार के सदस्यों को जोड़ें या हटाएं।',
          button: 'प्रबंधित करें',
        },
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
    careerAdvisor: {
      title: 'AI करियर सलाहकार',
      description: 'समझ नहीं आ रहा कहाँ से शुरू करें? हमें अपने कौशल और रुचियां बताएं, और हमारा AI आपके लिए एक व्यक्तिगत करियर योजना बनाएगा।',
      skillsLabel: 'आपके कौशल',
      skillsPlaceholder: 'जैसे, खाना बनाना, सफाई करना, थोड़ा पढ़ सकती हूँ',
      interestsLabel: 'आपकी रुचियां',
      interestsPlaceholder: 'जैसे, कपड़े बनाना, लोगों की मदद करना, गाड़ी चलाना',
      button: 'मेरी करियर योजना प्राप्त करें',
      errors: {
        missingFields: 'कृपया हमें अपने कौशल और रुचियों के बारे में बताएं।',
        generationFailed: 'करियर योजना बनाने में विफल। कृपया बाद में पुनः प्रयास करें।',
      },
      results: {
        jobSuggestions: {
          title: 'अनुशंसित नौकरी भूमिकाएं',
          immediateFit: 'तत्काल उपयुक्त',
        },
        skillPlan: {
          title: 'आपकी कौशल विकास योजना',
          nextStep: 'एक बेहतर करियर की ओर आपका अगला कदम',
        },
        futureCareers: {
          title: 'आपका भविष्य का करियर पथ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI साक्षात्कार सिम्युलेटर',
      description: 'अपने अगले नौकरी साक्षात्कार के लिए अभ्यास करें। शुरू करने के लिए नौकरी का शीर्षक दर्ज करें।',
      jobTitleLabel: 'अभ्यास के लिए नौकरी का शीर्षक',
      jobTitlePlaceholder: 'जैसे, "रिएक्ट डेवलपर" या "स्टोर हेल्पर"',
      button: 'अभ्यास सत्र शुरू करें',
      errors: {
        missingJobTitle: 'सिमुलेशन शुरू करने के لیے कृपया नौकरी का शीर्षक दर्ज करें।',
        generationFailed: 'साक्षात्कार सत्र बनाने में विफल। कृपया फिर से प्रयास करें।',
      },
      results: {
        title: 'आपका साक्षात्कार अभ्यास सत्र',
        description: 'तैयारी के लिए नीचे दिए गए प्रश्नों और मॉडल उत्तरों की समीक्षा करें।',
        questionsTitle: 'साक्षात्कार के प्रश्न',
        modelAnswer: 'मॉडल उत्तर',
        prepTipsTitle: 'तैयारी के टिप्स',
        confidenceTipsTitle: 'आत्मविश्वास के टिप्स',
      },
    },
    scholarships: {
      title: 'छात्रवृत्ति और अनुदान खोजक',
      description: 'विभिन्न स्रोतों से अपनी शिक्षा और कौशल विकास के लिए वित्तीय सहायता प्राप्त करें।',
      findButton: 'अवसर खोजें',
      categories: {
        college: {
          title: 'कॉलेज छात्रवृत्ति',
          description: 'स्नातक और स्नातकोत्तर डिग्री के लिए धन।',
        },
        skill: {
          title: 'कौशल छात्रवृत्ति',
          description: 'व्यावसायिक प्रशिक्षण और प्रमाणन पाठ्यक्रमों के लिए अनुदान।',
        },
        government: {
          title: 'सरकारी धन',
          description: 'सरकारी कार्यक्रमों से योजनाओं और वित्तीय सहायता का अन्वेषण करें।',
        },
        ngo: {
          title: 'गैर-सरकारी संगठन और निजी अनुदान',
          description: 'गैर-लाभकारी और निजी संगठनों से वित्तीय सहायता।',
        },
      },
    },
  },
  as: {
    common: { generating: 'সৃষ্টি কৰা হৈছে...', language: 'ভাষা', learnMore: 'অধিক জানক', error: 'ত্রুটি' },
    header: { settings: 'ছেটিংছ' },
    footer: { copyright: 'সশক্তিকৰণৰ বাবে নিৰ্মিত। © {{year}} হাৰ কানেক্ট। সৰ্বস্বত্ব সংৰক্ষিত।' },
    tabs: { overview: 'অৱলোকন', employment: 'নিয়োগ', business: 'ব্যৱসায়', freelance: 'ফ্ৰীলান্স', settings: 'ছেটিংছ' },
    dashboard: {
      welcomeTitle: 'হাৰ কানেক্টলৈ স্বাগতম',
      welcomeSubtitle: 'এখন সম্পূৰ্ণ পৰিৱেশ তন্ত্ৰ যি ভাৰতীয় মহিলাসকলক সুৰক্ষিত চাকৰি বিচাৰি উলিওৱা, ব্যৱসায় আৰম্ভ কৰা, আৰু নিৰন্তৰ নিৰ্দেশনা আৰু সুৰক্ষা লাভ কৰাত সহায় কৰে।',
    },
    overview: {
      careerPath: {
        title: 'AI কেৰিয়াৰ পথ',
        description: 'আমাৰ AI-ৰ পৰা এটা ব্যক্তিগত কেৰিয়াৰ পৰিকল্পনা লাভ কৰক, যিয়ে কেৱল আপোনাৰ বাবে চাকৰি আৰু দক্ষতাৰ পৰামৰ্শ দিয়ে।',
      },
      jobOpportunities: { title: 'চাকৰিৰ সুযোগ', description: 'AI-চালিত মিলৰ দ্বাৰা শিক্ষিত আৰু অশিক্ষিত মহিলাৰ বাবে প্ৰমাণিত চাকৰি লাভ কৰক।' },
      businessAndEntrepreneurship: { title: 'ব্যৱসায় আৰু উদ্যমিতা', description: 'আপোনাৰ ব্যৱসায়িক ধাৰণাবোৰৰ ওপৰত AI মতামত লাভ কৰক আৰু পুঁজি আৰু সম্পদৰ ওপৰত নিৰ্দেশনা লাভ কৰক।' },
      fraudProtection: { title: 'AI প্ৰবঞ্চনা সুৰক্ষা', description: 'কেলেংকাৰী বাৰ্তা, ভুৱা নিয়োগকৰ্তা, আৰু বিপদসংকুল ৱেবছাইট ধৰা পেলোৱা এটা AI স্তৰৰ সৈতে সুৰক্ষিত থাকক।' },
      fundingAssistance: { title: 'পুঁজিৰ সহায়', description: 'AI-চালিত নিৰ্দেশনাৰ সৈতে চৰকাৰী আঁচনি, বেংক ঋণ, আৰু ফিনটেক বিকল্পসমূহ অন্বেষণ কৰক।' },
      aiAssistant: { title: 'AI সহায়ক', description: 'আপোনাৰ ২৪/৭ ব্যক্তিগত সহায়ক ২৪টা ভাৰতীয় ভাষাত আপোনাৰ সকলো প্ৰশ্নৰ বাবে উপলব্ধ।' },
      safetyMonitoring: { title: 'সুৰক্ষা নিৰীক্ষণ', description: 'কামৰ বাবে ভ্ৰমণ কৰোঁতে আপোনাৰ সুৰক্ষা নিশ্চিত কৰিবলৈ সুৰক্ষিত অৱস্থান ট্ৰেকিং প্ৰণালী।' },
      appSettings: { title: 'এপ ছেটিংছ', description: 'আপোনাৰ ভাষা, অধিসূচনা, আৰু অন্য এপ্লিকেচন পছন্দসমূহ अनुकूलित কৰক।' },
      freelance: { title: 'ফ্ৰীলান্স বজাৰ', description: 'এটা সুৰक्षित, কেৱল মহিলাৰ বাবে মঞ্চত আপোনাৰ সেৱা আগবঢ়াওক, প্ৰকল্প বিচাৰক আৰু দূৰৰ পৰা উপাৰ্জন কৰক।' }
    },
    employment: {
      professionalJobsTitle: 'পৰামৰ্শ দিয়া পেছাদাৰী ভূমিকা',
      localJobsTitle: 'ওচৰৰ ঘৰ-ভিত্তিক সুযোগ',
      applyNowButton: 'এতিয়াই আবেদন কৰক',
      safetyRating: 'সুৰক্ষা ৰেটিং',
      outOf5Stars: '৫ তাৰকাৰ ভিতৰত',
      via: 'যোৱেদি',
      jobType: {
        professional: 'পেছাদাৰী',
        local: 'স্থানীয় / ঘৰ-ভিত্তিক',
      },
      jobDescriptionForm: {
        title: 'AI চাকৰিৰ বিৱৰণ জেনেৰেটৰ',
        description: 'উদ্যমীসকলৰ বাবে: এটা পেছাদাৰী চাকৰিৰ বিৱৰণ সৃষ্টি কৰিবলৈ চাকৰিৰ শিৰোনাম আৰু কীৱৰ্ড দিয়ক।',
        jobTitleLabel: 'পদৰ নাম',
        jobTitlePlaceholder: 'যেনে, মাষ্টাৰ দৰ্জী',
        keywordsLabel: 'কীৱৰ্ড',
        keywordsPlaceholder: 'যেনে, কটা, চিলাই, আৰ্হি বনোৱা, দল পৰ্যবেক্ষণ',
        error: { missingFields: 'অনুগ্ৰহ কৰি চাকৰিৰ শিৰোনাম আৰু কীৱৰ্ড দুয়োটা দিয়ক।', generationFailed: 'চাকৰিৰ বিৱৰণ সৃষ্টি কৰাত ব্যৰ্থ। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।' },
      },
      generateDescriptionButton: 'বিৱৰণ সৃষ্টি কৰক',
      generatedJobDescription: { title: 'সৃষ্ট চাকৰিৰ বিৱৰণ' },
      familySafety: {
        title: 'পৰিয়াল সুৰক্ষা চিঙ্ক',
        description: 'বিশ্বস্ত সম্পৰ্কৰ সৈতে আপোনাৰ লাইভ অৱস্থান আৰু কামৰ সময়সূচী শ্বেয়াৰ কৰি পৰিয়ালৰ বিশ্বাস গঢ়ি তোলক।',
        liveLocation: 'লাইভ অৱস্থান শ্বেয়াৰ কৰক',
        shareSchedule: {
          label: 'মোৰ কামৰ সময়সূচী শ্বেয়াৰ কৰক',
          description: 'মনৰ শান্তিৰ বাবে বৈকল্পিকভাৱে আপোনাৰ কামৰ ঘণ্টা শ্বেয়াৰ কৰক।'
        }
      },
      monitoring: {
        title: 'সুৰক্ষা নিৰীক্ষণ',
        description: 'চাকৰিৰ বাবে ভ্ৰমণ কৰোঁতে আপোনাৰ সুৰক্ষা নিশ্চিত কৰিবলৈ লাইভ নিৰীক্ষণ সক্ষম কৰক।',
        enableMonitoring: 'নিৰীক্ষণ সক্ষম কৰক',
        monitoringActive: 'নিৰীক্ষণ সক্ৰিয়',
        sendAlertButton: 'জৰুৰীকালীন সতৰ্কতা পঠিয়াওক',
        status: { title: 'স্থিতি: সুৰक्षित' }
      }
    }
  }
};
