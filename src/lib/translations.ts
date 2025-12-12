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
        description: 'আমাৰ AI-ৰ পৰা এটা ব্যক্তিগত কেৰিয়াৰ পৰিকল্পনা লাভ কৰক, যিয়ে কেৱল আপোনাৰ বাবে চাকৰি আৰু দক্ষতাৰ পৰামৰ্श দিয়ে।',
      },
      jobOpportunities: { title: 'চাকৰিৰ সুযোগ', description: 'AI-চালিত মিলৰ দ্বাৰا শিক্ষিত আৰু অশিক্ষিত মহিলাৰ বাবে প্ৰমাণিত চাকৰি লাভ কৰক।' },
      businessAndEntrepreneurship: { title: 'ব্যৱসায় আৰু উদ্যমিতা', description: 'আপোনাৰ ব্যৱসায়িক ধাৰণাবোৰৰ ওপৰত AI মতামত লাভ কৰক আৰু পুঁজি আৰু সম্পদৰ ওপৰত নিৰ্দেশনা লাভ কৰক।' },
      unmatchedSafety: { title: 'অতুলনীয় সুৰক্ষা', description: 'সুৰক্ষা-প্ৰমাণিত চাকৰি, লাইভ অৱস্থান ট্ৰেকিং, আৰু ৰিয়েল-টাইম সতৰ্কতাৰ সৈতে আত্মবিশ্বাসেৰে কাম কৰক।' },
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
        description: 'বিশ্বস্ত સંપৰ্কৰ সৈতে আপোনাৰ লাইভ অৱস্থান আৰু কামৰ সময়সূচী শ্বেয়াৰ কৰি পৰিয়ালৰ বিশ্বাস গঢ়ি তোলক।',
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
        status: { title: 'স্থিতি: সুৰক্ষিত আৰু নিৰীক্ষণত', description: 'আপোনাৰ অৱস্থান ({{lat}}, {{long}}) ট্ৰেক কৰা হৈছে। অসুৰक्षित স্থানলৈ যোৱাৰ ক্ষেত্ৰত, আপোনাৰ জৰুৰীকালীন સંપৰ্কসমূহক সতৰ্ক কৰা হ\'ব।' },
        enabled: { title: 'নিৰীক্ষণ সক্ষম', description: 'আপোনাৰ অৱস্থান এতিয়া সুৰक्षितভাৱে নিৰীক্ষণ কৰা হৈছে।' },
        disabled: { title: 'নিৰীক্ষণ অক্ষম', description: 'অৱস্থান ট্ৰেকিং বন্ধ কৰা হৈছে।' },
        error: { title: 'অৱস্থান ত্ৰুটি', unknown: 'আপোনাৰ অৱস্থান পাওঁতে এটা অজ্ঞাত ত্ৰুটি হৈছে।', permissionDenied: 'এই সুবিধা ব্যৱহাৰ কৰিবলৈ অনুগ্ৰহ কৰি আপোনাৰ ব্ৰাউজাৰ ছেটিংছত অৱস্থান অনুমতি দিয়ক।', unavailable: 'আপোনাৰ অৱস্থান তথ্য বৰ্তমান উপলব্ধ নহয়।' },
      },
    },
    business: {
      generator: { title: 'AI ব্যৱসায় পৰিকল্পনা জেনেৰেটৰ', description: 'এটা সৰল ধাৰণা দিয়ক, ইয়াক AI ৰ সৈতে এটা বিতং প্ৰমপ্টলৈ পৰিশোধন কৰক, আৰু তাৰ পিছত এটা সম্পূৰ্ণ ব্যৱসায় পৰিকল্পনা সৃষ্টি কৰক।' },
      recorder: { recordIdea: 'ধাৰণা ৰেকৰ্ড কৰক', stop: 'বন্ধ কৰক', transcribing: 'প্ৰতিলিপি কৰা হৈছে...' },
      generatePromptButton: 'প্ৰমপ্ট সৃষ্টি কৰক',
      ideaLabel: 'আপোনাৰ ব্যৱসায়িক ধাৰণা',
      ideaPlaceholder: "যেনে, 'গ্ৰাম্য মহিলাৰ দ্বাৰا হস্তনিৰ্মিত শিল্প বিক্ৰী কৰাৰ বাবে এটা এপ' বা ভইচ ৰেকৰ্ডাৰ ব্যৱহাৰ কৰক।",
      ideaHelpText: 'এটা সৰল ধাৰণাৰে আৰম্ভ কৰক, তাৰ পিছত ভাল বিশ্লেষণৰ বাবে AI ক ইয়াক বিস্তাৰ কৰিবলৈ "প্ৰমপ্ট সৃষ্টি কৰক" ক্লিক কৰক।',
      generatePlanButton: 'ব্যৱসায় পৰিকল্পনা সৃষ্টি কৰক',
      generatedPlan: { title: 'AI-সৃষ্ট ব্যৱসায় পৰিকল্পনা', playAlt: 'ব্যৱসায় পৰিকল্পনা বজাওক' },
      branding: {
        title: 'AI ব্ৰেণ্ডিং কিট জেনেৰেটৰ',
        description: 'এটা অনন্য নাম, টেগলাইন, লোগো, আৰু ৰঙৰ থীম পাবলৈ আপোনাৰ ব্যৱসায়িক ধাৰণা বৰ্ণনা কৰক।',
        placeholder: 'যেনে, "মোৰ স্থানীয় অঞ্চলত জৈৱিক কেক বিক্ৰী কৰা এটা ঘৰ-ভিত্তিক বেকাৰী।"',
        button: 'ব্ৰেণ্ডিং কিট সৃষ্টি কৰক',
        results: {
          title: 'আপোনাৰ AI-সৃষ্ট ব্ৰেণ্ডিং কিট',
          description: 'ইয়াত আপোনাৰ নতুন ব্যৱসায়িক ধাৰণাৰ বাবে সৃষ্টিশীল সম্পদসমূহ আছে।',
          colorTheme: 'ব্ৰেণ্ড ৰঙৰ থীম',
        },
      },
      funding: {
        title: 'পুঁজিৰ সহায়',
        interestRate: 'সুদৰ হাৰ',
        eligibility: 'যোগ্যতা',
        schemes: {
          mudraYojana: { name: 'মুদ্ৰা যোজনা', description: 'অ-কৰ্পোৰেট, অ-কৃষি ক্ষুদ্র/ক্ষুদ্ৰ উদ্যোগৰ বাবে ₹১০ লাখলৈকে collateral-মুক্ত ঋণ।', interest: 'বেংক অনুসৰি ভিন্ন', eligibility: 'সকলো অ-কৃষি ব্যৱসায়' },
          standUpIndia: { name: 'ষ্টেণ্ড-আপ ইণ্ডিয়া', description: 'প্ৰতি বেংক শাখাত কমেও এজন SC/ST আৰু এগৰাকী মহিলা ঋণগ্ৰহীতাক ₹১০ লাখৰ পৰা ₹১ কোটিৰ ভিতৰত বেংক ঋণ।', interest: 'আধাৰ হাৰ + ৩% + ম্যাদ প্ৰিমিয়াম', eligibility: 'SC/ST বা মহিলা উদ্যমী' },
          pmegp: { name: 'PMEGP', description: 'অ-কৃষি খণ্ডত নতুন ক্ষুদ্র উদ্যোগ স্থাপনৰ বাবে এটা ক্ৰেডিট-লিংকড ৰাজসাহায্য কাৰ্যসূচী।', interest: 'ভিন্ন', eligibility: '১৮ বছৰৰ ওপৰৰ, ৮ম শ্ৰেণী উত্তীৰ্ণ' },
        },
      },
      banks: {
        title: 'বেংকসমূহ অন্বেষণ কৰক',
        visitWebsite: 'ৱেবছাইট চাওক',
        list: {
          sbi: { description: 'ভাৰতৰ সৰ্ববৃহৎ ৰাজহুৱা খণ্ডৰ বেংক।' },
          pnb: { description: 'ভাৰতৰ অন্যতম পুৰণি বেংক।' },
          bob: { description: 'এটা মুখ্য ভাৰতীয় বহুজাতিক, ৰাজহুৱা খণ্ডৰ বেংকিং কোম্পানী।' },
          hdfc: { description: 'সম্পত্তিৰ হিচাপত ভাৰতৰ ସର୍ବବୃହৎ ব্যক্তিগত খণ্ডৰ বেংক।' },
          icici: { description: 'এটা বহুজাতিক বেংকিং আৰু বিত্তীয় সেৱা কোম্পানী।' },
        },
      },
      registration: {
        title: 'পঞ্জীয়ন আৰু অনুপালন',
        benefits: 'লাভ',
        items: {
          gst: {
            name: 'GST পঞ্জীয়ন',
            description: 'নিৰ্দিষ্ট সীমাৰ ওপৰত বাৰ্ষিক লেনদেন থকা ব্যৱসায়ৰ বাবে প্ৰয়োজন, আপোনাক কৰ সংগ্ৰহ কৰিবলৈ অনুমতি দিয়ে।',
            benefits: 'ইনপুট টেক্স ক্ৰেডিট, আইনী স্বীকৃতি, আৰু সহজ আন্তঃৰাজ্যিক বাণিজ্য।'
          },
          msme: {
            name: 'MSME পঞ্জীয়ন (উদ্যম)',
            description: 'চৰকাৰৰ লগত আপোনাৰ ব্যৱসায়টো মাইক্ৰ’, স্মল, বা মিডিয়াম এণ্টাৰপ্ৰাইজ হিচাপে পঞ্জীয়ন কৰে।',
            benefits: 'চৰকাৰী আঁচনি, কম সুদৰ হাৰত ঋণ, আৰু অন্য সুবিধা লাভ কৰা।'
          },
          fssai: {
            name: 'FSSAI লাইচেন্স',
            description: 'খাদ্য সামগ্ৰীৰ উৎপাদন, প্ৰক্ৰিয়াকৰণ, বা বিক্ৰীৰ লগত জড়িত যিকোনো ব্যৱসায়ৰ বাবে বাধ্যতামূলক।',
            benefits: 'খাদ্য সুৰক্ষা নিশ্চিত কৰে, গ্ৰাহকৰ বিশ্বাস গঢ়ি তোলে, আৰু ই এক আইনী প্ৰয়োজনীয়তা।'
          },
          trademark: {
            name: 'ট্ৰেডমাৰ্ক মূল কথাবোৰ',
            description: 'আপোনাৰ ব্ৰেণ্ডৰ নাম, ল’গ’, আৰু টেগলাইন আন কোনোবাই ব্যৱহাৰ কৰাৰ পৰা সুৰক্ষা দিয়ে।',
            benefits: 'এটা অনন্য ব্ৰেণ্ড পৰিচয় সৃষ্টি কৰে আৰু আপোনাৰ ব্ৰেণ্ডৰ বাবে আইনী সুৰক্ষা প্ৰদান কৰে।'
          }
        }
      },
      financialTools: {
        title: 'বিত্তীয় স্বাধীনতাৰ সঁজুলি',
        button: 'সঁজুলি ব্যৱহাৰ কৰক',
        tools: {
          sipCalculator: {
            title: 'SIP কেলকুলেটৰ',
            description: 'দীৰ্ঘম্যাদী লক্ষ্যৰ বাবে আপোনাৰ মিউচুৱেল ফাণ্ড বিনিয়োগৰ পৰিকল্পনা কৰক।',
          },
          autoSaving: {
            title: 'পিগি বেংক অটো-ছেভিং',
            description: 'আপোনাৰ সঞ্চয় গঢ়ি তুলিবলৈ স্বয়ংক্ৰিয়ভাৱে সৰু পৰিমাণৰ ধন সাঁচক।',
          },
          insurance: {
            title: 'বীমা সজাগতা',
            description: 'আপোনাৰ পৰিয়াল আৰু ব্যৱসায় সুৰক্ষিত কৰিবলৈ বীমাৰ বিষয়ে শিকক।',
          },
          loanComparison: {
            title: 'ঋণ তুলনা ইঞ্জিন',
            description: 'বিভিন্ন বেংক আৰু NBFC ৰ পৰা ঋণৰ প্ৰস্তাৱ তুলনা কৰক।',
          },
          emiPlanner: {
            title: 'EMI প্লেনাৰ',
            description: 'আপোনাৰ মাহেকীয়া ঋণৰ কিস্তি গণনা কৰক আৰু আপোনাৰ বাজেট পৰিকল্পনা কৰক।',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'অনুগ্ৰহ কৰি এটা বিতং ব্যৱসায়িক ধাৰণা দিয়ক (কমেও ২০টা আখৰ)।',
        planGenerationFailed: 'ব্যৱসায় পৰিকল্পনা সৃষ্টি কৰাত ব্যৰ্থ। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।',
        ideaTooShortForPrompt: { title: 'ধাৰণা অতি চুটি', description: 'অনুগ্ৰহ কৰি প্ৰথমে এটা সংক্ষিপ্ত ব্যৱসায়িক ধাৰণা দিয়ক (কমেও ১০টা আখৰ)।' },
        ideaTooShortForBranding: 'ব্ৰেণ্ডিং সৃষ্টি কৰিবলৈ অনুগ্ৰহ কৰি এটা সংক্ষিপ্ত ব্যৱসায়িক ধাৰণা (কমেও ১০টা আখৰ) দিয়ক।',
        brandingGenerationFailed: 'ব্ৰেণ্ডিং সম্পদ সৃষ্টি কৰাত ব্যৰ্থ। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।',
        promptGenerationFailed: { title: 'প্ৰমপ্ট সৃষ্টিত ব্যৰ্থ', description: 'এটা ভাল প্ৰমপ্ট সৃষ্টি কৰিব পৰা নগ\'ল। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।' },
        transcriptionFailed: { title: 'প্ৰতিলিপি ব্যৰ্থ', description: 'অডিঅ\' প্ৰতিলিপি কৰিব পৰা নগ\'ল। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।' },
        microphoneError: { title: 'মাইক্ৰ\'ফোন ত্ৰুটি', description: 'মাইক্ৰ\'ফোন ব্যৱহাৰ কৰিব পৰা নগ\'ল। অনুগ্ৰহ কৰি অনুমতি পৰীক্ষা কৰক।' },
        playbackFailed: { title: 'প্লেবেক ব্যৰ্থ', description: 'ব্যৱসায় পৰিকল্পনাৰ বাবে অডিঅ\' সৃষ্টি কৰিব পৰা নগ\'ল। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।' },
      },
    },
    freelance: {
      title: 'কেৱল মহিলাৰ বাবে ফ্ৰীলান্সাৰ বজাৰ',
      description: 'এটা সুৰक्षित আৰু সহায়ক সম্প্ৰদায়ত আপোনাৰ দক্ষতা আগবঢ়াওক, প্ৰকল্প বিচাৰক, আৰু দূৰৰ পৰা উপাৰ্জন কৰক।',
      featuredFreelancers: {
        title: 'বৈশিষ্ট্যযুক্ত ফ্ৰীলান্সাৰসকল',
        viewProfile: 'প্ৰফাইল চাওক',
        rating: 'ৰেটিং',
        reviews: 'সমালোচনাবোৰ'
      },
      availableProjects: {
        title: 'উপলব্ধ প্ৰকল্পসমূহ',
        apply: 'আবেদন কৰক',
        budget: 'বাজেট'
      },
      createProfile: {
        title: 'এজন ফ্ৰীলান্সাৰ হওক',
        description: 'আপোনাৰ দক্ষতা আগবঢ়াবলৈ সাজুনে? এতিয়াই আপোনাৰ প্ৰফাইল বনাওক আৰু গ্ৰাহকৰ সৈতে সংযোগ স্থাপন কৰা আৰম্ভ কৰক।',
        button: 'আপোনাৰ প্ৰফাইল বনাওক'
      },
      profiles: {
        writer: { name: 'প্ৰিয়া এছ.', skill: 'বিষয়বস্তু লেখক' },
        designer: { name: 'অঞ্জলি কে.', skill: 'গ্ৰাফিক ডিজাইনাৰ' },
        cook: { name: 'সুনীতা এম.', skill: 'ঘৰুৱা ৰান্ধনী' }
      },
      projects: {
        logoDesign: {
          title: 'নতুন কেফেৰ বাবে লোগো ডিজাইন',
          description: 'মুম্বাইত খুলিবলৈ লোৱা আমাৰ নতুন কেফেৰ বাবে এটা আধুনিক আৰু বন্ধুত্বপূৰ্ণ লোগোৰ প্ৰয়োজন। এজন সৃষ্টিশীল ডিজাইনাৰৰ সন্ধানত।'
        },
        blogWriting: {
          title: 'স্বাস্থ্য বিষয়ত ব্লগ লেখাসমূহ',
          description: 'মহিলাৰ স্বাস্থ্য আৰু সুস্থতাৰ ওপৰত ৫টা ভালদৰে গৱেষণা কৰা ব্লগ পোষ্ট (প্ৰতিটো ৮০০ শব্দ) লিখিবলৈ এজন লেখকৰ সন্ধানত।'
        },
        translation: {
          title: 'এটা দস্তাবেজ ইংৰাজীৰ পৰা হিন্দীলৈ অনুবাদ কৰক',
          description: 'আমাৰ এপৰ বাবে ইংৰাজীৰ পৰা হিন্দীলৈ সঠিকভাৱে অনুবাদ কৰিবলৈ এখন ১০ পৃষ্ঠাৰ ব্যৱহাৰকাৰী ಕೈಪಿಡಿ আছে।'
        }
      }
    },
    settings: {
      title: 'এপ্লিকেচন ছেটিংছ',
      description: 'আপোনাৰ ভাষা, অধিসূচনা, আৰু থীম পছন্দসমূহ পৰিচালনা কৰক।',
      language: { label: 'ভাষা', placeholder: 'ভাষা বাছক' },
      notifications: { label: 'পুশ্ব অধিসূচনা', description: 'নতুন চাকৰি আৰু সুবিধাসমূহৰ বিষয়ে আপডেট লাভ কৰক।' },
      darkMode: { label: 'ডাৰ্ক মোড', description: 'লাইট আৰু ডাৰ্ক থীমৰ মাজত সলনি কৰক।' },
    },
    assistant: {
      title: '২৪/৭ AI সহায়ক',
      description: 'আপোনাৰ ব্যক্তিগত সহায়ক। আপোনাৰ মাতৃভাষাত মোক যিকোনো প্ৰש্ন সোধক।',
      open: 'AI সহায়ক খোলক',
      selectLanguagePlaceholder: 'এটা ভাষা বাছক',
      inputPlaceholder: 'আপোনাৰ বাৰ্তা টাইপ কৰক...',
      error: 'ক্ষমা কৰিব, মই আপোনাৰ অনুৰোধ প্ৰক্ৰিয়া কৰিব নোৱাৰিলোঁ। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।',
    },
    careerAdvisor: {
      title: 'AI কেৰিয়াৰ উপদেষ্টা',
      description: 'ক\'ৰ পৰা আৰম্ভ কৰিব নাজানে? আপোনাৰ দক্ষতা আৰু আগ্ৰহবোৰ আমাক কওক, আৰু আমাৰ AI-এ আপোনাৰ বাবে এটা ব্যক্তিগত কেৰিয়াৰ পৰিকল্পনা তৈয়াৰ কৰিব।',
      skillsLabel: 'আপোনাৰ দক্ষতা',
      skillsPlaceholder: 'যেনে, ৰন্ধা-বঢ়া, চাফ-চিকুণ, অলপ পঢ়িব পাৰো',
      interestsLabel: 'আপোনাৰ আগ্ৰহ',
      interestsPlaceholder: 'যেনে, কাপোৰ চিলাই, মানুহক সহায় কৰি, গাড়ী চলাই',
      button: 'মোৰ কেৰিয়াৰ পৰিকল্পনা লওক',
      errors: {
        missingFields: 'অনুগ্ৰহ কৰি আপোনাৰ দক্ষতা আৰু আগ্ৰহবোৰ আমাক জনাওক।',
        generationFailed: 'কেৰিয়াৰ পৰিকল্পনা সৃষ্টি কৰিব পৰা নগল। অনুগ্ৰহ কৰি পিছত আকৌ চেষ্টা কৰক।',
      },
      results: {
        jobSuggestions: {
          title: 'পৰামৰ্ಶ দিয়া চাকৰিৰ ভূমিকা',
          immediateFit: 'তৎক্ষণাত উপযুক্ত',
        },
        skillPlan: {
          title: 'আপোনাৰ দক্ষতা বিকাশ পৰিকল্পনা',
          nextStep: 'এটা উন্নত কেৰিয়াৰৰ দিশে আপোনাৰ পৰৱৰ্তী পদক্ষেপ',
        },
        futureCareers: {
          title: 'আপোনাৰ ভৱিষ্যতৰ কেৰিয়াৰ পথ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI সাক্ষাৎকাৰ চিমুলেটৰ',
      description: 'আপোনাৰ পৰৱৰ্তী চাকৰিৰ সাক্ষাৎকাৰৰ বাবে অনুশীলন কৰক। আৰম্ভ কৰিবলৈ এটা চাকৰিৰ শিৰোনাম দিয়ক।',
      jobTitleLabel: 'অনুশীলনৰ বাবে চাকৰিৰ শিৰোনাম',
      jobTitlePlaceholder: 'যেনে, "ৰিয়েক্ট ডেভেলপাৰ" বা "ষ্টোৰ হেল্পাৰ"',
      button: 'অনুশীলন অধিবেশন আৰম্ভ কৰক',
      errors: {
        missingJobTitle: 'চিমুলেশন আৰম্ভ কৰিবলৈ অনুগ্ৰহ কৰি এটা চাকৰিৰ শিৰোনাম দিয়ক।',
        generationFailed: 'সাক্ষাৎকাৰ অধিবেশন সৃষ্টি কৰাত ব্যৰ্থ। অনুগ্ৰহ কৰি আকৌ চেষ্টা কৰক।',
      },
      results: {
        title: 'আপোনাৰ সাক্ষাৎকাৰ অনুশীলন অধিবেশন',
        description: 'প্ৰস্তুতিৰ বাবে তলত দিয়া প্ৰশ্ন আৰু মডেল উত্তৰবোৰ চাওক।',
        questionsTitle: 'সাক্ষাৎকাৰৰ প্ৰশ্ন',
        modelAnswer: 'মডেল উত্তৰ',
        prepTipsTitle: 'প্ৰস্তুতিৰ টিপচ',
        confidenceTipsTitle: 'आत्मবিশ্বাসৰ টিপচ',
      },
    },
  },
  bn: {
    common: { generating: 'তৈরি করা হচ্ছে...', language: 'ভাষা', learnMore: 'আরও জানুন', error: 'ত্রুটি' },
    header: { settings: 'সেটিংস' },
    footer: { copyright: 'ক্ষমতায়নের জন্য নির্মিত। © {{year}} হার কানেক্ট। সর্বস্বত্ব সংরক্ষিত।' },
    tabs: { overview: 'সংক্ষিপ্ত বিবরণ', employment: 'কর্মসংস্থান', business: 'ব্যবসা', freelance: 'ফ্রিল্যান্স', settings: 'সেটিংস' },
    dashboard: {
      welcomeTitle: 'হার কানেক্ট-এ স্বাগতম',
      welcomeSubtitle: 'একটি সম্পূর্ণ ইকোসিস্টেম যা ভারতীয় মহিলাদের নিরাপদ চাকরি খুঁজে পেতে, ব্যবসা শুরু করতে এবং ক্রমাগত নির্দেশনা ও সুরক্ষা পেতে ক্ষমতায়ন করে।',
    },
    overview: {
      careerPath: {
        title: 'AI কেরিয়ার পথ',
        description: 'আমাদের AI থেকে একটি ব্যক্তিগত কেরিয়ার প্ল্যান পান, যা শুধু আপনার জন্য চাকরি এবং দক্ষতার পরামর্শ দেয়।',
      },
      jobOpportunities: { title: 'চাকরির সুযোগ', description: 'AI-চালিত ম্যাচিং দ্বারা শিক্ষিত ও অশিক্ষিত মহিলাদের জন্য যাচাইকৃত চাকরিতে অ্যাক্সেস পান।' },
      businessAndEntrepreneurship: { title: 'ব্যবসা ও উদ্যোক্তা', description: 'আপনার ব্যবসার ধারণাগুলিতে AI প্রতিক্রিয়া এবং তহবিল ও সংস্থানগুলির উপর নির্দেশনা পান।' },
      unmatchedSafety: { title: 'অপ্রতিদ্বন্দ্বী সুরক্ষা', description: 'সুরক্ষা-যাচাইকৃত চাকরি, লাইভ লোকেশন ট্র্যাকিং এবং রিয়েল-টাইম সতর্কতার সাথে আত্মবিশ্বাসের সাথে কাজ করুন।' },
      fundingAssistance: { title: 'তহবিল সহায়তা', description: 'AI-চালিত নির্দেশনার সাথে সরকারি স্কিম, ব্যাংক ঋণ এবং ফিনটেক বিকল্পগুলি অন্বেষণ করুন।' },
      aiAssistant: { title: 'AI সহকারী', description: 'আপনার ২৪/৭ ব্যক্তিগত গাইড যা আপনার সমস্ত প্রশ্নের জন্য ২৪টি ভারতীয় ভাষায় উপলব্ধ।' },
      safetyMonitoring: { title: 'সুরক্ষা পর্যবেক্ষণ', description: 'কাজের জন্য ভ্রমণের সময় আপনার সুরক্ষা নিশ্চিত করার জন্য সুরক্ষিত অবস্থান ট্র্যাকিং সিস্টেম।' },
      appSettings: { title: 'অ্যাপ সেটিংস', description: 'আপনার ভাষা, বিজ্ঞপ্তি এবং অন্যান্য অ্যাপ্লিকেশন পছন্দগুলি কাস্টমাইজ করুন।' },
      freelance: { title: 'ফ্রিল্যান্স মার্কেটপ্লেস', description: 'একটি নিরাপদ, শুধুমাত্র মহিলাদের জন্য প্ল্যাটফর্মে আপনার পরিষেবাগুলি অফার করুন, প্রকল্পগুলি খুঁজুন এবং দূর থেকে অর্থ উপার্জন করুন৷' }
    },
    employment: {
      professionalJobsTitle: 'সুপারিশকৃত পেশাদার ভূমিকা',
      localJobsTitle: 'কাছাকাছি হোম-ভিত্তিক সুযোগ',
      applyNowButton: 'এখনই আবেদন করুন',
      safetyRating: 'সুরক্ষা রেটিং',
      outOf5Stars: '৫ তারার মধ্যে',
      via: 'মাধ্যমে',
      jobType: {
        professional: 'পেশাদার',
        local: 'স্থানীয় / হোম-ভিত্তিক',
      },
      jobDescriptionForm: {
        title: 'AI চাকরির বিবরণ জেনারেটর',
        description: 'উদ্যোক্তাদের জন্য: একটি পেশাদার চাকরির বিবরণ তৈরি করতে একটি চাকরির শিরোনাম এবং কীওয়ার্ড লিখুন।',
        jobTitleLabel: 'পদের নাম',
        jobTitlePlaceholder: 'যেমন, মাস্টার দর্জি',
        keywordsLabel: 'কীওয়ার্ড',
        keywordsPlaceholder: 'যেমন, কাটা, সেলাই, প্যাটার্ন তৈরি, দল তত্ত্বাবধান',
        error: { missingFields: 'অনুগ্রহ করে চাকরির শিরোনাম এবং কীওয়ার্ড উভয়ই দিন।', generationFailed: 'চাকরির বিবরণ তৈরি করতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।' },
      },
      generateDescriptionButton: 'বিবরণ তৈরি করুন',
      generatedJobDescription: { title: 'জেনারেটেড চাকরির বিবরণ' },
      familySafety: {
        title: 'পারিবারিক সুরক্ষা সিঙ্ক',
        description: 'বিশ্বস্ত পরিচিতিদের সাথে আপনার লাইভ অবস্থান এবং কাজের সময়সূচী ভাগ করে পারিবারিক বিশ্বাস তৈরি করুন।',
        liveLocation: 'লাইভ অবস্থান ভাগ করুন',
        shareSchedule: {
          label: 'আমার কাজের সময়সূচী ভাগ করুন',
          description: 'মনের শান্তির জন্য ঐচ্ছিকভাবে আপনার কাজের সময় ভাগ করুন।'
        }
      },
      monitoring: {
        title: 'সুরক্ষা পর্যবেক্ষণ',
        description: 'চাকরির জন্য ভ্রমণের সময় আপনার নিরাপত্তা নিশ্চিত করতে লাইভ মনিটরিং সক্ষম করুন।',
        enableMonitoring: 'মনিটরিং সক্ষম করুন',
        monitoringActive: 'মনিটরিং সক্রিয়',
        sendAlertButton: 'জরুরী সতর্কতা পাঠান',
        status: { title: 'অবস্থা: নিরাপদ ও পর্যবেক্ষণে', description: 'আপনার অবস্থান ({{lat}}, {{long}}) ট্র্যাক করা হচ্ছে। অনিরাপদ এলাকায় বিচ্যুতির ক্ষেত্রে, আপনার জরুরী পরিচিতিদের সতর্ক করা হবে।' },
        enabled: { title: 'মনিটরিং সক্ষম', description: 'আপনার অবস্থান এখন সুরক্ষিতভাবে পর্যবেক্ষণ করা হচ্ছে।' },
        disabled: { title: 'মনিটরিং অক্ষম', description: 'অবস্থান ট্র্যাকিং বন্ধ করা হয়েছে।' },
        error: { title: 'অবস্থান ত্রুটি', unknown: 'আপনার অবস্থান পাওয়ার সময় একটি অজানা ত্রুটি ঘটেছে।', permissionDenied: 'এই বৈশিষ্ট্যটি ব্যবহার করতে অনুগ্রহ করে আপনার ব্রাউজার সেটিংসে অবস্থান অ্যাক্সেসের অনুমতি দিন।', unavailable: 'আপনার অবস্থান তথ্য বর্তমানে উপলব্ধ নেই।' },
      },
    },
    business: {
      generator: { title: 'AI ব্যবসা পরিকল্পনা জেনারেটর', description: 'একটি সহজ ধারণা লিখুন, এটিকে AI দিয়ে একটি বিশদ প্রম্পটে পরিমার্জন করুন এবং তারপরে একটি সম্পূর্ণ ব্যবসা পরিকল্পনা তৈরি করুন।' },
      recorder: { recordIdea: 'ধারণা রেকর্ড করুন', stop: 'থামান', transcribing: 'ট্রান্সক্রাইব করা হচ্ছে...' },
      generatePromptButton: 'প্রম্পট তৈরি করুন',
      ideaLabel: 'আপনার ব্যবসার ধারণা',
      ideaPlaceholder: "যেমন, 'গ্রামীণ মহিলাদের হাতে তৈরি কারুশিল্প বিক্রির জন্য একটি অ্যাপ' বা ভয়েস রেকর্ডার ব্যবহার করুন।",
      ideaHelpText: 'একটি সহজ ধারণা দিয়ে শুরু করুন, তারপরে একটি ভাল বিশ্লেষণের জন্য AI কে এটিকে প্রসারিত করতে দিতে "প্রম্পট তৈরি করুন" ক্লিক করুন।',
      generatePlanButton: 'ব্যবসা পরিকল্পনা তৈরি করুন',
      generatedPlan: { title: 'AI-জেনারেটেড ব্যবসা পরিকল্পনা', playAlt: 'ব্যবসা পরিকল্পনা চালান' },
      branding: {
        title: 'AI ব্র্যান্ডিং কিট জেনারেটর',
        description: 'একটি অনন্য নাম, ট্যাগলাইন, লোগো এবং রঙের থিম পেতে আপনার ব্যবসার ধারণা বর্ণনা করুন।',
        placeholder: 'যেমন, "আমার স্থানীয় এলাকায় জৈব কেک বিক্রি করার একটি হোম-ভিত্তিক বেকারি।"',
        button: 'ব্র্যান্ডিং কিট তৈরি করুন',
        results: {
          title: 'আপনার AI-উত্পন্ন ব্র্যান্ডিং কিট',
          description: 'এখানে আপনার নতুন ব্যবসার ধারণার জন্য সৃজনশীল সম্পদ রয়েছে।',
          colorTheme: 'ব্র্যান্ড রঙের থিম',
        },
      },
      funding: {
        title: 'তহবিল সহায়তা',
        interestRate: 'সুদের হার',
        eligibility: 'যোগ্যতা',
        schemes: {
          mudraYojana: { name: 'মুদ্রা যোজনা', description: 'অ-কর্পোরেট, অ-কৃষি ক্ষুদ্র/ক্ষুদ্র উদ্যোগের জন্য ₹১০ লক্ষ পর্যন্ত জামানত-মুক্ত ঋণ।', interest: 'ব্যাঙ্ক অনুযায়ী পরিবর্তিত হয়', eligibility: 'সমস্ত অ-কৃষি ব্যবসা' },
          standUpIndia: { name: 'স্ট্যান্ড-আপ ইন্ডিয়া', description: 'প্রতিটি ব্যাঙ্ক শাখায় অন্তত একজন SC/ST এবং একজন মহিলা ঋণগ্রহীতাকে ₹১০ লক্ষ থেকে ₹১ কোটির মধ্যে ব্যাঙ্ক ঋণ।', interest: 'বেস রেট + ৩% + মেয়াদ প্রিমিয়াম', eligibility: 'SC/ST বা মহিলা উদ্যোক্তা' },
          pmegp: { name: 'PMEGP', description: 'অ-কৃষি খাতে নতুন ক্ষুদ্র উদ্যোগ স্থাপনের জন্য একটি ক্রেডিট-লিঙ্কড ভর্তুকি কর্মসূচি।', interest: 'পরিবর্তিত হয়', eligibility: '১৮ বছরের বেশি, ৮ম শ্রেণী পাস' },
        },
      },
      banks: {
        title: 'ব্যাংকগুলি অন্বেষণ করুন',
        visitWebsite: 'ওয়েবসাইট দেখুন',
        list: {
          sbi: { description: 'ভারতের বৃহত্তম পাবলিক সেক্টর ব্যাংক।' },
          pnb: { description: 'ভারতের অন্যতম প্রাচীন ব্যাংক।' },
          bob: { description: 'একটি প্রধান ভারতীয় বহুজাতিক, পাবলিক সেক্টর ব্যাংকিং কোম্পানি।' },
          hdfc: { description: 'সম্পদের দিক থেকে ভারতের বৃহত্তম বেসরকারি খাতের ব্যাংক।' },
          icici: { description: 'একটি বহুজাতিক ব্যাংকিং এবং আর্থিক পরিষেবা কোম্পানি।' },
        },
      },
      registration: {
        title: 'নিবন্ধন ও সম্মতি',
        benefits: 'সুবিধা',
        items: {
          gst: {
            name: 'জিএসটি নিবন্ধন',
            description: 'একটি নির্দিষ্ট সীমার উপরে বার্ষিক টার্নওভার সহ ব্যবসার জন্য প্রয়োজন, আপনাকে কর সংগ্রহ করার অনুমতি দেয়।',
            benefits: 'ইনপুট ট্যাক্স ক্রেডিট, আইনি স্বীকৃতি এবং সহজ আন্তঃরাজ্য বাণিজ্য।'
          },
          msme: {
            name: 'MSME নিবন্ধন (উद्यম)',
            description: 'আপনার ব্যবসাকে সরকারের সাথে একটি মাইক্রো, স্মল বা মিডিয়াম এন্টারপ্রাইজ হিসাবে নিবন্ধন করে।',
            benefits: 'সরকারি প্রকল্প, কম সুদের হারে ঋণ এবং অন্যান্য সুবিধাগুলিতে অ্যাক্সেস।'
          },
          fssai: {
            name: 'FSSAI লাইসেন্স',
            description: 'খাদ্য পণ্য উৎপাদন, প্রক্রিয়াকরণ বা বিক্রয়ের সাথে জড়িত যেকোনো ব্যবসার জন্য বাধ্যতামূলক।',
            benefits: 'খাদ্য নিরাপত্তা নিশ্চিত করে, গ্রাহকের বিশ্বাস তৈরি করে এবং এটি একটি আইনি প্রয়োজন।'
          },
          trademark: {
            name: 'ট্রেডমার্ক বেসিকস',
            description: 'আপনার ব্র্যান্ডের নাম, লোগো এবং ট্যাগলাইনকে മറ്റുള്ളವರು ব্যবহার করা থেকে রক্ষা করে।',
            benefits: 'একটি অনন্য ব্র্যান্ড পরিচয় তৈরি করে এবং আপনার ব্র্যান্ডের জন্য আইনি সুরক্ষা প্রদান করে।'
          }
        }
      },
      financialTools: {
        title: 'আর্থিক স্বাধীনতা সরঞ্জাম',
        button: 'সরঞ্জাম ব্যবহার করুন',
        tools: {
          sipCalculator: {
            title: 'SIP ক্যালকুলেটর',
            description: 'দীর্ঘমেয়াদী লক্ষ্যগুলির জন্য আপনার মিউচুয়াল ফান্ড বিনিয়োগের পরিকল্পনা করুন।',
          },
          autoSaving: {
            title: 'পিগি ব্যাংক অটো-সেভিং',
            description: 'আপনার সঞ্চয় তৈরি করতে স্বয়ংক্রিয়ভাবে ছোট পরিমাণ অর্থ সংরক্ষণ করুন।',
          },
          insurance: {
            title: 'বীমা সচেতনতা',
            description: 'আপনার পরিবার এবং ব্যবসা রক্ষা করতে বীমা সম্পর্কে জানুন।',
          },
          loanComparison: {
            title: 'ঋণ তুলনা ইঞ্জিন',
            description: 'বিভিন্ন ব্যাংক এবং NBFC থেকে ঋণ প্রস্তাবের তুলনা করুন।',
          },
          emiPlanner: {
            title: 'EMI প্ল্যানার',
            description: 'আপনার মাসিক ঋণ কিস্তি গণনা করুন এবং আপনার বাজেট পরিকল্পনা করুন।',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'অনুগ্রহ করে একটি বিশদ ব্যবসার ধারণা দিন (কমপক্ষে ২০টি অক্ষর)।',
        planGenerationFailed: 'ব্যবসা পরিকল্পনা তৈরি করতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।',
        ideaTooShortForPrompt: { title: 'ধারণা খুব ছোট', description: 'অনুগ্রহ করে প্রথমে একটি সংক্ষিপ্ত ব্যবসার ধারণা লিখুন (কমপক্ষে ১০টি অক্ষর)।' },
        ideaTooShortForBranding: 'ব্র্যান্ডিং তৈরি করতে দয়া করে একটি সংক্ষিপ্ত ব্যবসার ধারণা (কমপক্ষে 10টি অক্ষর) দিন।',
        brandingGenerationFailed: 'ব্র্যান্ডিং সম্পদ তৈরি করতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।',
        promptGenerationFailed: { title: 'প্রম্পট তৈরিতে ব্যর্থ', description: 'একটি ভাল প্রম্পট তৈরি করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।' },
        transcriptionFailed: { title: 'ট্রান্সক্রিপশন ব্যর্থ', description: 'অডিও ট্রান্সক্রাইব করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।' },
        microphoneError: { title: 'মাইক্রোফোন ত্রুটি', description: 'মাইক্রোফোন অ্যাক্সেস করা যায়নি। অনুগ্রহ করে অনুমতি পরীক্ষা করুন।' },
        playbackFailed: { title: 'প্লেব্যাক ব্যর্থ', description: 'ব্যবসা পরিকল্পনার জন্য অডিও তৈরি করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।' },
      },
    },
    freelance: {
      title: 'শুধু মহিলাদের জন্য ফ্রিল্যান্সার মার্কেটপ্লেস',
      description: 'একটি নিরাপদ এবং সহায়ক কমিউনিটিতে আপনার দক্ষতা অফার করুন, প্রকল্প খুঁজুন, এবং দূর থেকে আয় করুন।',
      featuredFreelancers: {
        title: 'বৈশিষ্ট্যযুক্ত ফ্রিল্যান্সার',
        viewProfile: 'প্রোফাইল দেখুন',
        rating: 'রেটিং',
        reviews: 'রিভিউ'
      },
      availableProjects: {
        title: 'উপলব্ধ প্রকল্প',
        apply: 'আবেদন করুন',
        budget: 'বাজেট'
      },
      createProfile: {
        title: 'ফ্রিল্যান্সার হন',
        description: 'আপনার দক্ষতা অফার করতে প্রস্তুত? এখনই আপনার প্রোফাইল তৈরি করুন এবং ক্লায়েন্টদের সাথে সংযোগ স্থাপন শুরু করুন।',
        button: 'আপনার প্রোফাইল তৈরি করুন'
      },
      profiles: {
        writer: { name: 'প্রিয়া এস.', skill: 'কনটেন্ট রাইটার' },
        designer: { name: 'অঞ্জলি কে.', skill: 'গ্রাফিক ডিজাইনার' },
        cook: { name: 'সুনিতা এম.', skill: 'হোম কুক' }
      },
      projects: {
        logoDesign: {
          title: 'নতুন ক্যাফের জন্য লোগো ডিজাইন',
          description: 'মুম্বাইতে খোলা আমাদের নতুন ক্যাফের জন্য একটি আধুনিক এবং বন্ধুত্বপূর্ণ লোগো প্রয়োজন। একজন সৃজনশীল ডিজাইনার খুঁজছি।'
        },
        blogWriting: {
          title: 'স্বাস্থ্য বিষয়ে ব্লগ আর্টিকেল',
          description: 'মহিলাদের স্বাস্থ্য ও সুস্থতার উপর ৫টি ভালোভাবে গবেষণা করা ব্লগ পোস্ট (প্রতিটি ৮০০ শব্দ) লেখার জন্য একজন লেখক খুঁজছি।'
        },
        translation: {
          title: 'ইংরেজি থেকে হিন্দিতে একটি ডকুমেন্ট অনুবাদ করুন',
          description: 'আমাদের অ্যাপের জন্য ইংরেজি থেকে হিন্দিতে নির্ভুলভাবে অনুবাদ করার জন্য আমাদের একটি ১০-পৃষ্ঠার ব্যবহারকারী ম্যানুয়াল আছে।'
        }
      }
    },
    settings: {
      title: 'অ্যাপ্লিকেশন সেটিংস',
      description: 'আপনার ভাষা, বিজ্ঞপ্তি এবং থিম পছন্দগুলি পরিচালনা করুন।',
      language: { label: 'ভাষা', placeholder: 'ভাষা নির্বাচন করুন' },
      notifications: { label: 'পুশ বিজ্ঞপ্তি', description: 'নতুন চাকরি এবং বৈশিষ্ট্য সম্পর্কে আপডেট পান।' },
      darkMode: { label: 'ডার্ক মোড', description: 'লাইট এবং ডার্ক থিমের মধ্যে স্যুইচ করুন।' },
    },
    assistant: {
      title: '২৪/৭ AI সহকারী',
      description: 'আপনার ব্যক্তিগত গাইড। আপনার মাতৃभाषায় আমাকে কিছু জিজ্ঞাসা করুন।',
      open: 'AI সহকারী খুলুন',
      selectLanguagePlaceholder: 'একটি ভাষা নির্বাচন করুন',
      inputPlaceholder: 'আপনার বার্তা টাইপ করুন...',
      error: 'দুঃখিত, আমি আপনার অনুরোধ প্রক্রিয়া করতে পারিনি। অনুগ্রহ করে আবার চেষ্টা করুন।',
    },
    careerAdvisor: {
      title: 'AI কেরিয়ার উপদেষ্টা',
      description: 'কোথা থেকে শুরু করবেন জানেন না? আপনার দক্ষতা এবং আগ্রহ আমাদের বলুন, এবং আমাদের AI আপনার জন্য একটি ব্যক্তিগতকৃত কেরিয়ার পরিকল্পনা তৈরি করবে।',
      skillsLabel: 'আপনার দক্ষতা',
      skillsPlaceholder: 'যেমন, রান্না, পরিষ্কার করা, সামান্য পড়তে পারি',
      interestsLabel: 'আপনার আগ্রহ',
      interestsPlaceholder: 'যেমন, পোশাক তৈরি, লোকেদের সাহায্য করা, গাড়ি চালানো',
      button: 'আমার কেরিয়ার পরিকল্পনা পান',
      errors: {
        missingFields: 'অনুগ্রহ করে আপনার দক্ষতা এবং আগ্রহ আমাদের জানান।',
        generationFailed: 'কেরিয়ার পরিকল্পনা তৈরি করা যায়নি। অনুগ্রহ করে পরে আবার চেষ্টা করুন।',
      },
      results: {
        jobSuggestions: {
          title: 'সুপারিশকৃত চাকরির ভূমিকা',
          immediateFit: 'অবিলম্বে উপযুক্ত',
        },
        skillPlan: {
          title: 'আপনার দক্ষতা উন্নয়ন পরিকল্পনা',
          nextStep: 'একটি উন্নত কেরিয়ারের দিকে আপনার পরবর্তী পদক্ষেপ',
        },
        futureCareers: {
          title: 'আপনার ভবিষ্যতের কেরিয়ার পথ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ইন্টারভিউ সিমুলেটর',
      description: 'আপনার পরবর্তী চাকরির ইন্টারভিউয়ের জন্য অনুশীলন করুন। শুরু করতে একটি চাকরির শিরোনাম লিখুন।',
      jobTitleLabel: 'অনুশীলনের জন্য চাকরির শিরোনাম',
      jobTitlePlaceholder: 'যেমন, "রিঅ্যাক্ট ডেভেলপার" বা "স্টোর হেল্পার"',
      button: 'অনুশীলন সেশন শুরু করুন',
      errors: {
        missingJobTitle: 'সিমুলেশন শুরু করতে অনুগ্রহ করে একটি চাকরির শিরোনাম লিখুন।',
        generationFailed: 'ইন্টারভিউ সেশন তৈরি করতে ব্যর্থ। অনুগ্রহ করে আবার চেষ্টা করুন।',
      },
      results: {
        title: 'আপনার ইন্টারভিউ অনুশীলন সেশন',
        description: 'প্রস্তুতির জন্য নীচের প্রশ্ন এবং মডেল উত্তরগুলি পর্যালোচনা করুন।',
        questionsTitle: 'ইন্টারভিউ প্রশ্ন',
        modelAnswer: 'মডেল উত্তর',
        prepTipsTitle: 'প্রস্তুতি টিপস',
        confidenceTipsTitle: 'আত্মবিশ্বাস টিপস',
      },
    },
  },
  gu: {
    common: { generating: 'બનાવવામાં આવી રહ્યું છે...', language: 'ભાષા', learnMore: 'વધુ જાણો', error: 'ભૂલ' },
    header: { settings: 'સેટિંગ્સ' },
    footer: { copyright: 'સશક્તિકરણ માટે બનાવેલ. © {{year}} હર કનેક્ટ। સર્વાધિકાર સુરક્ષિત.' },
    tabs: { overview: 'ઝાંખી', employment: 'રોજગાર', business: 'વ્યવસાય', freelance: 'ફ્રીલાન્સ', settings: 'સેટિંગ્સ' },
    dashboard: {
      welcomeTitle: 'હર કનેક્ટમાં આપનું સ્વાગત છે',
      welcomeSubtitle: 'એક સંપૂર્ણ ઇકોસિસ્ટમ જે ભારતીય મહિલાઓને સુરક્ષિત નોકરીઓ શોધવા, વ્યવસાયો શરૂ કરવા અને સતત માર્ગદર્શન અને સુરક્ષા મેળવવા માટે સશક્ત બનાવે છે।',
    },
    overview: {
      careerPath: {
        title: 'AI કારકિર્દી પથ',
        description: 'અમારા AI પાસેથી વ્યક્તિગત કારકિર્દી યોજના મેળવો, જે ફક્ત તમારા માટે નોકરીઓ અને કુશળતા સૂચવે છે।',
      },
      jobOpportunities: { title: 'નોકરીની તકો', description: 'AI-સંચાલિત મેચિંગ દ્વારા શિક્ષિત અને અશિક્ષિત મહિલાઓ માટે ચકાસાયેલ નોકરીઓ ઍક્સેસ કરો।' },
      businessAndEntrepreneurship: { title: 'વ્યવસાય અને ઉદ્યોગસાહસિકતા', description: 'તમારા વ્યવસાયિક વિચારો પર AI પ્રતિસાદ અને ભંડોળ અને સંસાધનો પર માર્ગદર્શન મેળવો।' },
      unmatchedSafety: { title: 'અપ્રતિમ સુરક્ષા', description: 'સુરક્ષા-ચકાસાયેલ નોકરીઓ, લાઇવ લોકેશન ટ્રેકિંગ અને રીઅલ-ટાઇમ ચેતવણીઓ સાથે આત્મવિશ્વાસપૂર્વક કામ કરો।' },
      fundingAssistance: { title: 'ભંડોળ સહાય', description: 'AI-સંચાલિત માર્ગદર્શન સાથે સરકારી યોજનાઓ, બેંક લોન અને ફિનટેક વિકલ્પોનું અન્વેષણ કરો।' },
      aiAssistant: { title: 'AI સહાયક', description: 'તમારા બધા પ્રશ્નો માટે ૨૪ ભારતીય ભાષાઓમાં ઉપલબ્ધ તમારો ૨૪/૭ વ્યક્તિગત માર્ગદર્શક।' },
      safetyMonitoring: { title: 'સુરક્ષા મોનિટરિંગ', description: 'જ્યારે તમે કામ માટે મુસાફરી કરો ત્યારે તમારી સુરક્ષા સુનિશ્ચિત કરવા માટે સુરક્ષિત સ્થાન ટ્રેકિંગ સિસ્ટમ।' },
      appSettings: { title: 'એપ્લિકેશન સેટિંગ્સ', description: 'તમારી ભાષા, સૂચનાઓ અને અન્ય એપ્લિકેશન પસંદગીઓને કસ્ટમાઇઝ કરો।' },
      freelance: { title: 'ફ્રીલાન્સ માર્કેટપ્લેસ', description: 'તમારી સેવાઓ પ્રદાન કરો, પ્રોજેક્ટ્સ શોધો અને સુરક્ષિત, ફક્ત-મહિલાઓ માટેના પ્લેટફોર્મ પર દૂરથી કમાઓ।' }
    },
    employment: {
      professionalJobsTitle: 'ભલામણ કરેલ વ્યાવસાયિક ભૂમિકાઓ',
      localJobsTitle: 'નજીકની ઘર-આધારિત તકો',
      applyNowButton: 'હમણાં અરજી કરો',
      safetyRating: 'સુરક્ષા રેટિંગ',
      outOf5Stars: '૫ માંથી',
      via: 'દ્વારા',
      jobType: {
        professional: 'વ્યાવસાયિક',
        local: 'સ્થાનિક / ઘર-આધારિત',
      },
      jobDescriptionForm: {
        title: 'AI જોબ ડિસ્ક્રિપ્શન જનરેટર',
        description: 'ઉદ્યોગસાહસિકો માટે: વ્યાવસાયિક જોબ ડિસ્ક્રિપ્શન જનરેટ કરવા માટે જોબ ટાઇટલ અને કીવર્ડ્સ દાખલ કરો।',
        jobTitleLabel: 'પદનું નામ',
        jobTitlePlaceholder: 'દા.ત., માસ્ટર દરજી',
        keywordsLabel: 'કીવર્ડ્સ',
        keywordsPlaceholder: 'દા.ત., કટિંગ, સિલાઈ, પેટર્ન બનાવવી, ટીમ સુપરવિઝન',
        error: { missingFields: 'કૃપા કરીને જોબ ટાઇਟਲ અને કીવર્ડ્સ બંને પ્રદાન કરો।', generationFailed: 'જોબ ડિસ્ક્રિપ્શન જનરેટ કરવામાં નિષ્ફળ. કૃપા કરીને ફરી પ્રયાસ કરો।' },
      },
      generateDescriptionButton: 'વર્ણન જનરેટ કરો',
      generatedJobDescription: { title: 'જનરેટ થયેલ જોબ ડિસ્ક્રિપ્શન' },
      familySafety: {
        title: 'કૌટુંબિક સુરક્ષા સમન્વય',
        description: 'વિશ્વસનીય સંપર્કો સાથે તમારું લાઇવ સ્થાન અને કાર્યસૂચિ શેર કરીને કૌટુંબિક વિશ્વાસ બનાવો।',
        liveLocation: 'લાઇવ સ્થાન શેર કરો',
        shareSchedule: {
          label: 'મારી કાર્યસૂચિ શેર કરો',
          description: 'મનની શાંતિ માટે વૈકલ્પિક રીતે તમારા કામના કલાકો શેર કરો।'
        }
      },
      monitoring: {
        title: 'સુરક્ષા મોનિટરિંગ',
        description: 'નોકરી માટે મુસાફરી કરતી વખતે તમારી સુરક્ષા સુનિશ્ચિત કરવા માટે લાઇવ મોનિટરિંગ સક્ષમ કરો।',
        enableMonitoring: 'મોનિટરિંગ સક્ષમ કરો',
        monitoringActive: 'મોનિટરિંગ સક્રિય',
        sendAlertButton: 'ઇમરજન્સી એલર્ટ મોકલો',
        status: { title: 'સ્થિતિ: સુરક્ષિત અને મોનિટર', description: 'તમારું સ્થાન ({{lat}}, {{long}}) ટ્રેક કરવામાં આવી રહ્યું છે। અસુરક્ષિત વિસ્તારમાં વિચલનના કિસ્સામાં, તમારા કટોકટી સંપર્કોને જાણ કરવામાં આવશે।' },
        enabled: { title: 'મોનિટરિંગ સક્ષમ', description: 'તમારું સ્થાન હવે સુરક્ષિત રીતે મોનિટર કરવામાં આવી રહ્યું છે।' },
        disabled: { title: 'મોનિટરિંગ અક્ષમ', description: 'સ્થાન ટ્રેકિંગ બંધ કરવામાં આવ્યું છે।' },
        error: { title: 'સ્થાન ભૂલ', unknown: 'તમારું સ્થાન મેળવતી વખતે અજાણી ભૂલ આવી।', permissionDenied: 'આ સુવિધાનો ઉપયોગ કરવા માટે કૃપા કરીને તમારા બ્રાઉઝર સેટિંગ્સમાં સ્થાન ઍક્સેસને મંજૂરી આપો।', unavailable: 'તમારી સ્થાન માહિતી હાલમાં અનુપલબ્ધ છે।' },
      },
    },
    business: {
      generator: { title: 'AI બિઝनेस પ્લાન જનરેટર', description: 'એક સરળ વિચાર દાખલ કરો, તેને AI સાથે વિગતવાર પ્રોમ્પ્ટમાં સુધારો, અને પછી સંપૂર્ણ વ્યવસાય યોજના બનાવો।' },
      recorder: { recordIdea: 'વિચાર રેકોર્ડ કરો', stop: 'બંધ કરો', transcribing: 'ટ્રાન્સક્રાઇબ કરી રહ્યું છે...' },
      generatePromptButton: 'પ્રોમ્પ્ਟ જનરેટ કરો',
      ideaLabel: 'તમારો વ્યવસાય વિચાર',
      ideaPlaceholder: "દા.ત., 'ગ્રામીণ મહિલાઓ દ્વારા હસ્તકલા વેચવા માટેની એપ્લિકેશન' અથવા વૉઇસ રેકોર્ડરનો ઉપયોગ કરો।",
      ideaHelpText: 'એક સરળ વિચારથી શરૂ કરો, પછી વધુ સારા વિશ્લેષણ માટે AI ને તેને વિસ્તૃત કરવા દેવા માટે "પ્રોમ્પ્ਟ જનરેਟ કરો" પર ક્લિક કરો।',
      generatePlanButton: 'વ્યવસાય યોજના બનાવો',
      generatedPlan: { title: 'AI-જનરેટેડ બિઝनेस પ્લાન', playAlt: 'બિઝनेस પ્લાન ચલાવો' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'નાણાકીય સ્વતંત્રતા સાધનો',
        button: 'સાધનનો ઉપયોગ કરો',
        tools: {
          sipCalculator: {
            title: 'SIP કેલ્ક્યુલેટર',
            description: 'લાંબા ગાળાના લક્ષ્યો માટે તમારા મ્યુચ્યુઅલ ફંડ રોકાણની યોજના બનાવો.',
          },
          autoSaving: {
            title: 'પિગી બેંક ઓટો-સેવિંગ',
            description: 'તમારી બચત બનાવવા માટે આપમેળે નાની રકમ બચાવો.',
          },
          insurance: {
            title: 'વીમા જાગૃતિ',
            description: 'તમારા પરિવાર અને વ્યવસાયને સુરક્ષિત રાખવા માટે વીમા વિશે જાણો.',
          },
          loanComparison: {
            title: 'લોન સરખામણી એન્જિન',
            description: 'વિવિધ બેંકો અને NBFCs પાસેથી લોન ઓફરની સરખામણી કરો.',
          },
          emiPlanner: {
            title: 'EMI પ્લાનર',
            description: 'તમારા માસિક લોન હપ્તાની ગણતરી કરો અને તમારા બજેટની યોજના બનાવો.',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'કૃપા કરીને વિગતવાર વ્યવસાય વિચાર પ્રદાન કરો (ઓછામાં ઓછા ૨૦ અક્ષરો).',
        planGenerationFailed: 'વ્યવસાય યોજના બનાવવામાં નિષ્ફળ. કૃપા કરીને ફરી પ્રયાસ કરો.',
        ideaTooShortForPrompt: { title: 'વિચાર ખૂબ ટૂંકો છે', description: 'કૃપા કરીને પહેલા સંક્ષિપ્ત વ્યવસાય વિચાર દાખલ કરો (ઓછામાં ઓછા ૧૦ અક્ષરો).' },
        ideaTooShortForBranding: 'બ્રાન્ડિંગ બનાવવા માટે કૃપા કરીને સંક્ષિપ્ત વ્યવસાય વિચાર (ઓછામાં ઓછા 10 અક્ષરો) પ્રદાન કરો.',
        brandingGenerationFailed: 'બ્રાન્ડિંગ અસ્કયામતો બનાવવામાં નિષ્ફળ. કૃપા કરીને ફરીથી પ્રયાસ કરો.',
        promptGenerationFailed: { title: 'પ્રોમ્ਪટ જનરેશન નિષ્ફળ', description: 'વધુ સારો પ્રોમ્પ્ટ જનરેટ કરી શકાયો નથી. કૃપા કરીને ફરી પ્રયાસ કરો.' },
        transcriptionFailed: { title: 'ટ્રાન્સક્રિપ્શન નિષ્ફળ', description: 'ઑડિયો ટ્રાન્સક્રાઇબ કરી શકાયો નથી. કૃપા કરીને ફરી પ્રયાસ કરો.' },
        microphoneError: { title: 'માઇક્રોફોન ભૂલ', description: 'માઇક્રોફોન ઍક્સેસ કરી શકાયો નથી. કૃપા કરીને પરવાનગીઓ તપાસો.' },
        playbackFailed: { title: 'પ્લેબેક નિષ્ફળ', description: 'વ્યવસાય યોજના માટે ઑડિયો જનરેટ કરી શકાયો નથી. કૃપા કરીને ફરી પ્રયાસ કરો.' },
      },
    },
    freelance: {
      title: 'મહિલાઓ માટે ફ્રીલાન્સ માર્કેટપ્લેસ',
      description: 'તમારી કુશળતા પ્રદાન કરો, પ્રોજેક્ટ શોધો અને સુરક્ષित અને સહાયક સમુદાયમાં દૂરથી કમાઓ।',
      featuredFreelancers: {
        title: 'ਵੈਸ਼ਿਸ਼ਟਯਪੂਰਣ ਫ੍ਰੀਲਾਂਸਰ',
        viewProfile: 'ਪ੍ਰੋਫਾਈਲ જુઓ',
        rating: 'ਰੇਟਿੰਗ',
        reviews: 'ਸਮੀਖਿਆ'
      },
      availableProjects: {
        title: 'ઉપલબ્ધ ਪ੍ਰੋਜెక్ਟਸ',
        apply: 'ਅਰਜ਼ੀ ਕਰੋ',
        budget: 'ਬਜੇਟ'
      },
      createProfile: {
        title: 'ਫ੍ਰੀਲਾਂਸਰ ਬਣੋ',
        description: 'તમારી કુશਲતા ਪ੍ਰਦਾਨ ਕਰਨ ਲਈ ਤਿਆਰ છો? ਹમણાં તમારી ਪ੍ਰੋਫਾਈਲ બનાવો ਅਤੇ ਗ્રાਹਕਾਂ ਨਾਲ ਜੁੜਨਾ ਸ਼ੁਰੂ ਕਰੋ।',
        button: 'તમારી ਪ੍ਰੋਫਾਈਲ બનાવો'
      },
      profiles: {
        writer: { name: 'ਪ੍ਰਿਯਾ ਐਸ.', skill: 'ਕੰਟੈਂਟ ਰਾਈਟਰ' },
        designer: { name: 'ਅੰਜਲੀ ਕੇ.', skill: 'ਗ੍ਰਾਫਿਕ ਡਿਜ਼ਾਈਨਰ' },
        cook: { name: 'ਸੁਨੀਤਾ ਐਮ.', skill: 'ਹੋਮ ਕੁੱਕ' }
      },
      projects: {
        logoDesign: {
          title: 'ਨਵੇਂ ਕੈਫੇ ਲਈ ਲੋਗੋ ਡਿਜ਼ਾਈਨ',
          description: 'ਮੁੰਬਈ ਵਿੱਚ ਖੁੱਲ੍ਹ ਰਹੇ ਸਾਡੇ ਨਵੇਂ ਕੈਫੇ ਲਈ ਆਧੁਨਿਕ ਅਤੇ ਮਿੱਤਰਤਾਪੂਰਨ ਲੋਗੋ ਦੀ ਲੋੜ ਹੈ। ਇੱਕ ਸਿਰਜਣਾਤਮਕ ਡਿਜ਼ਾਈਨਰ ਦੀ ਭਾਲ ਵਿੱਚ।'
        },
        blogWriting: {
          title: 'ਸਿਹਤ ਵਿਸ਼ਿਆਂ ਤੇ ਬਲੌਗ ਲੇਖ',
          description: 'ਮਹਿਲਾਵਾਂ ਦੀ ਸਿਹਤ ਅਤੇ ਤੰਦਰੁਸਤੀ ਤੇ 5 ਚੰਗੀ ਤਰ੍ਹਾਂ ਖੋਜ ਕੀਤੇ ਬਲੌਗ ਪੋਸਟ (ਹਰੇਕ 800 ਸ਼ਬਦ) ਲਿਖਣ ਲਈ ਇੱਕ ਲੇਖਕ ਦੀ ਭਾਲ ਵਿੱਚ।'
        },
        translation: {
          title: 'ਇੱਕ ਦਸਤਾਵੇਜ਼ ਦਾ ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਹਿੰਦੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰੋ',
          description: 'ਸਾਡੇ ਕੋਲ ਇੱਕ 10-ਪੰਨਿਆਂ ਦਾ ਉਪਭੋਗਤਾ ਮੈਨੂਅਲ ਹੈ ਜਿਸਨੂੰ ਸਾਡੀ ਐਪ ਲਈ ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਹਿੰਦੀ ਵਿੱਚ ਸਹੀ ਢੰਗ ਨਾਲ ਅਨੁਵਾਦ ਕਰਨ ਦੀ ਲੋੜ ਹੈ।'
        }
      }
    },
    settings: {
      title: 'ਐਪਲੀਕੇਸ਼ਨ ਸੈਟਿੰਗਾਂ',
      description: 'ਆਪਣੀ ਭਾਸ਼ਾ, ਸੂਚਨਾ, ਅਤੇ ਥీਮ ਤਰਜੀਹਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ।',
      language: { label: 'ਭਾਸ਼ਾ', placeholder: 'ਭਾਸ਼ਾ ਚੁਣੋ' },
      notifications: { label: 'ਪੁਸ਼ ਸੂਚਨਾਵਾਂ', description: 'ਨਵੀਆਂ ਨੌਕਰੀਆਂ ਅਤੇ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਬਾਰੇ ਅਪਡੇਟ ਪ੍ਰਾਪਤ ਕਰੋ।' },
      darkMode: { label: 'ਡਾਰਕ ਮੋਡ', description: 'ਲਾਈਟ ਅਤੇ ਡਾਰਕ ਥీਮਾਂ ਵਿਚਕਾਰ ਸਵਿਚ ਕਰੋ।' },
    },
    assistant: {
      title: '૨૪/૭ AI ਸਹਾਇਕ',
      description: 'ਤੁਹਾਡਾ ਨਿੱਜੀ ਗਾਈਡ। ਮੈਨੂੰ ਆਪਣੀ ਮਾਤ ਭਾਸ਼ਾ ਵਿੱਚ ਕੁਝ ਵੀ ਪੁੱਛੋ।',
      open: 'AI ਸਹਾਇਕ ਖੋਲ੍ਹੋ',
      selectLanguagePlaceholder: 'ਇੱਕ ਭਾਸ਼ਾ ਚੁਣੋ',
      inputPlaceholder: 'ਆਪਣਾ ਸੁਨੇਹਾ ਟਾਈਪ ਕਰੋ...',
      error: 'ਮਾਫ ਕਰਨਾ, ਮੈਂ ਤੁਹਾਡੀ ਬੇਨਤੀ ਦੀ ਪ੍ਰਕਿਰਿਆ ਨਹੀਂ ਕਰ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    },
    careerAdvisor: {
      title: 'AI ਕੈਰੀਅਰ ਸਲਾਹਕਾਰ',
      description: 'ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਹੈ, ਇਹ ਨਹੀਂ ਜਾਣਦੇ? ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਦੱਸੋ, ਅਤੇ ਸਾਡਾ AI ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਵਿਅਕਤੀਗਤ ਕੈਰੀਅਰ ਯੋਜਨਾ ਤਿਆਰ ਕਰੇਗਾ।',
      skillsLabel: 'ਤੁਹਾਡੇ ਹੁਨਰ',
      skillsPlaceholder: 'ਜਿਵੇਂ, ਖਾਣਾ ਬਣਾਉਣਾ, ਸਫਾਈ ਕਰਨਾ, ਥੋੜ੍ਹਾ ਪੜ੍ਹ ਸਕਦੀ ਹਾਂ',
      interestsLabel: 'ਤੁਹਾਡੀਆਂ ਰੁਚੀਆਂ',
      interestsPlaceholder: 'ਜਿਵੇਂ, ਕੱਪੜੇ ਬਣਾਉਣਾ, ਲੋਕਾਂ ਦੀ ਮਦਦ ਕਰਨਾ, ਗੱਡੀ ਚਲਾਉਣਾ',
      button: 'ਮੇਰੀ ਕੈਰੀਅਰ ਯੋਜਨਾ ਪ੍ਰਾਪਤ ਕਰੋ',
      errors: {
        missingFields: 'ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਬਾਰੇ ਦੱਸੋ।',
        generationFailed: 'ਕੈਰੀਅਰ ਯੋਜਨਾ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      },
      results: {
        jobSuggestions: {
          title: 'ਸਿਫਾਰਸ਼ ਕੀਤੇ ਗਏ ਨੌਕਰੀ ਦੇ ਰੋਲ',
          immediateFit: 'ਤੁਰੰਤ ਫਿੱਟ',
        },
        skillPlan: {
          title: 'ਤੁਹਾਡੀ ਹੁਨਰ ਵਿਕਾਸ ਯੋਜਨਾ',
          nextStep: 'ਇੱਕ ਬਿਹਤਰ ਕੈਰੀਅਰ ਵੱਲ ਤੁਹਾਡਾ ਅਗਲਾ ਕਦਮ',
        },
        futureCareers: {
          title: 'ਤੁਹਾਡਾ ਭਵਿੱਖ ਦਾ ਕੈਰੀਅਰ ਮਾਰਗ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ਇੰਟਰਵਿਊ ਸਿਮੂਲੇਟਰ',
      description: 'ਆਪਣੇ ਅਗਲੇ ਨੌਕਰੀ ਦੇ ਇੰਟਰਵਿਊ ਲਈ ਅਭਿਆਸ ਕਰੋ। ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ ਦਰਜ ਕਰੋ।',
      jobTitleLabel: 'ਅਭਿਆਸ ਲਈ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ',
      jobTitlePlaceholder: 'ਜਿਵੇਂ, "ਰਿਐਕਟ ਡਿਵੈਲਪਰ" ਜਾਂ "ਸਟੋਰ ਹੈਲਪਰ"',
      button: 'ਅਭਿਆਸ ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਕਰੋ',
      errors: {
        missingJobTitle: 'ਸਿਮੂਲੇਸ਼ਨ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ ਦਰਜ ਕਰੋ।',
        generationFailed: 'ਇੰਟਰਵਿਊ ਸੈਸ਼ਨ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      },
      results: {
        title: 'ਤੁਹਾਡਾ ਇੰਟਰਵਿਊ ਅਭਿਆਸ ਸੈਸ਼ਨ',
        description: 'ਤਿਆਰੀ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਸਵਾਲਾਂ ਅਤੇ ਮਾਡਲ ਜਵਾਬਾਂ ਦੀ ਸਮੀਖਿਆ ਕਰੋ।',
        questionsTitle: 'ਇੰਟਰਵਿਊ ਦੇ ਸਵਾਲ',
        modelAnswer: 'ਮਾਡਲ ਜਵਾਬ',
        prepTipsTitle: 'ਤਿਆਰੀ ਦੇ ਸੁਝਾਅ',
        confidenceTipsTitle: 'ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੇ ਸੁਝਾਅ',
      },
    },
  },
  kn: {
    common: { generating: 'ರಚಿಸಲಾಗುತ್ತಿದೆ...', language: 'ಭಾಷೆ', learnMore: 'ಇನ್ನಷ್ಟು ತಿಳಿಯಿರಿ', error: 'ದೋಷ' },
    header: { settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು' },
    footer: { copyright: 'ಸಬಲೀಕರಣಕ್ಕಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ. © {{year}} ಹರ್ ಕನೆಕ್ಟ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.' },
    tabs: { overview: 'ಅವಲೋಕನ', employment: 'ಉದ್ಯೋಗ', business: 'ವ್ಯವಹಾರ', freelance: 'ಫ್ರೀಲ್ಯಾನ್ಸ್', settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು' },
    dashboard: {
      welcomeTitle: 'ಹರ್ ಕನೆಕ್ಟ್‌ಗೆ ಸುಸ್ವಾಗತ',
      welcomeSubtitle: 'ಭಾರತೀಯ ಮಹಿಳೆಯರಿಗೆ ಸುರಕ್ಷಿತ ಉದ್ಯೋಗಗಳನ್ನು ಹುಡುಕಲು, ವ್ಯವಹಾರಗಳನ್ನು ಪ್ರಾರಂಭಿಸಲು ಮತ್ತು ನಿರಂತರ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ರಕ್ಷಣೆಯನ್ನು ಪಡೆಯಲು ಅಧಿಕಾರ ನೀಡುವ ಸಂಪೂರ್ಣ ಪರಿಸರ ವ್ಯವಸ್ಥೆ।',
    },
    overview: {
      careerPath: {
        title: 'AI ವೃತ್ತಿ ಮಾರ್ಗ',
        description: 'ನಮ್ಮ AI ನಿಂದ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ವೃತ್ತಿ ಯೋಜನೆಯನ್ನು ಪಡೆಯಿರಿ, ನಿಮಗಾಗಿ ಉದ್ಯೋಗಗಳು ಮತ್ತು ಕೌಶಲ್ಯಗಳನ್ನು ಸೂಚಿಸುತ್ತದೆ।',
      },
      jobOpportunities: { title: 'ಉದ್ಯೋಗಾವಕಾಶಗಳು', description: 'AI-ಚಾಲಿತ ಹೊಂದಾಣಿಕೆಯಿಂದ ವಿದ್ಯಾವಂತ ಮತ್ತು ಅವಿದ್ಯಾವಂತ ಮಹಿಳೆಯರಿಗಾಗಿ ಪರಿಶೀಲಿಸಿದ ಉದ್ಯೋಗಗಳನ್ನು ಪ್ರವೇಶಿಸಿ।' },
      businessAndEntrepreneurship: { title: 'ವ್ಯವಹಾರ ಮತ್ತು ಉದ್ಯಮಶೀಲತೆ', description: 'ನಿಮ್ಮ ವ್ಯವಹಾರ ಕಲ್ಪನೆಗಳ ಮೇಲೆ AI ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ನಿಧಿ ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳ ಮೇಲೆ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ।' },
      unmatchedSafety: { title: 'ಸಾಟಿಯಿಲ್ಲದ ಸುರಕ್ಷತೆ', description: 'ಸುರಕ್ಷತೆ-ಪರಿಶೀಲಿಸಿದ ಉದ್ಯೋಗಗಳು, ಲೈವ್ ಸ್ಥಳ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ನೈಜ-ಸಮಯದ ಎಚ್ಚರಿಕೆಗಳೊಂದಿಗೆ ಆತ್ಮವಿಶ್ವಾಸದಿಂದ ಕೆಲಸ ಮಾಡಿ।' },
      fundingAssistance: { title: 'ನಿಧಿ ನೆರವು', description: 'AI-ಚಾಲಿತ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ಬ್ಯಾಂಕ್ ಸಾಲಗಳು ಮತ್ತು ಫಿನ್‌ಟೆಕ್ ಆಯ್ಕೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ।' },
      aiAssistant: { title: 'AI ಸಹಾಯಕ', description: 'ನಿಮ್ಮ ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಗೆ 24 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಲಭ್ಯವಿರುವ ನಿಮ್ಮ 24/7 ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶಿ।' },
      safetyMonitoring: { title: 'ಸುರಕ್ಷತಾ ಮಾನಿಟರಿಂಗ್', description: 'ನೀವು ಕೆಲಸಕ್ಕಾಗಿ ಪ್ರಯಾಣಿಸುವಾಗ ನಿಮ್ಮ ಸುರಕ್ಷತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಸುರಕ್ಷಿತ ಸ್ಥಳ ಟ್ರ್ಯಾಕಿಂಗ್ ವ್ಯವಸ್ಥೆ।' },
      appSettings: { title: 'ಅಪ್ಲಿಕೇಶನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು', description: 'ನಿಮ್ಮ ಭಾಷೆ, ಅಧಿಸೂಚನೆಗಳು ಮತ್ತು ಇತರ ಅಪ್ಲಿಕೇಶನ್ ಆದ್ಯತೆಗಳನ್ನು ಕಸ್ಟಮೈಸ್ ಮಾಡಿ।' },
      freelance: { title: 'ಫ್ರೀಲ್ಯಾನ್ಸ್ ಮಾರುಕಟ್ಟೆ', description: 'ನಿಮ್ಮ ಸೇವೆಗಳನ್ನು ನೀಡಿ, ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ ಮತ್ತು ಸುರಕ್ಷಿತ, ಮಹಿಳೆಯರಿಗೆ-ಮಾತ್ರ ವೇದಿಕೆಯಲ್ಲಿ ದೂರದಿಂದ ಸಂಪಾದಿಸಿ।' }
    },
    employment: {
      professionalJobsTitle: 'ಶಿಫಾರಸು ಮಾಡಿದ ವೃತ್ತಿಪರ ಪಾತ್ರಗಳು',
      localJobsTitle: 'ಹತ್ತಿರದ ಮನೆ-ಆಧಾರಿತ ಅವಕಾಶಗಳು',
      applyNowButton: 'ಈಗಲೇ ಅನ್ವಯಿಸಿ',
      safetyRating: 'ಸುರಕ್ಷತಾ ರೇಟಿಂಗ್',
      outOf5Stars: '5 ನಕ್ಷತ್ರಗಳಲ್ಲಿ',
      via: 'ಮೂಲಕ',
      jobType: {
        professional: 'ವೃತ್ತಿಪರ',
        local: 'ಸ್ಥಳೀಯ / ಮನೆ-ಆಧಾರಿತ',
      },
      jobDescriptionForm: {
        title: 'AI ಉದ್ಯೋಗ ವಿವರಣೆ ಜನರೇಟರ್',
        description: 'ಉದ್ಯಮಿಗಳಿಗಾಗಿ: ವೃತ್ತಿಪರ ಉದ್ಯೋಗ ವಿವರಣೆಯನ್ನು ರಚಿಸಲು ಉದ್ಯೋಗ ಶೀರ್ಷಿಕೆ ಮತ್ತು ಕೀವರ್ಡ್‌ಗಳನ್ನು ನಮೂదಿಸಿ।',
        jobTitleLabel: 'ಹುದ್ದೆಯ ಶೀರ್ಷಿಕೆ',
        jobTitlePlaceholder: 'ಉದಾ., ಮಾಸ್ಟರ್ ಟೈಲರ್',
        keywordsLabel: 'ಕೀವರ್ಡ್‌ಗಳು',
        keywordsPlaceholder: 'ಉದಾ., ಕತ್ತರಿಸುವುದು, ಹೊಲಿಗೆ, ಮಾದರಿ ತಯಾರಿಕೆ, ತಂಡದ ಮೇಲ್ವಿಚಾರಣೆ',
        error: { missingFields: 'ದಯವಿಟ್ಟು ಉದ್ಯೋಗ ಶೀರ್ಷಿಕೆ ಮತ್ತು ಕೀವರ್ಡ್‌ಗಳನ್ನು ಒದಗಿಸಿ।', generationFailed: 'ಉದ್ಯೋಗ ವಿವರಣೆಯನ್ನು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ।' },
      },
      generateDescriptionButton: 'ವಿವರಣೆಯನ್ನು ರಚಿಸಿ',
      generatedJobDescription: { title: 'ರಚಿಸಲಾದ ಉದ್ಯೋಗ ವಿವರಣೆ' },
      familySafety: {
        title: 'ಕುಟುಂಬ ಸುರಕ್ಷತೆ ಸಿಂಕ್',
        description: 'ವಿಶ್ವಾಸಾರ್ಹ ಸಂಪರ್ಕಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಲೈವ್ ಸ್ಥಳ ಮತ್ತು ಕೆಲಸದ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳುವ ಮೂಲಕ ಕುಟುಂಬದ ವಿಶ್ವಾಸವನ್ನು ನಿರ್ಮಿಸಿ।',
        liveLocation: 'ಲೈವ್ ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
        shareSchedule: {
          label: 'ನನ್ನ ಕೆಲಸದ ವೇಳಾಪಟ್ಟಿಯನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
          description: 'ಮನಸ್ಸಿನ ಶಾಂತಿಗಾಗಿ ನಿಮ್ಮ ಕೆಲಸದ ಸಮಯವನ್ನು વૈકલ્પಿಕವಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ।'
        }
      },
      monitoring: {
        title: 'ಸುರಕ್ಷತಾ ಮಾನಿಟರಿಂಗ್',
        description: 'ಉದ್ಯೋಗಕ್ಕಾಗಿ ಪ್ರಯಾಣಿಸುವಾಗ ನಿಮ್ಮ ಭದ್ರತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ಲೈವ್ ಮಾನಿಟリಂಗ್ ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ।',
        enableMonitoring: 'ಮಾನಿಟರಿಂಗ್ ಸಕ್ರಿಯಗೊಳಿಸಿ',
        monitoringActive: 'ಮಾನಿਟরিಂಗ್ ಸಕ್ರಿಯ',
        sendAlertButton: 'ತುರ್ತು ಎಚ್ಚರಿಕೆ ಕಳುಹಿಸಿ',
        status: { title: 'ಸ್ಥಿತಿ: ಸುರಕ್ಷಿತ ಮತ್ತು ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ', description: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ({{lat}}, {{long}}) ಟ್ರ್ಯಾಕ್ ಮಾಡಲಾಗುತ್ತಿದೆ। ಅಸುರಕ್ಷಿತ ಪ್ರದೇಶಕ್ಕೆ ವಿಚಲನಗೊಂಡರೆ, ನಿಮ್ಮ ತುರ್ತು ಸಂಪರ್ಕಗಳಿಗೆ ಎಚ್ಚರಿಕೆ ನೀಡಲಾಗುತ್ತದೆ।' },
        enabled: { title: 'ಮಾನಿಟರಿಂಗ್ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ', description: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಈಗ ಸುರಕ್ಷಿತವಾಗಿ ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡಲಾಗುತ್ತಿದೆ।' },
        disabled: { title: 'ಮಾನಿਟরিಂಗ್ ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲಾಗಿದೆ', description: 'ಸ್ಥಳ ಟ್ರ್ಯಾಕಿಂಗ್ ಅನ್ನು ಆಫ್ ಮಾಡಲಾಗಿದೆ।' },
        error: { title: 'ಸ್ಥಳ ದೋಷ', unknown: 'ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪಡೆಯುವಾಗ ಅಜ್ಞಾತ ದೋಷ ಸಂಭವಿಸಿದೆ।', permissionDenied: 'ಈ ವೈಶಿಷ್ಟ্যವನ್ನು ಬಳಸಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಸ್ಥಳ ಪ್ರವೇಶವನ್ನು ಅನುಮತಿಸಿ।', unavailable: 'ನಿಮ್ಮ ಸ್ಥಳ ಮಾಹಿತಿ ಪ್ರಸ್ತುತ ಲಭ್ಯವಿಲ್ಲ।' },
      },
    },
    business: {
      generator: { title: 'AI ವ್ಯವಹಾರ ಯೋಜನೆ ಜನರೇಟರ್', description: 'ಸರಳ ಕಲ್ಪನೆಯನ್ನು ನಮೂదಿಸಿ, ಅದನ್ನು AI ನೊಂದಿಗೆ ವಿವರವಾದ ಪ್ರಾಂಪ್ಟ್‌ಗೆ ಪರಿಷ್ಕರಿಸಿ, ತದನಂತರ ಸಂಪೂರ್ಣ ವ್ಯವಹಾರ ಯೋಜನೆಯನ್ನು ರಚಿಸಿ।' },
      recorder: { recordIdea: 'ಕಲ್ಪನೆಯನ್ನು ರೆಕಾರ್ಡ್ ಮಾಡಿ', stop: 'ನಿಲ್ಲಿಸಿ', transcribing: 'ಲಿಪ್ಯಂತರ ಮಾಡಲಾಗುತ್ತಿದೆ...' },
      generatePromptButton: 'ಪ್ರಾಂಪ್ಟ್ ರಚಿಸಿ',
      ideaLabel: 'ನಿಮ್ಮ ವ್ಯವಹಾರ ಕಲ್ಪನೆ',
      ideaPlaceholder: "ಉದಾ., 'ಗ್ರಾಮೀಣ ಮಹಿಳೆಯರಿಂದ ಕೈಯಿಂದ ಮಾಡಿದ ಕರಕುಶಲ ವಸ್ತುಗಳನ್ನು ಮಾರಾಟ ಮಾಡಲು ಒಂದು ಅಪ್ಲಿಕೇಶನ್' ಅಥವಾ ಧ್ವನಿ ರೆಕಾರ್ಡರ್ ಬಳಸಿ।",
      ideaHelpText: 'ಸರಳ ಕಲ್ಪನೆಯೊಂದಿಗೆ ಪ್ರಾರಂಭಿಸಿ, ನಂತರ ಉತ್ತಮ ವಿಶ್ಲೇಷಣೆಗಾಗಿ AI ಗೆ ಅದನ್ನು ವಿಸ್ತರಿಸಲು "ಪ್ರಾಂಪ್ಟ್ ರಚಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ।',
      generatePlanButton: 'ವ್ಯವಹಾರ ಯೋಜನೆ ರಚಿಸಿ',
      generatedPlan: { title: 'AI-ರಚಿಸಿದ ವ್ಯವಹಾರ ಯೋಜನೆ', playAlt: 'ವ್ಯವಹಾರ ಯೋಜನೆ ಪ್ಲೇ ಮಾಡಿ' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'ఆర్థిక స్వాతంత్ర్య సాధనాలు',
        button: 'సాధనాన్ని ఉపయోగించండి',
        tools: {
          sipCalculator: {
            title: 'SIP కాలిక్యులేటర్',
            description: 'దీర్ఘకాలిక లక్ష్యాల కోసం మీ మ్యూచువల్ ఫండ్ పెట్టుబడులను ప్లాన్ చేసుకోండి.',
          },
          autoSaving: {
            title: 'పిగ్గీ బ్యాంక్ ఆటో-సేవింగ్',
            description: 'మీ పొదుపులను పెంచుకోవడానికి స్వయంచాలకంగా చిన్న మొత్తాలను ఆదా చేయండి.',
          },
          insurance: {
            title: 'భీమా అవగాహన',
            description: 'మీ కుటుంబం మరియు వ్యాపారాన్ని రక్షించడానికి భీమా గురించి తెలుసుకోండి.',
          },
          loanComparison: {
            title: 'రుణ పోలిక ఇంజిన్',
            description: 'వివిధ బ్యాంకులు మరియు NBFCల నుండి రుణ ఆఫర్లను పోల్చండి.',
          },
          emiPlanner: {
            title: 'EMI ప్లానర్',
            description: 'మీ నెలవారీ రుణ వాయిదాలను లెక్కించండి మరియు మీ బడ్జెట్‌ను ప్లాన్ చేసుకోండి.',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'ದಯವಿಟ್ಟು ವಿವರವಾದ ವ್ಯವಹಾರ ಕಲ್ಪನೆಯನ್ನು ಒದಗಿಸಿ (ಕನಿಷ್ಠ 20 ಅಕ್ಷರಗಳು).',
        planGenerationFailed: 'ವ್ಯವಹಾರ ಯೋಜನೆಯನ್ನು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        ideaTooShortForPrompt: { title: 'ಕಲ್ಪನೆ ತುಂಬಾ ಚಿಕ್ಕದಾಗಿದೆ', description: 'ದಯವಿಟ್ಟು ಮೊದಲು ಸಂಕ್ಷಿಪ್ತ ವ್ಯವಹಾರ ಕಲ್ಪನೆಯನ್ನು ನಮೂదಿಸಿ (ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು).' },
        ideaTooShortForBranding: 'ಬ್ರ್ಯಾಂಡಿಂಗ್ ರಚಿಸಲು ದಯವಿಟ್ಟು ಸಂಕ್ಷಿಪ್ತ ವ್ಯಾಪಾರ ಕಲ್ಪನೆಯನ್ನು (ಕನಿಷ್ಠ 10 ಅಕ್ಷರಗಳು) ಒದಗಿಸಿ.',
        brandingGenerationFailed: 'ಬ್ರ್ಯಾಂಡಿಂಗ್ ಸ್ವತ್ತುಗಳನ್ನು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        promptGenerationFailed: { title: 'ಪ್ರಾಂಪ್ಟ್ ರಚನೆ ವಿಫಲವಾಗಿದೆ', description: 'ಉತ್ತಮ ಪ್ರಾಂಪ್ಟ್ ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
        transcriptionFailed: { title: 'ಲಿಪ్యಂತರ ವಿಫಲವಾಗಿದೆ', description: 'ಆಡಿಯೊವನ್ನು ಲಿಪ్యಂತರ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
        microphoneError: { title: 'ಮೈಕ್ರೊಫೋನ್ ದೋಷ', description: 'ಮೈಕ್ರೊಫೋನ್ ಪ್ರವೇಶಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಅನುಮತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.' },
        playbackFailed: { title: 'ಪ್ಲೇಬ್ಯಾಕ್ ವಿಫಲವಾಗಿದೆ', description: 'ವ್ಯವಹಾರ ಯೋಜನೆಗಾಗಿ ಆಡಿಯೊವನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
      },
    },
    freelance: {
      title: 'ಮಹಿಳೆಯರಿಗೆ-ಮಾತ್ರ ಫ್ರೀಲ್ಯಾನ್ಸರ್ ಮಾರುಕಟ್ಟೆ',
      description: 'ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳನ್ನು ನೀಡಿ, ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಿ మరియు ಸುರಕ್ಷಿತ ಮತ್ತು ಬೆಂಬಲ ನೀಡುವ ಸಮುದಾಯದಲ್ಲಿ ದೂರದಿಂದಲೇ ಗಳಿಸಿ।',
      featuredFreelancers: {
        title: 'ವೈಶಿಷ್ಟ್ಯಗೊಳಿಸಿದ ಫ್ರೀಲ್ಯಾನ್ಸರ್‌ಗಳು',
        viewProfile: 'ಪ್ರೊಫೈಲ್ ವೀಕ್ಷಿಸಿ',
        rating: 'ರೇಟಿಂಗ್',
        reviews: 'ವಿಮರ್ಶೆಗಳು'
      },
      availableProjects: {
        title: 'ಲಭ್ಯವಿರುವ ಯೋಜನೆಗಳು',
        apply: 'ಅನ್ವಯಿಸು',
        budget: 'ಬಜೆಟ್'
      },
      createProfile: {
        title: 'ಫ್ರೀಲ್ಯಾನ್ಸರ್ ಆಗಿ',
        description: 'ನಿಮ್ಮ ಕೌશಲ್ಯಗಳನ್ನು ನೀಡಲು ಸಿದ್ಧರಿದ್ದೀರಾ? ಈಗಲೇ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ మరియు ಗ್ರಾಹಕರೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಲು ಪ್ರಾರಂಭಿಸಿ।',
        button: 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ರಚಿಸಿ'
      },
      profiles: {
        writer: { name: 'ಪ್ರಿಯಾ ಎಸ್.', skill: 'ವಿಷಯ ಬರಹಗಾರ್ತಿ' },
        designer: { name: 'ಅಂಜಲಿ ಕೆ.', skill: 'ಗ್ರಾಫಿಕ್ ಡಿಸೈನರ್' },
        cook: { name: 'ಸುನೀತಾ ಎಂ.', skill: 'ಮನೆ ಅಡುಗೆಗಾರ್ತಿ' }
      },
      projects: {
        logoDesign: {
          title: 'ಹೊಸ ಕೆಫೆಗಾಗಿ ಲೋಗೋ ವಿನ್ಯಾಸ',
          description: 'ಮುಂಬೈನಲ್ಲಿ ತೆರೆಯುತ್ತಿರುವ ನಮ್ಮ ಹೊಸ ಕೆಫೆಗಾಗಿ ಆಧುನಿಕ ಮತ್ತು ಸ್ನೇಹಪರ ಲೋಗೋ ಬೇಕಾಗಿದೆ। ಸೃಜನಶೀಲ ವಿನ್ಯಾಸಕರನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇವೆ।'
        },
        blogWriting: {
          title: 'ಆರോഗ്യ ವಿಷಯಗಳ ಮೇಲೆ ಬ್ಲಾಗ್ ಲೇಖನಗಳು',
          description: 'ಮಹಿಳೆಯರ ಆರೋಗ್ಯ ಮತ್ತು ಸ್ವಾಸ್ಥ್ಯದ ಮೇಲೆ 5 ಉತ್ತಮವಾಗಿ ಸಂಶೋಧಿಸಿದ ಬ್ಲಾಗ್ ಪೋస్ట్‌ಗಳನ್ನು (ಪ್ರತಿಯೊಂದೂ 800 ಪದಗಳು) ರಚಿಸಲು ಬರಹಗಾರರನ್ನು ಹುಡುಕುತ್ತಿದ್ದೇವೆ।'
        },
        translation: {
          title: 'ಒಂದು ಡಾಕ್ಯುಮೆಂಟ್ ಅನ್ನು ಇಂಗ್ಲಿಷ್‌ನಿಂದ ಹಿಂದಿಗೆ ಅನುವಾದಿಸಿ',
          description: 'ನಮ್ಮ ಅಪ್ಲಿಕೇಶನ್‌ಗಾಗಿ ಇಂಗ್ಲಿಷ್‌ನಿಂದ ಹಿಂದಿಗೆ ನಿಖರವಾಗಿ ಅನುವಾದಿಸಬೇಕಾದ 10-ಪುಟಗಳ ಬಳಕೆದಾರರ ಕೈಪಿಡಿ ನಮ್ಮಲ್ಲಿದೆ।'
        }
      }
    },
    settings: {
      title: 'ಅಪ್ಲಿಕೇಶನ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
      description: 'ನಿಮ್ಮ ಭಾಷೆ, ಅಧಿಸೂಚನೆ ಮತ್ತು ಥೀಮ್ ಆದ್ಯತೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ।',
      language: { label: 'ಭಾಷೆ', placeholder: 'ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ' },
      notifications: { label: 'ಪುಶ್ ಅಧಿಸੂਚನೆಗಳು', description: 'ಹೊಸ ಉದ್ಯೋಗಗಳು ಮತ್ತು ವೈಶಿಷ್ಟ্যಗಳ ಬಗ್ಗೆ ನವೀಕರಣಗಳನ್ನು ಸ್ವೀಕರಿಸಿ।' },
      darkMode: { label: 'ಡಾರ್ಕ್ ಮೋಡ್', description: 'ಬೆಳಕು ಮತ್ತು ಡಾರ್ಕ್ ಥೀಮ್‌ಗಳ ನಡುವೆ ಬದಲಿಸಿ।' },
    },
    assistant: {
      title: '24/7 AI ಸಹಾಯಕ',
      description: 'ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾರ್ಗದರ್ಶಿ। ನಿಮ್ಮ মাতৃभाषೆಯಲ್ಲಿ ನನಗೆ ಏನು ಬೇಕಾದರೂ ಕೇಳಿ।',
      open: 'AI ಸಹಾಯಕವನ್ನು ತೆರೆಯಿರಿ',
      selectLanguagePlaceholder: 'ಒಂದು ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
      inputPlaceholder: 'ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಟೈಪ್ ಮಾಡಿ...',
      error: 'ಕ್ಷಮಿಸಿ, ನಿಮ್ಮ ವಿನಂತಿಯನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು ನನಗೆ ಸಾಧ್ಯವಾಗಲಿಲ್ಲ। ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ।',
    },
    careerAdvisor: {
      title: 'AI ವೃತ್ತಿ ಸಲಹೆಗಾರ',
      description: 'ಎಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಬೇಕು ಎಂದು ತಿಳಿದಿಲ್ಲವೇ? ನಿಮ್ಮ ಕೌಶಲ್ಯ ಮತ್ತು ಆಸಕ್ತಿಗಳನ್ನು ನಮಗೆ ತಿಳಿಸಿ, ಮತ್ತು ನಮ್ಮ AI ನಿಮಗಾಗಿ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ವೃತ್ತಿ ಯೋಜನೆಯನ್ನು ರಚಿಸುತ್ತದೆ।',
      skillsLabel: 'ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳು',
      skillsPlaceholder: 'ಉದಾ., ಅಡುಗೆ, ಸ್ವಚ್ಛಗೊಳಿಸುವಿಕೆ, ಸ್ವಲ್ಪ ಓದಬಲ್ಲೆ',
      interestsLabel: 'ನಿಮ್ಮ ಆಸಕ್ತಿಗಳು',
      interestsPlaceholder: 'ಉದಾ., ಬಟ್ಟೆಗಳನ್ನು ತಯಾರಿಸುವುದು, ಜನರಿಗೆ ಸಹಾಯ ಮಾಡುವುದು, ವಾಹನ ಚಲಾಯಿಸುವುದು',
      button: 'ನನ್ನ ವೃತ್ತಿ ಯೋಜನೆ ಪಡೆಯಿರಿ',
      errors: {
        missingFields: 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕೌಶಲ್ಯ ಮತ್ತು ಆಸಕ್ತಿಗಳನ್ನು ನಮಗೆ ತಿಳಿಸಿ।',
        generationFailed: 'ವೃತ್ತಿ ಯೋಜನೆಯನ್ನು ರಚಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ। ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ।',
      },
      results: {
        jobSuggestions: {
          title: 'ಶಿಫಾರಸು ಮಾಡಲಾದ ಉದ್ಯೋಗ ಪಾತ್ರಗಳು',
          immediateFit: 'ತಕ್ಷಣದ ಹೊಂದಾಣಿಕೆ',
        },
        skillPlan: {
          title: 'ನಿಮ್ಮ ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ ಯೋಜನೆ',
          nextStep: 'ಉತ್ತమ ವೃತ್ತಿಜೀವನದತ್ತ ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆ',
        },
        futureCareers: {
          title: 'ನಿಮ್ಮ ಭವಿಷ್ಯದ ವೃತ್ತಿ ಮಾರ್ಗ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ಸಂದರ್ಶನ ಸಿಮ್ಯುಲೇಟರ್',
      description: 'ನಿಮ್ಮ ಮುಂದಿನ ಉದ್ಯೋಗ ಸಂದರ್ಶನಕ್ಕಾಗಿ ಅಭ್ಯಾಸ ಮಾಡಿ। ಪ್ರಾರಂಭಿಸಲು ಉದ್ಯೋಗ ಶೀರ್ಷಿಕೆಯನ್ನು ನಮೂదಿಸಿ।',
      jobTitleLabel: 'ಅಭ್ಯಾಸಕ್ಕಾಗಿ ಉದ್ಯೋಗ ಶೀರ್ಷಿಕೆ',
      jobTitlePlaceholder: 'ಉದಾ., "ರಿಯಾಕ್ಟ್ ಡೆವಲಪರ್" ಅಥವಾ "ಸ್ಟೋರ್ ಹೆಲ್ಪರ್"',
      button: 'ಅಭ್ಯಾಸ ಅಧಿವೇಶನವನ್ನು ಪ್ರಾರಂಭಿಸಿ',
      errors: {
        missingJobTitle: 'ಸಿಮ್ಯುಲೇಶನ್ ಪ್ರಾರಂಭಿಸಲು ದಯವಿಟ್ಟು ಉದ್ಯೋಗ ಶೀರ್ಷಿಕೆಯನ್ನು ನಮೂದಿಸಿ।',
        generationFailed: 'ಸಂದರ್ಶನ ಅಧಿವೇಶನವನ್ನು ರಚಿಸಲು ವಿಫಲವಾಗಿದೆ। ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ।',
      },
      results: {
        title: 'ನಿಮ್ಮ ಸಂದರ್ಶನ ಅಭ್ಯಾಸ ಅಧಿವೇಶನ',
        description: 'ತಯಾರಿಗಾಗಿ ಕೆಳಗಿನ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಮಾದರಿ ಉತ್ತರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ।',
        questionsTitle: 'ಸಂದರ್ಶನ ಪ್ರಶ್ನೆಗಳು',
        modelAnswer: 'ಮಾದರಿ ಉತ್ತರ',
        prepTipsTitle: 'ತಯಾರಿ ಸಲಹೆಗಳು',
        confidenceTipsTitle: 'ಆತ್ಮವಿಶ್ವಾಸ ಸಲಹೆಗಳು',
      },
    },
  },
  ml: {
    common: { generating: 'സൃഷ്ടിക്കുന്നു...', language: 'ഭാഷ', learnMore: 'കൂടുതലറിയുക', error: 'പിശക്' },
    header: { settings: 'ക്രമീകരണങ്ങൾ' },
    footer: { copyright: 'അധികാരപ്പെടുത്തുന്നതിനായി നിർമ്മിച്ചത്. © {{year}} ഹേർ കണക്ട്. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.' },
    tabs: { overview: 'അവലോകനം', employment: 'തൊഴിൽ', business: 'ബിസിനസ്', freelance: 'ഫ്രീലാൻസ്', settings: 'ക്രമീകരണങ്ങൾ' },
    dashboard: {
      welcomeTitle: 'ഹേർ കണക്ടിലേക്ക് സ്വാഗതം',
      welcomeSubtitle: 'ഇന്ത്യൻ സ്ത്രീകൾക്ക് സുരക്ഷിതമായ ജോലികൾ കണ്ടെത്താനും, ബിസിനസുകൾ ആരംഭിക്കാനും, നിരന്തരമായ മാർഗ്ഗനിർദ്ദേശവും സംരക്ഷണവും നേടാനും അധികാരം നൽകുന്ന ഒരു സമ്പൂർണ്ണ പരിസ്ഥിതി വ്യവസ്ഥ।',
    },
    overview: {
      careerPath: {
        title: 'AI കരിയർ പാത',
        description: 'ഞങ്ങളുടെ AI-ൽ നിന്ന് ഒരു വ്യക്തിഗത കരിയർ പ്ലാൻ നേടുക, അത് നിങ്ങൾക്കായി മാത്രം ജോലികളും കഴിവുകളും നിർദ്ദേശിക്കുന്നു।',
      },
      jobOpportunities: { title: 'തൊഴിലവസരങ്ങൾ', description: 'AI- പവർ ചെയ്യുന്ന പൊരുത്തപ്പെടുത്തൽ വഴി വിദ്യാസമ്പന്നരും വിദ്യാഭ്യാസമില്ലാത്തവരുമായ സ്ത്രീകൾക്കായി പരിശോധിച്ച ജോലികൾ ആക്സസ് ചെയ്യുക।' },
      businessAndEntrepreneurship: { title: 'ബിസിനസും സംരംഭകത്വവും', description: 'നിങ്ങളുടെ ബിസിനസ്സ് ആശയങ്ങളിൽ AI ഫീഡ്‌ബാക്ക് നേടുകയും ഫണ്ടിംഗിലും വിഭവങ്ങളിലും മാർഗ്ഗനിർദ്ദേശം നേടുകയും ചെയ്യുക।' },
      unmatchedSafety: { title: 'സമാനതകളില്ലാത്ത സുരക്ഷ', description: 'സുരക്ഷാ-പരിശോധിച്ച ജോലികൾ, തത്സമയ ലൊക്കേഷൻ ട്രാക്കിംഗ്, തത്സമയ അലേർട്ടുകൾ എന്നിവ ഉപയോഗിച്ച് ആത്മവിശ്വാസത്തോടെ പ്രവർത്തിക്കുക।' },
      fundingAssistance: { title: 'സാമ്പത്തിക സഹായം', description: 'AI- പവർ ചെയ്യുന്ന മാർഗ്ഗനിർദ്ദേശത്തോടെ സർക്കാർ പദ്ധതികൾ, ബാങ്ക് വായ്പകൾ, ഫിൻടെക് ഓപ്ഷനുകൾ എന്നിവ പര്യവേക്ഷണം ചെയ്യുക।' },
      aiAssistant: { title: 'AI അസിസ്റ്റന്റ്', description: 'നിങ്ങളുടെ എല്ലാ ചോദ്യങ്ങൾക്കും 24 ഇന്ത്യൻ ഭാഷകളിൽ ലഭ്യമായ നിങ്ങളുടെ 24/7 വ്യക്തിഗത ഗൈഡ്।' },
      safetyMonitoring: { title: 'സുരക്ഷാ നിരീക്ഷണം', description: 'ജോലിക്കായി യാത്ര ചെയ്യുമ്പോൾ നിങ്ങളുടെ സുരക്ഷ ഉറപ്പാക്കാൻ സുരक्षित ലൊക്കേഷൻ ട്രാക്കിംഗ് സംവിധാനം।' },
      appSettings: { title: 'ആപ്പ് ക്രമീകരണങ്ങൾ', description: 'നിങ്ങളുടെ ഭാഷ, അറിയിപ്പുകൾ, മറ്റ് ആപ്ലിക്കേഷൻ മുൻഗണനകൾ എന്നിവ ഇഷ്ടാനുസൃതമാക്കുക।' },
      freelance: { title: 'ഫ്രീലാൻസ് മാർക്കറ്റ്പ്ലേസ്', description: 'സുരക്ഷിതവും സ്ത്രീകൾക്ക് മാത്രമുള്ളതുമായ ഒരു പ്ലാറ്റ്‌ഫോമിൽ നിങ്ങളുടെ സേവനങ്ങൾ വാഗ്ദാനം ചെയ്യുക, പ്രോജക്റ്റുകൾ കണ്ടെത്തുക, വിദൂരമായി സമ്പാദിക്കുക।' }
    },
    employment: {
      professionalJobsTitle: 'ശുപാർശ ചെയ്യുന്ന പ്രൊഫഷണൽ റോളുകൾ',
      localJobsTitle: 'അടുത്തുള്ള ഹോം-ബേസ്ഡ് അവസരങ്ങൾ',
      applyNowButton: 'ഇപ്പോൾ അപേക്ഷിക്കുക',
      safetyRating: 'സുരക്ഷാ റേറ്റിംഗ്',
      outOf5Stars: '5 നക്ഷത്രങ്ങളിൽ',
      via: 'വഴി',
      jobType: {
        professional: 'പ്രൊഫഷണൽ',
        local: 'പ്രാദേശിക / ഹോം-ബേസ്ഡ്',
      },
      jobDescriptionForm: {
        title: 'AI ജോലി വിവരണം ജനറേറ്റർ',
        description: 'സംരംഭകർക്കായി: ഒരു പ്രൊഫഷണൽ ജോലി വിവരണം സൃഷ്ടിക്കാൻ ഒരു ജോലിയുടെ തലക്കെട്ടും കീവേഡുകളും നൽകുക।',
        jobTitleLabel: 'തസ്തികയുടെ പേര്',
        jobTitlePlaceholder: 'ഉദാ., മാസ്റ്റർ ടൈലർ',
        keywordsLabel: 'കീവേഡുകൾ',
        keywordsPlaceholder: 'ഉദാ., കട്ടിംഗ്, സ്റ്റിച്ചിംഗ്, പാറ്റേൺ നിർമ്മാണം, ടീം മേൽനോട്ടം',
        error: { missingFields: 'ദയവായി ജോലിയുടെ തലക്കെട്ടും കീവേഡുകളും നൽകുക।', generationFailed: 'ജോലി വിവരണം സൃഷ്ടിക്കുന്നതിൽ പരാജയപ്പെട്ടു. ദയവായി വീണ്ടും ശ്രമിക്കുക।' },
      },
      generateDescriptionButton: 'വിവരണം സൃഷ്ടിക്കുക',
      generatedJobDescription: { title: 'സൃഷ്ടിച്ച ജോലി വിവരണം' },
      familySafety: {
        title: 'കുടുംബ സുരക്ഷാ സിങ്ക്',
        description: 'വിശ്വസ്തരായ കോൺടാക്റ്റുകളുമായി നിങ്ങളുടെ തത്സമയ ലൊക്കേഷനും വർക്ക് ഷെഡ്യൂളും പങ്കിട്ട് കുടുംബ വിശ്വാസം വളർത്തുക।',
        liveLocation: 'തത്സമയ ലൊക്കേഷൻ പങ്കിടുക',
        shareSchedule: {
          label: 'എൻ്റെ വർക്ക് ഷെഡ്യൂൾ പങ്കിടുക',
          description: 'മനഃശാന്തിക്കായി നിങ്ങളുടെ ജോലി സമയം ഓപ്ഷണലായി പങ്കിടുക।'
        }
      },
      monitoring: {
        title: 'സുരക്ഷാ നിരീക്ഷണം',
        description: 'ജോലിക്കായി യാത്ര ചെയ്യുമ്പോൾ നിങ്ങളുടെ സുരക്ഷ ഉറപ്പാക്കാൻ തത്സമയ നിരീക്ഷണം പ്രവർത്തനക്ഷമമാക്കുക।',
        enableMonitoring: 'നിരീക്ഷണം പ്രവർത്തനക്ഷമമാക്കുക',
        monitoringActive: 'നിരീക്ഷണം സജീവം',
        sendAlertButton: 'അടിയന്തര മുന്നറിയിപ്പ് അയയ്ക്കുക',
        status: { title: 'നില: സുരക്ഷിതവും നിരീക്ഷണത്തിലും', description: 'നിങ്ങളുടെ സ്ഥാനം ({{lat}}, {{long}}) ട്രാക്ക് ചെയ്യുന്നു। സുരക്ഷിതമല്ലാത്ത ഒരു പ്രദേശത്തേക്ക് വ്യതിചലിച്ചാൽ, നിങ്ങളുടെ അടിയന്തര കോൺടാക്റ്റുകളെ അറിയിക്കും।' },
        enabled: { title: 'നിരീക്ഷണം പ്രവർത്തനക്ഷമമാക്കി', description: 'നിങ്ങളുടെ സ്ഥാനം ഇപ്പോൾ സുരക്ഷിതമായി നിരീക്ഷിക്കപ്പെടുന്നു।' },
        disabled: { title: 'നിരീക്ഷണം പ്രവർത്തനരഹിതമാക്കി', description: 'ലൊക്കേഷൻ ട്രാക്കിംഗ് ഓഫാക്കിയിരിക്കുന്നു।' },
        error: { title: 'ലൊക്കേഷൻ പിശക്', unknown: 'നിങ്ങളുടെ ലൊക്കേഷൻ ലഭിക്കുന്നതിൽ ഒരു അജ്ഞാത പിശക് സംഭവിച്ചു।', permissionDenied: 'ഈ സവിശേഷത ഉപയോഗിക്കുന്നതിന് ദയവായി നിങ്ങളുടെ ബ്രൗസർ ക്രമീകരണങ്ങളിൽ ലൊക്കേഷൻ അനുമതി അനുവദിക്കുക।', unavailable: 'നിങ്ങളുടെ ലൊക്കേഷൻ വിവരങ്ങൾ നിലവിൽ ലഭ്യമല്ല।' },
      },
    },
    business: {
      generator: { title: 'AI ബിസിനസ് പ്ലാൻ ജനറേറ്റർ', description: 'ഒരു ലളിതമായ ആശയം നൽകുക, അത് AI ഉപയോഗിച്ച് ഒരു വിശദമായ പ്രോംപ്റ്റിലേക്ക് പരിഷ്കരിക്കുക, തുടർന്ന് ഒരു പൂർണ്ണ ബിസിനസ് പ്ലാൻ സൃഷ്ടിക്കുക।' },
      recorder: { recordIdea: 'ആശയം റെക്കോർഡ് ചെയ്യുക', stop: 'നിർത്തുക', transcribing: 'ട്രാൻസ്ക്രൈബ് ചെയ്യുന്നു...' },
      generatePromptButton: 'പ്രോംപ്റ്റ് സൃഷ്ടിക്കുക',
      ideaLabel: 'നിങ്ങളുടെ ബിസിനസ്സ് ആശയം',
      ideaPlaceholder: "ഉദാ., 'ഗ്രാമീണ സ്ത്രീകൾ കൈകൊണ്ട് നിർമ്മിച്ച കരകൗಶല വസ്തുക്കൾ വിൽക്കുന്നതിനുള്ള ഒരു ആപ്പ്' അല്ലെങ്കിൽ വോയിസ് റെക്കോർഡർ ഉപയോഗിക്കുക।",
      ideaHelpText: 'ഒരു ലളിതമായ ആശയം ഉപയോഗിച്ച് ആരംഭിക്കുക, തുടർന്ന് മികച്ച വിശകലനത്തിനായി AI-യെ വികസിപ്പിക്കാൻ അനുവദിക്കുന്നതിന് "പ്രോംപ്റ്റ് സൃഷ്‌ടിക്കുക" ക്ലിക്കുചെയ്യുക।',
      generatePlanButton: 'ബിസിനസ് പ്ലാൻ സൃഷ്ടിക്കുക',
      generatedPlan: { title: 'AI-സൃഷ്ടിച്ച ബിസിനസ് പ്ലാൻ', playAlt: 'ബിസിനസ് പ്ലാൻ പ്ലേ ചെയ്യുക' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'സാമ്പത്തിക സ്വാതന്ത്ര്യത്തിനുള്ള ഉപകരണങ്ങൾ',
        button: 'ഉപകരണം ഉപയോഗിക്കുക',
        tools: {
          sipCalculator: {
            title: 'SIP കാൽക്കുലേറ്റർ',
            description: 'ദീർഘകാല ലക്ഷ്യങ്ങൾക്കായി നിങ്ങളുടെ മ്യൂച്വൽ ഫണ്ട് നിക്ഷേപങ്ങൾ ആസൂത്രണം ചെയ്യുക.',
          },
          autoSaving: {
            title: 'പിഗ്ഗി ബാങ്ക് ഓട്ടോ-സേവിംഗ്',
            description: 'നിങ്ങളുടെ സമ്പാദ്യം വർദ്ധിപ്പിക്കുന്നതിന് സ്വയമേവ ചെറിയ തുകകൾ ലാഭിക്കുക.',
          },
          insurance: {
            title: 'ഇൻഷുറൻസ് അവബോധം',
            description: 'നിങ്ങളുടെ കുടുംബത്തെയും ബിസിനസ്സിനെയും സംരക്ഷിക്കുന്നതിന് ഇൻഷുറൻസിനെക്കുറിച്ച് പഠിക്കുക.',
          },
          loanComparison: {
            title: 'വായ്പാ താരതമ്യ എഞ്ചിൻ',
            description: 'വിവിധ ബാങ്കുകളിൽ നിന്നും NBFC-കളിൽ നിന്നുമുള്ള വായ്പാ ഓഫറുകൾ താരതമ്യം ചെയ്യുക.',
          },
          emiPlanner: {
            title: 'EMI പ്ലാനർ',
            description: 'നിങ്ങളുടെ പ്രതിമാസ വായ്പാ ഗഡുക്കൾ കണക്കാക്കുകയും നിങ്ങളുടെ ബജറ്റ് ആസൂത്രണം ചെയ്യുകയും ചെയ്യുക.',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'ദയവായി ഒരു വിശദമായ ബിസിനസ്സ് ആശയം നൽകുക (കുറഞ്ഞത് 20 പ്രതീകങ്ങൾ).',
        planGenerationFailed: 'ബിസിനസ് പ്ലാൻ സൃഷ്ടിക്കുന്നതിൽ പരാജയപ്പെട്ടു. ദയവായി വീണ്ടും ശ്രമിക്കുക.',
        ideaTooShortForPrompt: { title: 'ആശയം വളരെ ചെറുതാണ്', description: 'ദയവായി ആദ്യം ഒരു സംക്ഷിപ്ത ബിസിനസ്സ് ആശയം നൽകുക (കുറഞ്ഞത് 10 പ്രതീകങ്ങൾ).' },
        ideaTooShortForBranding: 'ബ്രാൻഡിംഗ് സൃഷ്ടിക്കാൻ ദയവായി ഒരു സംക്ഷിപ്ത ബിസിനസ്സ് ആശയം (കുറഞ്ഞത് 10 പ്രതീകങ്ങൾ) നൽകുക.',
        brandingGenerationFailed: 'ബ്രാൻഡിംഗ് അസറ്റുകൾ സൃഷ്ടിക്കുന്നതിൽ പരാജയപ്പെട്ടു. ദയവായി വീണ്ടും ശ്രമിക്കുക.',
        promptGenerationFailed: { title: 'പ്രോംപ്റ്റ് സൃഷ്ടിക്കൽ പരാജയപ്പെട്ടു', description: 'ഒരു മികച്ച പ്രോംപ്റ്റ് സൃഷ്ടിക്കാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.' },
        transcriptionFailed: { title: 'ട്രാൻസ്ക്രിപ്ഷൻ പരാജയപ്പെട്ടു', description: 'ഓഡിയോ ട്രാൻസ്ക്രൈബ് ചെയ്യാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.' },
        microphoneError: { title: 'മൈക്രോഫോൺ പിശക്', description: 'മൈക്രോഫോൺ ആക്സസ് ചെയ്യാൻ കഴിഞ്ഞില്ല. ദയവായി അനുമതികൾ പരിശോധിക്കുക.' },
        playbackFailed: { title: 'പ്ലേബാക്ക് പരാജയപ്പെട്ടു', description: 'ബിസിനസ് പ്ലാനിനായി ഓഡിയോ സൃഷ്ടിക്കാൻ കഴിഞ്ഞില്ല. ദയവായി വീണ്ടും ശ്രമിക്കുക.' },
      },
    },
    freelance: {
      title: 'സ്ത്രീകൾക്ക് മാത്രമുള്ള ഫ്രീലാൻസർ മാർക്കറ്റ്പ്ലേസ്',
      description: 'ഒരു സുരക്ഷിതവും സഹായകവുമായ കമ്മ്യൂണിറ്റിയിൽ നിങ്ങളുടെ കഴിവുകൾ വാഗ്ദാനം ചെയ്യുക, പ്രോജക്റ്റുകൾ കണ്ടെത്തുക, വിദൂരമായി സമ്പാദിക്കുക।',
      featuredFreelancers: {
        title: 'തിരഞ്ഞെടുത്ത ഫ്രീലാൻസർമാർ',
        viewProfile: 'പ്രൊഫൈൽ കാണുക',
        rating: 'റേറ്റിംഗ്',
        reviews: 'അവലോകനങ്ങൾ'
      },
      availableProjects: {
        title: 'ലഭ്യമായ പ്രോജക്റ്റുകൾ',
        apply: 'അപേക്ഷിക്കുക',
        budget: 'ബജറ്റ്'
      },
      createProfile: {
        title: 'ഒരു ഫ്രീലാൻസർ ആകുക',
        description: 'നിങ്ങളുടെ കഴിവുകൾ വാഗ്ദാനം ചെയ്യാൻ തയ്യാറാണോ? ഇപ്പോൾ നിങ്ങളുടെ പ്രൊഫൈൽ സൃഷ്ടിച്ച് ಕ್ಲയിന്റുകളുമായി ബന്ധപ്പെടാൻ ആരംഭിക്കുക।',
        button: 'നിങ്ങളുടെ പ്രൊഫൈൽ സൃഷ്ടിക്കുക'
      },
      profiles: {
        writer: { name: 'പ്രിയ എസ്.', skill: 'കണ്ടന്റ് റൈറ്റർ' },
        designer: { name: 'അഞ്ജലി കെ.', skill: 'ഗ്രാഫിക് ഡിസൈനർ' },
        cook: { name: 'സുനിത എം.', skill: 'ഹോം കുക്ക്' }
      },
      projects: {
        logoDesign: {
          title: 'ഒരു പുതിയ കഫേയ്ക്കുള്ള ലോഗോ ഡിസൈൻ',
          description: 'മുംബൈയിൽ തുറക്കുന്ന ഞങ്ങളുടെ പുതിയ കഫേയ്ക്ക് ഒരു ആധുനികവും സൗഹൃദപരവുമായ ലോഗോ ആവശ്യമാണ്। ഒരു ക്രിയേറ്റീവ് ഡിസൈനറെ തിരയുന്നു।'
        },
        blogWriting: {
          title: 'ആരോഗ്യ വിഷയങ്ങളിൽ ബ്ലോഗ് ലേഖനങ്ങൾ',
          description: 'സ്ത്രീകളുടെ ആരോഗ്യത്തിലും സൗഖ്യത്തിലും 5 നന്നായി ഗവേഷണം ചെയ്ത ബ്ലോഗ് പോസ്റ്റുകൾ (ഓരോന്നും 800 വാക്കുകൾ) എഴുതാൻ ഒരു എഴുത്തുകാരനെ തിരയുന്നു।'
        },
        translation: {
          title: 'ഒരു പ്രമാണം ഇംഗ്ലീഷിൽ നിന്ന് ഹിന്ദിയിലേക്ക് വിവർത്തനം ചെയ്യുക',
          description: 'ഞങ്ങളുടെ ആപ്പിനായി ഇംഗ്ലീഷിൽ നിന്ന് ഹിന്ദിയിലേക്ക് കൃത്യമായി വിവർത്തനം ചെയ്യേണ്ട 10 പേജുള്ള ഒരു ഉപയോക്തൃ മാനുവൽ ഞങ്ങളുടെ പക്കലുണ്ട്।'
        }
      }
    },
    settings: {
      title: 'ആപ്ലിക്കേഷൻ ക്രമീകരണങ്ങൾ',
      description: 'നിങ്ങളുടെ ഭാഷ, അറിയിപ്പ്, തീം മുൻഗണനകൾ എന്നിവ നിയന്ത്രിക്കുക।',
      language: { label: 'ഭാഷ', placeholder: 'ഭാഷ തിരഞ്ഞെടുക്കുക' },
      notifications: { label: 'പുഷ് അറിയിപ്പുകൾ', description: 'പുതിയ ജോലികളെയും സവിശേഷതകളെയും കുറിച്ചുള്ള അപ്‌ഡേറ്റുകൾ സ്വീകരിക്കുക।' },
      darkMode: { label: 'ഇരുണ്ട മോഡ്', description: 'ലൈറ്റും ഇരുണ്ട തീമുകളും തമ്മിൽ മാറുക।' },
    },
    assistant: {
      title: '24/7 AI അസിസ്റ്റന്റ്',
      description: 'നിങ്ങളുടെ സ്വകാര്യ ഗൈഡ്। നിങ്ങളുടെ মাতৃभाषೆಯಲ್ಲಿ എന്നോട് എന്തും ചോദിക്കൂ।',
      open: 'AI അസിസ്റ്റന്റ് തുറക്കുക',
      selectLanguagePlaceholder: 'ഒരു ഭാഷ തിരഞ്ഞെടുക്കുക',
      inputPlaceholder: 'നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...',
      error: 'ക്ഷമിക്കണം, എനിക്ക് നിങ്ങളുടെ അഭ്യർത്ഥന പ്രോസസ്സ് ചെയ്യാൻ കഴിഞ്ഞില്ല। ദയവായി വീണ്ടും ശ്രമിക്കുക।',
    },
    careerAdvisor: {
      title: 'AI കരിയർ ഉപദേശകൻ',
      description: 'എവിടെ തുടങ്ങണമെന്ന് അറിയില്ലേ? നിങ്ങളുടെ കഴിവും താൽപ്പര്യങ്ങളും ഞങ്ങളോട് പറയൂ, ഞങ്ങളുടെ AI നിങ്ങൾക്കായി ഒരു വ്യക്തിഗത കരിയർ പ്ലാൻ ഉണ്ടാക്കും।',
      skillsLabel: 'നിങ്ങളുടെ കഴിവുകൾ',
      skillsPlaceholder: 'ഉദാ., പാചകം, വൃത്തിയാക്കൽ, അല്പം വായിക്കാൻ അറിയാം',
      interestsLabel: 'നിങ്ങളുടെ താൽപ്പര്യങ്ങൾ',
      interestsPlaceholder: 'ഉദാ., വസ്ത്രങ്ങൾ ഉണ്ടാക്കൽ, ആളുകളെ സഹായിക്കൽ, ഡ്രൈവിംഗ്',
      button: 'എൻ്റെ കരിയർ പ്ലാൻ നേടുക',
      errors: {
        missingFields: 'ദയവായി നിങ്ങളുടെ കഴിവും താൽപ്പര്യങ്ങളും ഞങ്ങളോട് പറയുക।',
        generationFailed: 'കരിയർ പ്ലാൻ ഉണ്ടാക്കാൻ കഴിഞ്ഞില്ല। ദയവായി പിന്നീട് വീണ്ടും ശ്രമിക്കുക।',
      },
      results: {
        jobSuggestions: {
          title: 'ശുപാർശ ചെയ്യുന്ന ജോലി റോളുകൾ',
          immediateFit: 'ഉടനടി അനുയോജ്യം',
        },
        skillPlan: {
          title: 'നിങ്ങളുടെ നൈപുണ്യ വികസന പദ്ധതി',
          nextStep: 'ഒരു മികച്ച കരിയറിലേക്കുള്ള നിങ്ങളുടെ അടുത്ത ചുവട്',
        },
        futureCareers: {
          title: 'നിങ്ങളുടെ ഭാവി കരിയർ പാത',
        },
      },
    },
    interviewSimulator: {
      title: 'AI അഭിമുഖ സിമുലേറ്റർ',
      description: 'നിങ്ങളുടെ അടുത്ത തൊഴിൽ അഭിമുഖത്തിനായി പരിശീലിക്കുക। ആരംഭിക്കുന്നതിന് ഒരു തൊഴിൽ ശീർഷകം നൽകുക।',
      jobTitleLabel: 'പരിശീലനത്തിനുള്ള തൊഴിൽ ശീർഷകം',
      jobTitlePlaceholder: 'ഉദാ., "റിയാക്റ്റ് ഡെവലപ്പർ" അല്ലെങ്കിൽ "സ്റ്റോർ ഹെൽപ്പർ"',
      button: 'പരിശീലന സെഷൻ ആരംഭിക്കുക',
      errors: {
        missingJobTitle: 'സിമുലേഷൻ ആരംഭിക്കുന്നതിന് ദയവായി ഒരു തൊഴിൽ ശീർഷകം നൽകുക।',
        generationFailed: 'അഭിമുഖ സെഷൻ സൃഷ്ടിക്കുന്നതിൽ പരാജയപ്പെട്ടു। ദയവായി വീണ്ടും ശ്രമിക്കുക।',
      },
      results: {
        title: 'നിങ്ങളുടെ അഭിമുഖ പരിശീലന സെഷൻ',
        description: 'തയ്യാറെടുപ്പിനായി താഴെയുള്ള ചോദ്യങ്ങളും മാതൃകാ ഉത്തരങ്ങളും അവലോകനം ചെയ്യുക।',
        questionsTitle: 'അഭിമുഖ ചോദ്യങ്ങൾ',
        modelAnswer: 'മാതൃകാ ഉത്തരം',
        prepTipsTitle: 'തയ്യാറെടുപ്പ് നുറുങ്ങുകൾ',
        confidenceTipsTitle: 'ആത്മവിശ്വാസ നുറുങ്ങുകൾ',
      },
    },
  },
  mni: {
    common: { generating: 'শেমজিনবগী থবক চত্থরি...', language: 'লোল', learnMore: 'খঙহনবীয়ু', error: 'অশোইবা' },
    header: { settings: 'সেটিংস' },
    footer: { copyright: 'পঙ্গল পীনবগীদমক শেমখিবা। © {{year}} হর কানেক্ট। হকশিং পুম্নমক লৌশিনজরে।' },
    tabs: { overview: 'অৱলোকন', employment: 'থবক', business: 'সিনফম', freelance: 'ফ্রীলেন্স', settings: 'সেটিংস' },
    dashboard: {
      welcomeTitle: 'হর কানেক্টতা তরাম্না ওকচরি',
      welcomeSubtitle: 'ভারতকী নুপীশিংদা অশোই-অঙাম থোকতনবা থবক থিবা, সিনফম হৌদোকপা অমসুং লেপ্তনা লমজিং-লমতাক অমদি ঙাকশেল ফংনবগীদমক পাঙ্গল পীনবা অপুনবা ইকোসিস্টেম অমা।',
    },
    overview: {
      careerPath: {
        title: 'AI কেরিয়র পথ',
        description: 'ঐখোয়গী AI-দগী ব্যক্তিগত কেরিয়র প্লান অমা ফংবীয়ু, মসিনা নহাক্কীদমক খক্তা থবকশিং অমসুং স্কিলশিং സജেশন তৌই।',
      },
      jobOpportunities: { title: 'থবককী খুদোংচাবা', description: 'AI-না চান্নহনবগী মতেংনা লাইরিক হেইরবী অমদি হৈতবী নুপীশিংগীদমক ওন্থোকপা য়াবা থবকশিং ফংবীয়ু।' },
      businessAndEntrepreneurship: { title: 'সিনফম অমসুং উদ্যমিতা', description: 'নহাক্কী সিনফমগী ৱাখল্লোনশিংদা AI-গী পাউতাক ফংবীয়ু অমsuং শেনফম অমদি রিসোর্সশিংগীদমক লমজিং-লমতাক ফংবীয়ু।' },
      unmatchedSafety: { title: 'মান্নবা লৈতবা অশোই-অঙাম থোকশেল', description: 'অশোই-অঙাম থোকשেলগীদমক ওন্থোকপা থবকশিং, লাইভ মফম ট্রেকিং অমসুং মতমগা চান্ননা ৱা ফংহনবগা লোইননা থাজবগা লোইননা থবক তৌবীয়ু।' },
      fundingAssistance: { title: 'শেনফমগী মতেং', description: 'AI-না লমজিংবা মতেংগা লোইননা সরকারী স্কিমশিং, বেঙ্ক লোনশিং অমসুং ফিনটেক খুদোংচাবশিং থিদুনা থিজবীয়ু।' },
      aiAssistant: { title: 'AI মতেং পাংবী', description: 'নহাক্কী পুং ২৪/৭ ব্যক্তিগত লমজিংবী, নহাক্কী ৱাহংশিং পুম্নমক্কীদমক ভারতকী লোল ২৪দা ফংই।' },
      safetyMonitoring: { title: 'অশোই-অঙam থোকשেল নিংশিংবা', description: 'নহাক থবক্কীদমক চৎপদা নহাক্কী অশোই-অঙam থোকשেল ফংনবগীদমক সেক্যুর মফম ট্রেকিং সিস্টেম।' },
      appSettings: { title: 'অ্যাপ সেটিংস', description: 'নহাক্কী লোল, নোটিফিকেশনশিং অমসুং অতোপ্পা এপ্লিকেশন অপাম্বশিং কাস্টমাইজ তৌবীয়ু।' },
      freelance: { title: 'ফ্রীলেন্স মার্কেটপ্লেস', description: 'নহাক্কী সর্বিসশিং পীবীয়ু, প্রোজেক্টশিং থিবীয়ু, অমসুং অশোই-অঙam থোকতনবা, নুপী-খক্তা ওইবা প্লেটফর্ম অমদা অরাপ্পদগী শেন তানবীয়ু।' }
    },
    employment: {
      professionalJobsTitle: 'সজেশন তৌরকপা পেসাদারি রোলশিং',
      localJobsTitle: 'নাকনবা য়ুম-ভিত্তিক খুদোংচাবশিং',
      applyNowButton: 'হৌজিক এপ্লাই তৌ',
      safetyRating: 'অশোই-অঙam থোকשেল রেটিং',
      outOf5Stars: 'ষ্টার ৫দগী',
      via: 'খুৎথাংদা',
      jobType: {
        professional: 'পেসাদারি',
        local: 'স্থানীয় / য়ুম-ভিত্তিক',
      },
      jobDescriptionForm: {
        title: 'AI থবককী বিবরন শেম্বা',
        description: 'উদ্যমীশিংগীদমক: প্রোফেশনাল থবককী বিবরন শেম্নবগীদমক থবককী টাইটেল অমসুং কীওয়ার্ডশিং ইন্টর তৌবীয়ু।',
        jobTitleLabel: 'থবককী টাইটেল',
        jobTitlePlaceholder: 'খু., মাস্টার টেইলর',
        keywordsLabel: 'কীওয়ার্ডশিং',
        keywordsPlaceholder: 'খু., ককপা, খুৎশা, প্যাটার্ন শেম্বা, টিম সুপারভিশন',
        error: { missingFields: 'থবককী টাইটেল অমসুং কীওয়ার্ডশিং অনী মার্ক পীবা হায়জরি।', generationFailed: 'থবককী বিবরন শেমখিবদা মায় পাকত্রে। অমুক হন্না হোৎনবীয়ু।' },
      },
      generateDescriptionButton: 'বিবরন শেমু',
      generatedJobDescription: { title: 'שেমজিনখিবা থবককী বিবরন' },
      familySafety: {
        title: 'ইমুংগী অশোই-অঙam থোকשেল সিঙ্ক',
        description: 'থাজনীংঙাই ওইবা কন্টাক্টশিংগা লোইননা নহাক্কী লাইভ মফম অমসুং থবককী মতম শিয়র তৌদুনা ইমুংগী থাজবা শেমগৎলু।',
        liveLocation: 'লাইভ মফম শিয়র তৌ',
        shareSchedule: {
          label: 'ঐগী থবককী মতম শিয়র তৌ',
          description: 'ৱাখল নুংঙাইনবা নহাক্কী থবককী পুংশিং অপশনাল ওইনা শিয়র তৌবীয়ু।'
        }
      },
      monitoring: {
        title: 'অশোই-অঙam থোকשেল নিংশিংবা',
        description: 'থবক্কীদমক চৎপদা নহাক্কী অশোই-অঙam থোকשেল ফংনবগীদমক লাইভ মনিটরিং ওন্থোকপীয়ু।',
        enableMonitoring: 'মনিটরিং ওন্থোকপী',
        monitoringActive: 'মনিটরিং চত্থরি',
        sendAlertButton: 'ইমার্জেন্সী এলার্ট থাখিবীয়ু',
        status: { title: 'স্টেটাস: অশোই-অঙam থোকতে অমসুং নিংশিংবদা লৈরে', description: 'নহাক্কী মফম ({{lat}}, {{long}}) ট্রেকিং তৌরি। অশোই-অঙam থোকতনবা মফমদা চৎলুরবদি, নহাক্কী ইমার্জেন্সী কন্টাক্টশিংদা পাউ থাখিগনি।' },
        enabled: { title: 'মনিটরিং ওন্থোকখ্রে', description: 'নহাক্কী মফম হৌজিক অশোই-অঙam থোকতনা নিংশিংবদা লৈরে।' },
        disabled: { title: 'মনিটরিং মুথৎখ্রে', description: 'মফম ট্রেকিং লেপখ্রে।' },
        error: { title: 'মฟমগী অশোইবা', unknown: 'নহাক্কী মฟম ফংবদা খঙদবা অশোইবা অমা থোকখি।', permissionDenied: 'মসিগী ফিচার অসি শীজিন্ননবগীদমক নহাক্কী ব্রাউজার সেটিংসতা মฟমগী পার্মিশন পীবা হায়জরি।', unavailable: 'নহাক্কী মฟমগী ঈ-পাউ হৌজিক ফংদে।' },
      },
    },
    business: {
      generator: { title: 'AI সিনฟমগী প্লান শেম্বা', description: 'অঙম্বা ৱাখল্লোন অমা ইন্টর তৌ, মদু AI-গা লোইননা অকুপ্পা প্রম্পট অমা ওইনা শেমদোকপা, অমসুং মদুদা অপুনবা সিনฟমগী প্লান অমা শেমগৎলু।' },
      recorder: { recordIdea: 'ৱাখল্লোন রেকর্ড তৌ', stop: 'লেপ্পু', transcribing: 'ট্রান্সক্রাইব তৌরি...' },
      generatePromptButton: 'প্রম্পট শেমু',
      ideaLabel: 'নহাক্কী সিনফমগী ৱাखল্লোন',
      ideaPlaceholder: "খু., 'খুঙ্গংগী নুপীশিংনা শাবা খুৎশা পোৎশিং য়োন্নবগীদমক এপ অমা' নৎত্রগা ভয়েস রেকর্ডার শীজিন্নবীয়ু।",
      ideaHelpText: 'অঙম্বা ৱাखল্লোন অমদগী হৌ, মদুদা অফবা এনালাইসিসকীদমক AI-না মদু শাহোন্ননবগীদমক "প্রম্পট শেমু" ক্লিক তৌবীয়ু।',
      generatePlanButton: 'সিনฟমগী প্লান শেমু',
      generatedPlan: { title: 'AI-না শেমখিবা সিনฟমগী প্লান', playAlt: 'সিনฟমগী প্লান শান্নবীয়ু' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'শেনফমগী মনিং তম্বা ইকুইপমেন্টশিং',
        button: 'ইকুইপমেন্ট শীজিন্নবীয়ু',
        tools: {
          sipCalculator: {
            title: 'SIP কেলকুলেটর',
            description: 'শাংলবা মতমগী পান্দমশিংগীদমক নহাক্কী মিউচুয়াল ফণ্ড ইনভেস্টমেন্টশিং প্লান তৌবীয়ু।',
          },
          autoSaving: {
            title: 'পিগি বেঙ্ক অটো-সেভিং',
            description: 'নহাক্কী সেভিংশিং শেমগৎনবগীদমক অটোমেটিক ওইনা অপীকপা শেনফম শেনবিবীয়ু।',
          },
          insurance: {
            title: 'ইন্সুরেন্স সজাগতা',
            description: 'নহাক্কী ইমুং অমসুং সিনফম ঙাকশেন্নবগীদমক ইন্সুরেন্সকী মরমদা তম্বীয়ু।',
          },
          loanComparison: {
            title: 'লোন চাংদম্নবা ইঞ্জিন',
            description: 'তোঙান-তোঙানবা বেঙ্কশিং অমসুং NBFCশিংগী লোন ওফরশিং চাংদম্নবীয়ু।',
          },
          emiPlanner: {
            title: 'EMI প্লানার',
            description: 'নহাক্কী থাগী লোনগী ইন্সটলমেন্টশিং কাউবীয়ু অমসুং নহাক্কী বজেট প্লান তৌবীয়ু।',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'অকুপ্পা সিনফমগী ৱাখল্লোন অমা পীবা হায়জরি (খ্বাইদগী তানা ২০টা ক্যারেক্টার)।',
        planGenerationFailed: 'সিনফমগী প্লান শেমখিবদা মায় পাকত্রে। অমুক হন্না হোৎনবীয়ু।',
        ideaTooShortForPrompt: { title: 'ৱাखল্লোন অদু অপীকপা ওইরে', description: 'অহানবদা অপীকপা সিনฟমগী ৱাखল্লোন অমা ইন্টর तৌবীয়ু (খ্বাইদগী তানা ১০টা ক্যারেক্টার)।' },
        ideaTooShortForBranding: 'ব্ৰেণ্ডিং শেম্নবগীদমক অপীকপা সিনฟমগী ৱাखল্লোন অমা পীবা হায়জরি (খ্বাইদগী তানা ১০টা ক্যারেক্টার)।',
        brandingGenerationFailed: 'ব্ৰেণ্ডিংগী পোৎশকশিং শেমগৎপদা মায় পাকত্রে। অমুক হন্না হোৎনবীয়ু।',
        promptGenerationFailed: { title: 'প্রম্পট শেমখিবদা মায় পাকত্রে', description: 'অফবা প্রম্পট শেমগৎপা ঙমদ্রে। অমুক হন্না হোৎনবীয়ু।' },
        transcriptionFailed: { title: 'ট্রান্সক্রিপশন মায় পাকত্রে', description: 'অডিও ট্রান্সক্রাইব তৌবা ঙমদ্রে। অমুক হন্না হোৎনবীয়ু।' },
        microphoneError: { title: 'মাইক্রোফোনগী অশোইবা', description: 'মাইক্রোফোন এক্সেস তৌবা ঙমদ্রে। পার্মিশনশিং চেক তৌবীয়ু।' },
        playbackFailed: { title: 'প্লেবেক মায় পাকত্রে', description: 'সিনফমগী প্লানগীদমক অডিও শেমগৎপা ঙমদ্রে। অমুক হন্না হোৎনবীয়ু।' },
      },
    },
    freelance: {
      title: 'নুপী-খক্তা ওইবা ফ্রীলেন্সার মার্কেটপ্লেস',
      description: 'নহাক্কী দক্ষতা পীবীয়ু, প্রোজেক্টশিং থিবীয়ু, অমসুং অশোই-অঙam থোকতনবা, মতেং পাংনবা কম্যুইনিটি অমদা অরাপ্পদগী শেন তানবীয়ু।',
      featuredFreelancers: {
        title: 'বৈশিষ্ট্য লৈবা ফ্রীলেন্সারশিং',
        viewProfile: 'প্রোফাইল য়েংবীয়ু',
        rating: 'রেটিং',
        reviews: 'রিভিউশিং'
      },
      availableProjects: {
        title: 'ফংলিবা প্রোজেক্টশিং',
        apply: 'एপ্লাই তৌবীয়ু',
        budget: 'বজেট'
      },
      createProfile: {
        title: 'ফ্রীলেন্সার ওইবীয়ু',
        description: 'নহাক্কী দক্ষতা পীবীনবগীদমক শেম শারব্রা? হৌজিক নহাক্কী প্রোফাইল শেমগৎলু অমসুং ক্লায়েন্টশিংগা মরী লৈনবা হৌরু।',
        button: 'নহাক্কী প্রোফাইল শেমগৎলু'
      },
      profiles: {
        writer: { name: 'প্রিয়া এস.', skill: 'কন্টেন্ট লেখক' },
        designer: { name: 'অঞ্জলি কে.', skill: 'গ্রাফিক ডিজাইনার' },
        cook: { name: 'সুনিতা এম.', skill: 'য়ুমগী চাকথোংবী' }
      },
      projects: {
        logoDesign: {
          title: 'অনৌবা কেফে অমগীদমক লোগো ডিজাইন',
          description: 'মুম্বাইদা হাংদোরিবা ঐখোয়গী অনৌবা কেফেগীদমک মতমগা চান্নবা অমসুং নুংশিবা লোগো অমা মথৌ তাই। সৃষ্টিশীল ডিজাইনার অমা থিরি।'
        },
        blogWriting: {
          title: 'হকশেলগী টপিকশিংদা ব্লগ আর্টিকেলশিং',
          description: 'নুপীগী হকশেল অমসুং নুংঙাই-য়াইফবগী মতাংদা অফবনা থিজিনখিবা ব্লগ পোস্ট ৫ (৮০০ ৱাহৈ) ইনবগীদমক লেখক অমা থিরি।'
        },
        translation: {
          title: 'ইংলিশতগী হিন্দীদা ডকুমেন্ট অমা শন্দোকপীয়ু',
          description: 'ঐখোয়গী এপকীদমক ইংলিশতগী হিন্দীদা চুম্না শন্দোক্নবগীদমক ১০-পেজগী য়ুজার ম্যানুয়াল অমা লৈ।'
        }
      }
    },
    settings: {
      title: 'এপ্লিকেশন সেটিংস',
      description: 'নহাক্কী লোল, নোটিফিকেশন অমসুং থীম অপাম্বশিং মেনেজ তৌবীয়ু।',
      language: { label: 'লোল', placeholder: 'লোল খনবীয়ু' },
      notifications: { label: 'পুশ নোটিফিকেশনশিং', description: 'অনৌবা থবকশিং অমসুং ফিচারশিংগী মরমদা আপডেট ফংবীয়ু।' },
      darkMode: { label: 'ডার্ক মোড', description: 'লাইট অমসুং ডার্ক থীমশিংগী মরক্তা হোংদোকপীয়ু।' },
    },
    assistant: {
      title: '২৪/৭ AI মতেং পাংবী',
      description: 'নহাক্কী ব্যক্তিগত লমজিংবী। নহাক্কী মমাং লোলদা ঐঙোন্দا করিগুম্বা হংবীয়ু।',
      open: 'AI মতেং পাংবী হাংদোকপীয়ু',
      selectLanguagePlaceholder: 'লোল অমা খনবীয়ু',
      inputPlaceholder: 'নহাক্কী ৱাহৈ টাইপ তৌবীয়ু...',
      error: 'ঙাকপীয়ু, ঐনা নহাক্কী হায়জবা অদু প্রসেস তৌবা ঙমদ্রে। অমুক হন্না হোৎনবীয়ু।',
    },
    careerAdvisor: {
      title: 'AI কেরিয়র سلاਹਕਾਰ',
      description: 'কদাইদগী হৌগনি খঙদ্রব্রা? ঐখোয়দা নহাক্কী স্কিলশিং অমsuং ইন্টারেস্টশিং খঙহনবীয়ু, অমsuং ঐখোয়গী AI-না নহাক্কীদমক व्यक्तिगत কেরিয়র প্লান অমা শেমগনি।',
      skillsLabel: 'নহাক্কী স্কিলশিং',
      skillsPlaceholder: 'খু., চাক থোংবা, লুমাই তোইবা, খরা পাবা ঙম্মি',
      interestsLabel: 'নহাক্কী ইন্টারেস্টশিং',
      interestsPlaceholder: 'খু., ফী শেম্বা, মীওইবশিংদা মতেং পাংবা, গারী থৌবা',
      button: 'ঐগী কেরিয়র প্লান ফংবীয়ু',
      errors: {
        missingFields: 'নহাক্কী স্কিলশিং অমsuং ইন্টারেস্টশিং ঐখোয়দা খঙহনবীয়ু।',
        generationFailed: 'কেরিয়র প্লান শেমগৎপা ঙমদ্রে। মতম খরা লেংদুনা অমুক হন্না হোৎনবীয়ু।',
      },
      results: {
        jobSuggestions: {
          title: 'সজেশন তৌরকপা থবককী রোলশিং',
          immediateFit: 'খুদিংমক চান্নবা',
        },
        skillPlan: {
          title: 'নহাক্কী স্কিল দিবলপমেন্ট প্লান',
          nextStep: 'অফবা কেরিয়র অমগীদমক নহাক্কী মথংগী খোঙথাং',
        },
        futureCareers: {
          title: 'নহাক্কী তুংগী কেরিয়र পথ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ইন্টারভিউ সিমুলেটর',
      description: 'নহাক্কী মথংগী থবককী ইন্টারভিউগীদমক প্রেকটিস তৌবীয়ু। হৌননবগীদমক থবককী টাইটেল অমা ইন্টর তৌবীয়ু।',
      jobTitleLabel: 'প্রেকটিসকীদমক থবককী টাইটেল',
      jobTitlePlaceholder: 'খু., "রিয়েক্ট ডেভেলপার" নৎত্রগা "স্টোর হেল্পার"',
      button: 'প্রেকটিস সেশন হৌবীয়ু',
      errors: {
        missingJobTitle: 'সিমুলেশন হৌননবগীদমক থবককী টাইটেল অমা ইন্টর তৌবা হায়জরি।',
        generationFailed: 'ইন্টারভিউ সেশন শেমগৎপদা মায় পাকত্রে। অমুক হন্না হোৎনবীয়ু।',
      },
      results: {
        title: 'নহাক্কী ইন্টারভিউ প্রেকটিস সেশন',
        description: 'শেম-শানবগীদমক মখাদা পীরিবা ৱাহংশিং অমসুং মডেল পাউখুমশিং য়েংবীয়ু।',
        questionsTitle: 'ইন্টারভিউগী ৱাহংশিং',
        modelAnswer: 'মডেল পাউখুম',
        prepTipsTitle: 'শেম-শানবগী টিপশিং',
        confidenceTipsTitle: 'আত্মবিশ্বাসকী টিপশিং',
      },
    },
  },
  or: {
    common: { generating: 'ଜେନେରେଟ୍ କରାଯାଉଛି...', language: 'ଭାଷା', learnMore: 'ଅଧିକ ଜାଣନ୍ତୁ', error: 'ତ୍ରୁଟି' },
    header: { settings: 'ସେଟିଙ୍ଗ୍‌ସ୍' },
    footer: { copyright: 'ସଶକ୍ତିକରଣ ପାଇଁ ନିର୍ମିତ। © {{year}} ହର୍ କନେକ୍ଟ। ସର୍ବସ୍ୱତ୍ତ୍ୱ ସଂରକ୍ଷିତ।' },
    tabs: { overview: 'ପର୍ଯ୍ୟବେକ୍ଷଣ', employment: 'ନିଯୁକ୍ତି', business: 'ବ୍ୟବସାୟ', freelance: 'ଫ୍ରିଲାନ୍ସ', settings: 'ସେଟିଙ୍ଗ୍‌ସ୍' },
    dashboard: {
      welcomeTitle: 'ହର୍ କନେକ୍ଟକୁ ସ୍ୱାଗତ',
      welcomeSubtitle: 'ଏକ ସମ୍ପୂର୍ଣ୍ଣ ପରିବେଶ ବ୍ୟବସ୍ଥା ଯାହା ଭାରତୀୟ ମହିଳାମାନଙ୍କୁ ସୁରକ୍ଷିତ ଚାକିରି ଖୋଜିବା, ବ୍ୟବସାୟ ଆରମ୍ଭ କରିବା ଏବଂ ନିରନ୍ତର ମାର୍ଗଦର୍ଶନ ଓ ସୁରକ୍ଷା ପାଇବା ପାଇଁ ସଶକ୍ତ କରେ।',
    },
    overview: {
      careerPath: {
        title: 'AI କ୍ୟାରିଅର୍ ପଥ',
        description: 'ଆମ AI ରୁ ଏକ ବ୍ୟକ୍ତିଗତ କ୍ୟାରିଅର୍ ଯୋଜନା ପାଆନ୍ତୁ, ଯାହା କେବଳ ଆପଣଙ୍କ ପାଇଁ ଚାକିରି ଏବଂ କୌଶଳ ପରାମର୍ଶ ଦେଇଥାଏ।',
      },
      jobOpportunities: { title: 'ଚାକିରି ସୁଯୋଗ', description: 'AI-ଚାଳିତ ମେଳଣ ଦ୍ୱାରା ଶିକ୍ଷିତ ଓ ଅଶିକ୍ଷିତ ମହିଳାଙ୍କ ପାଇଁ ପ୍ରମାଣିତ ଚାକିରି ପ୍ରାପ୍ତ କରନ୍ତୁ।' },
      businessAndEntrepreneurship: { title: 'ବ୍ୟବସାୟ ଓ ଉଦ୍ୟମିତା', description: 'ଆପଣଙ୍କ ବ୍ୟବସାୟିକ ଧାରଣା ଉପରେ AI ମତାମତ ଏବଂ ପାଣ୍ଠି ଓ ସମ୍ବଳ ଉପରେ ମାର୍ଗଦର୍ଶନ ପାଆନ୍ତୁ।' },
      unmatchedSafety: { title: 'ଅତୁଳନୀୟ ସୁରକ୍ଷା', description: 'ସୁରକ୍ଷା-ପ੍ਰਮਾଣିତ ଚାକିରି, ଲାଇଭ୍ ଲୋକେସନ୍ ଟ୍ରାକିଂ ଏବଂ ରିଅଲ୍-ଟାଇମ୍ ଆଲର୍ଟ ସହିତ ଆତ୍ମବିଶ୍ୱାସର ସହିତ କାମ କରନ୍ତୁ।' },
      fundingAssistance: { title: 'ପାଣ୍ଠି ସହାୟତା', description: 'AI-ଚାଳିତ ମାର୍ଗଦର୍ଶନ ସହିତ ସରକାରୀ ଯୋଜନା, ବ୍ୟାଙ୍କ ଋଣ ଏବଂ ଫିନଟେକ୍ ବିକଳ୍ପଗୁଡ଼ିକୁ ଅନୁସନ୍ଧାନ କରନ୍ତୁ।' },
      aiAssistant: { title: 'AI ସହାୟକ', description: 'ଆପଣଙ୍କ ସମସ୍ତ ପ୍ରଶ୍ନ ପାଇଁ ୨୪ଟି ଭାରତୀୟ ଭାଷାରେ ଉପଲବ୍ଧ ଆପଣଙ୍କ ୨୪/୭ ବ୍ୟକ୍ତିଗତ ଗାଇଡ୍।' },
      safetyMonitoring: { title: 'ସୁରକ୍ଷା ପର୍ଯ୍ୟବେକ୍ଷଣ', description: 'କାମ ପାଇଁ ଯାତ୍ରା କରିବାବେଳେ ଆପଣଙ୍କ ସୁରକ୍ଷା ସୁନିଶ୍ਚିତ କରିବା ପାଇଁ ସୁରକ୍ଷିତ ଲୋକେସନ୍ ଟ୍ରାକିଂ ସିଷ୍ଟମ୍।' },
      appSettings: { title: 'ଆପ୍ ସେଟିଙ୍ଗ୍‌ସ୍', description: 'ଆପଣଙ୍କ ଭାଷା, ବିଜ୍ଞਪ୍ତି ଏବଂ ଅନ୍ୟ ଆପ୍ଲିକେସନ୍ ପସନ୍ଦଗୁଡ଼ିକୁ କଷ୍ଟମାଇଜ୍ କରନ୍ତୁ।' },
      freelance: { title: 'ଫ୍ରିଲାନ୍ସ ବଜାର', description: 'ଏକ ସୁରକ୍ଷିତ, କେବଳ ମହିଳାଙ୍କ ପାଇଁ ମଞ୍ଚରେ ଆପଣଙ୍କ ସେବା ପ୍ରଦਾਨ କରନ୍ତୁ, ପ୍ରକଳ୍ପ ଖୋଜନ୍ତୁ ଏବଂ ଦୂରରୁ ରୋଜଗାର କରନ୍ତୁ।' }
    },
    employment: {
      professionalJobsTitle: 'ସୁପାରିଶ କରାଯାଇଥିବା ବୃତ୍ତିଗତ ଭୂମିକା',
      localJobsTitle: 'ନିକଟସ୍ଥ ଘର-ଆଧାରିତ ସୁଯୋଗ',
      applyNowButton: 'ଏବେ ଆବେਦନ କରନ୍ତୁ',
      safetyRating: 'ସୁରକ୍ଷା ରେଟିଂ',
      outOf5Stars: '୫ ତାରକା ମଧ୍ୟରୁ',
      via: 'ମାଧ୍ୟମରେ',
      jobType: {
        professional: 'ବୃତ୍ତିଗତ',
        local: 'ସ୍ଥାନୀୟ / ଘର-ଆଧାରିତ',
      },
      jobDescriptionForm: {
        title: 'AI ଚାକିରି ବିବରଣୀ ଜେନେରେଟର୍',
        description: 'ଉଦ୍ୟମୀଙ୍କ ପାଇଁ: ଏକ ପੇਸਾਦਾਰ ଚାକିରି ବିବରଣୀ ଜେନେରେਟ କରିବା ପାଇଁ ଚାକିରିର ଶୀର୍ଷକ ଏବଂ କୀୱାର୍ଡ ଦିଅନ୍ତୁ।',
        jobTitleLabel: 'ପଦବୀର ନାମ',
        jobTitlePlaceholder: 'ଉଦା., ମାଷ୍ଟର ଟେਲର',
        keywordsLabel: 'କୀୱାର୍ଡସ୍',
        keywordsPlaceholder: 'ଉଦା., କାଟିବା, ସିଲେଇ କରିବା, ପ୍ୟାਟର୍ନ ତିଆରି କରିବା, ଟିମ ପର୍ଯ୍ୟବେକ୍ଷଣ',
        error: { missingFields: 'ଦୟାକରି ଚାକିରି ଶୀର୍ଷକ ଏବଂ କୀୱାର୍ଡ ଉଭୟ ପ୍ରଦਾਨ କରନ୍ତୁ।', generationFailed: 'ਚਾਕਿਰੀ ବିବରଣୀ ଜେନେରେਟ କରିବାରେ ବିଫଳ। ਦਯਾକରି ਪੁଣି ਚେଷ୍ଟਾ କରନ୍ତୁ।' },
      },
      generateDescriptionButton: 'ବିବରଣୀ ଜେନେରେਟ କରନ୍ତୁ',
      generatedJobDescription: { title: 'ଜେନେରେਟ ହୋଇଥିବା ଚାକିରି ବିବରଣୀ' },
      familySafety: {
        title: 'ପରିବାର ସୁରକ୍ଷା ସିଙ୍କ୍',
        description: 'ବିଶ୍ୱସ୍ତ ଯୋଗାଯੋଗ ସହିତ ଆପଣଙ୍କର ଲାଇଭ୍ ସ୍ଥାନ ଏବଂ କାର୍ଯ୍ୟସୂଚୀ ସେୟାର କରି ପରିବାରର ବିଶ୍ୱାସ ସୃଷ୍ଟି କରନ୍ତୁ।',
        liveLocation: 'ଲାଇଭ୍ ସ୍ଥାନ ସେୟାର କରନ୍ତୁ',
        shareSchedule: {
          label: 'ମୋର କାର୍ଯ୍ୟସୂଚୀ ସେୟାର କରନ୍ତୁ',
          description: 'ମନର ଶାନ୍ତି ପାଇଁ ଆପଣଙ୍କ କାର୍ଯ୍ୟ ସମୟ ଇଚ୍ଛାଧୀନ ଭାବରେ ସେୟାର କରନ୍ତୁ।'
        }
      },
      monitoring: {
        title: 'ସୁରକ୍ଷା ପର୍ଯ୍ୟବେକ୍ଷଣ',
        description: 'ਚਾਕਿਰੀ ପାଇଁ ଯାତ୍ରା କରିବାବେଳେ ଆପଣଙ୍କ ସୁରକ୍ଷା ସୁନିଶ୍ਚିତ କରିବା ପାଇଁ ଲାଇଭ୍ ମନିਟରିଂ ସକ୍ଷମ କରନ୍ତୁ।',
        enableMonitoring: 'ମନିਟରିଂ ସକ୍ଷମ କରନ୍ତୁ',
        monitoringActive: 'ମନିਟରିଂ ସକ୍ରିୟ',
        sendAlertButton: 'ଜରୁରୀକାଳୀନ ସତର୍କତା ପଠାନ୍ତୁ',
        status: { title: 'ସ୍ଥିତି: ସୁରକ୍ଷିତ ଓ ପର୍ଯ୍ୟବେକ୍ଷଣରେ', description: 'ଆପଣଙ୍କ ସ୍ଥାନ ({{lat}}, {{long}}) ଟ୍ରାକ୍ କରାଯାଉଛି। ଅସୁରକ୍ଷିତ ଅଞ୍ଚଳକୁ ବିਚ୍ୟୁତ ହେଲେ, ଆପଣଙ୍କ ଜରୁରୀକାଳୀନ ଯୋਗਾଯੋਗକୁ ସତର୍କ କରାଯିବ।' },
        enabled: { title: 'ମନିਟରିଂ ସକ୍ଷମ ହୋଇଛି', description: 'ଆପଣଙ୍କ ସ୍ଥାନ ଏବେ ସୁରକ୍ଷିତ ଭାବରେ ପର୍ଯ୍ୟବେକ୍ଷଣ କରାଯାଉଛି।' },
        disabled: { title: 'ମନିਟରିଂ ଅକ୍ଷମ ହୋଇଛି', description: 'ସ୍ଥାନ ଟ୍ରାକିଂ ବନ୍ଦ କରିଦିଆଯାଇଛି।' },
        error: { title: 'ସ୍ଥାନ ତ୍ରୁଟି', unknown: 'ଆପଣଙ୍କ ସ୍ଥାନ ପାଇବା ବେଳେ ଏକ ଅଜ୍ଞାତ ତ୍ରୁଟି ଘଟିଛି।', permissionDenied: 'ଏହି ସୁବିଧା ବ୍ୟବହାର କରିବାକୁ ଦୟାକରି ଆପଣଙ୍କ ବ୍ରାଉଜର ସେଟିଂସରେ ସ୍ଥାନ ଅନୁମତି ଦିଅନ୍ତୁ।', unavailable: 'ଆପଣଙ୍କ ସ୍ଥାନ ସୂଚନା ବର୍ତ୍ତମਾਨ ଅନୁਪਲବ୍ଧ।' },
      },
    },
    business: {
      generator: { title: 'AI ବ୍ୟବସାୟ ଯੋਜਨਾ ଜେନେରେଟର୍', description: 'ଏକ ସରଳ ଧାରଣା ଦିଅନ୍ତୁ, ଏହାକୁ AI ସହିତ ଏକ ବିସ୍ତୃତ ਪ੍ਰाम्प्टରେ ପରିମାର୍ਜନ କରନ୍ତୁ, ଏବଂ ତା’ପରେ ଏକ ସମ୍ପୂର୍ଣ୍ଣ ବ୍ୟବସାୟ ଯੋਜਨਾ ପ୍ରସ୍ତୁତ କରନ୍ତୁ।' },
      recorder: { recordIdea: 'ଧାରଣା ରେକର୍ଡ କରନ୍ତୁ', stop: 'ବନ୍ଦ କରନ୍ତୁ', transcribing: 'ଟ୍ରାନ୍ସକ੍ਰାଇବ କରାଯାଉଛି...' },
      generatePromptButton: 'ਪ੍ਰाम्प्ट ଜେନେରେଟ କରନ୍ତୁ',
      ideaLabel: 'ଆପଣଙ୍କ ବ୍ୟବସାୟିକ ଧାରଣା',
      ideaPlaceholder: "ଉଦਾ., 'ଗ୍ରାମୀଣ ମହିଳାଙ୍କ ଦ୍ୱାରਾ ହସ୍ତଶିଳ୍ପ ବିକ୍ରୟ ପାଇଁ ଏକ ଆପ' କିମ୍ବା ଭଏସ ରେକର୍ଡର ବ୍ୟବହାର କରନ୍ତୁ।",
      ideaHelpText: 'ଏକ ସରଳ ଧାରଣାରୁ ଆରମ୍ଭ କରନ୍ତୁ, ତାପରେ ଏକ ଭଲ ବିଶ୍ଳେଷଣ ପାଇଁ AI କୁ ଏହାକୁ ବିସ୍ତାର କରିବାକୁ "ਪ੍ਰाम्प्ट ଜେନେରେଟ କରନ୍ତୁ" ਕਲਿੱਕ କରନ୍ତୁ।',
      generatePlanButton: 'ବ୍ୟବସାୟ ଯੋਜਨਾ ଜେନେରେਟ କରନ୍ତୁ',
      generatedPlan: { title: 'AI-ଜେନେରେଟେଡ ବ୍ୟବସାୟ ଯੋਜਨਾ', playAlt: 'ବ୍ୟବਸਾୟ ଯੋਜਨਾ ਚਲਾନ୍ତು' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'ଆର୍ଥିକ ସ୍ୱାଧୀନତା ସାଧନ',
        button: 'ସାଧନ ବ୍ୟବହାର କରନ୍ତୁ',
        tools: {
          sipCalculator: {
            title: 'SIP କାଲକୁଲେଟର',
            description: 'ଦୀର୍ଘକାଳୀନ ଲକ୍ଷ୍ୟ ପାଇଁ ଆପଣଙ୍କ ମ୍ୟୁଚୁଆଲ୍ ଫଣ୍ଡ ନିବେଶ ଯୋਜନା କରନ୍ତୁ।',
          },
          autoSaving: {
            title: 'ପିଗି ବ୍ୟାଙ୍କ ଅଟୋ-ସେଭିଂ',
            description: 'ଆପଣଙ୍କ ସଞ୍ଚୟ ବଢ଼ାଇବା ପାଇଁ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ଛୋଟ ପରିମାଣ ସଞ୍ଚୟ କରନ୍ତୁ।',
          },
          insurance: {
            title: 'ବୀମା ସଚେତନତା',
            description: 'ଆପଣଙ୍କ ପରିବାର ଏବଂ ବ୍ୟବସାୟକୁ ସୁରକ୍ଷା ଦେବା ପାଇଁ ବୀମା ବିଷୟରେ ଜାଣନ୍ତୁ।',
          },
          loanComparison: {
            title: 'ଋଣ ତୁଳନା ଇଞ୍ଜିନ',
            description: 'ବିଭିନ୍ନ ବ୍ୟାଙ୍କ ଏବଂ NBFC ରୁ ଋଣ ଅଫର୍ ତୁଳନା କରନ୍ତୁ।',
          },
          emiPlanner: {
            title: 'EMI ପ୍ଲାନର୍',
            description: 'ଆପଣଙ୍କ ମାସିକ ଋଣ କିସ୍ତି ଗଣନା କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ବଜେଟ୍ ଯୋଜନା କରନ୍ତୁ।',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'ଦୟାକରି ଏକ ବିସ୍ତୃତ ବ୍ୟବସାୟ ଧାରଣା ପ୍ରଦାନ କରନ୍ତୁ (ଅତିକମରେ ୨୦ ଅକ୍ଷର)।',
        planGenerationFailed: 'ବ୍ୟବସାୟ ଯੋਜਨਾ ଜେନେରେଟ୍ କରିବାରେ ବିଫଳ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ।',
        ideaTooShortForPrompt: { title: 'ଧାରଣା ବହୁତ ଛୋଟ', description: 'ଦୟାକରି ପ୍ରଥମେ ଏକ ସଂକ୍ଷିପ୍ତ ବ୍ୟବସାୟ ଧାରଣା ଦିଅନ୍ତୁ (ଅତିକମରେ ୧୦ ଅକ୍ଷର)।' },
        ideaTooShortForBranding: 'ବ୍ରାଣ୍ଡିଂ ଜେନେରେଟ୍ କରିବାକୁ ଦୟାକରି ଏକ ସଂକ୍ଷିପ୍ତ ବ୍ୟବସାୟ ଧାରଣା (ଅତିକମରେ ୧୦ ଅକ୍ଷର) ପ୍ରଦਾਨ କରନ୍ତୁ।',
        brandingGenerationFailed: 'ବ୍ରାଣ୍ଡିଂ ସମ୍ପତ୍ତି ଜେନେରେଟ୍ କରିବାରେ ବିଫଳ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।',
        promptGenerationFailed: { title: 'ਪ੍ਰाम्प्ट ଜେନେରେସନ ବିଫଳ', description: 'ଏକ ଭଲ ਪ੍ਰाम्प्ट ଜେନେରେਟ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ଟా କରନ୍ତୁ।' },
        transcriptionFailed: { title: 'ଟ୍ରାନ୍ସକ୍ରିପସନ ବିଫଳ', description: 'ଅଡିଓ ଟ੍ਰାନ୍ਸକ੍ਰାଇବ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।' },
        microphoneError: { title: 'ମାଇକ୍ରୋଫୋନ ତ୍ରୁଟି', description: 'ମାଇକ୍ରୋଫੋਨ ଆକ୍ସେସ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ଅନୁମତି ଯାଞ୍ଚ କରନ୍ତୁ।' },
        playbackFailed: { title: 'ପ୍ଲେବ୍ୟାକ ବିଫଳ', description: 'ବ୍ୟବସାୟ ଯੋਜਨਾ ପାଇଁ ଅଡିଓ ଜେନେରେଟ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।' },
      },
    },
    freelance: {
      title: 'କେବଳ ମହିଳାଙ୍କ ପାଇଁ ଫ୍ରିଲାନ୍ସର ବଜାର',
      description: 'ଏକ ସୁରକ୍ଷିତ ଏବଂ ସହାୟକ ସମ୍ପ୍ରଦାୟରେ ଆପଣଙ୍କ କୌଶଳ ପ୍ରଦਾਨ କରନ୍ତୁ, ପ୍ରକଳ୍ପ ଖୋଜନ୍ତୁ, ଏବଂ ଦୂରରୁ ରୋଜଗାର କରନ୍ତୁ।',
      featuredFreelancers: {
        title: 'ବିଶେଷ ଫ୍ରିଲାନ୍ସର',
        viewProfile: 'ପ୍ରୋଫାଇଲ୍ ଦେଖନ୍ତୁ',
        rating: 'ରେଟିଂ',
        reviews: 'ସମୀକ୍ଷା'
      },
      availableProjects: {
        title: 'ଉପଲବ୍ଧ ପ୍ରକଳ୍ପ',
        apply: 'ଆବେਦନ କରନ୍ତୁ',
        budget: 'ବଜେଟ୍'
      },
      createProfile: {
        title: 'ଜଣେ ଫ୍ରିଲାନ୍ସର ହୁଅନ୍ତୁ',
        description: 'ଆପଣଙ୍କ କୌਸ਼ଳ ପ୍ରଦਾਨ କରିବାକୁ ପ୍ରସ୍ତୁତ କି? ବର୍ତ୍ତମਾਨ ଆପଣଙ୍କର ପ୍ରੋਫਾਈਲ୍ ତିଆରି କରନ୍ତୁ ଏବଂ ଗ୍ରਾਹକଙ୍କ ସହ ଯੋଗାଯੋਗ କରିବା ଆରମ୍ਭ କରନ୍ତୁ।',
        button: 'ଆପଣଙ୍କ ପ୍ରੋਫਾਈਲ୍ ତିଆରି କରନ୍ତୁ'
      },
      profiles: {
        writer: { name: 'ପ୍ରିୟା ଏସ୍.', skill: 'ବିଷୟବସ୍ତୁ ଲେଖକ' },
        designer: { name: 'ଅଞ୍ଜଳି କେ.', skill: 'ଗ୍ରਾਫିକ୍ ଡିଜାଇନର୍' },
        cook: { name: 'ସୁନିତା ଏମ୍.', skill: 'ଘରୋଇ ରୋଷେୟା' }
      },
      projects: {
        logoDesign: {
          title: 'ନୂଆ କେଫେ ପାଇଁ ଲੋਗੋ ଡିଜାଇନ୍',
          description: 'ମୁମ୍ବାଇରେ ଖୋଲୁଥିବା ଆମର ନୂଆ କେଫେ ପାଇଁ ଏକ ଆଧੁਨਿਕ ଏବଂ ବନ୍ଧୁତ୍ୱପୂର୍ଣ୍ଣ ଲੋਗੋ ଦରକାର। ଜଣେ ସୃଜନଶୀଳ ଡିଜାଇନର୍ ଖୋଜୁଛୁ।'
        },
        blogWriting: {
          title: 'ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟରେ ବ୍ਲਗ୍ ଲେଖା',
          description: 'ମହିଳାଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଏବଂ ସୁସ୍ଥତା ଉପରେ ୫ଟି ଭଲ ଭାବରେ ଗବେଷଣା କରାଯାଇଥିବା ବ୍ਲਗ୍ ਪੋଷ୍ଟ (ପ୍ରତ୍ୟେକ ୮୦୦ ଶବ୍ଦ) ଲେଖିବାକୁ ଜଣେ ଲେଖକ ଖୋଜୁଛୁ।'
        },
        translation: {
          title: 'ଏକ ଡକ୍ୟୁମେଣ୍ଟକୁ ଇଂରାଜୀରୁ ହିନ୍ଦୀକୁ ଅନୁବାଦ କରନ୍ତୁ',
          description: 'ଆମ ଆପ୍ ପାଇଁ ଇଂରାଜୀରୁ ହିନ୍ଦୀକୁ ସଠିକ୍ ଭାବରେ ଅନୁବାଦ କରିବାକୁ ଆମର ଏକ ୧୦-ପୃଷ୍ଠାର ବ୍ୟବହାରକାରୀ ମାନୁଆਲ୍ ଅଛି।'
        }
      }
    },
    settings: {
      title: 'ଆପ୍ଲିକେସନ ସେଟିଂସ',
      description: 'ଆପଣଙ୍କ ଭਾଷਾ, ବିଜ୍ଞਪ୍ତି ଏବଂ ଥିମ ପସନ୍ଦଗୁଡ଼ିକୁ ପରିଚାଳନା କରନ୍ତୁ।',
      language: { label: 'ଭਾଷା', placeholder: 'ଭਾଷା ବାଛନ୍ତୁ' },
      notifications: { label: 'ਪੁਸ਼ ବିଜ୍ଞਪ୍ତି', description: 'ନୂତନ ଚାକିରି ଏବଂ ସୁବିଧା ବିଷୟରେ ଅପଡେଟ ପାଆନ୍ତୁ।' },
      darkMode: { label: 'ଡାର୍କ ମੋਡ', description: 'ଲାଇਟ ଏବଂ ଡାର୍କ ଥିମ ମଧ୍ୟରେ ସ୍ୱਿਚ କରନ୍ତୁ।' },
    },
    assistant: {
      title: '୨୪/୭ AI ସହାୟକ',
      description: 'ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ ଗାଇଡ। ଆପଣଙ୍କ ମାତୃଭାଷାରେ ମୋତେ କିଛି ବି ପଚାରନ୍ତୁ।',
      open: 'AI ସହାୟକ ଖୋਲନ୍ତୁ',
      selectLanguagePlaceholder: 'ଏକ ଭାଷା ବାଛନ୍ତୁ',
      inputPlaceholder: 'ଆପଣଙ୍କ ବାର୍ତ୍ତା ଟାଇପ କରନ୍ତୁ...',
      error: 'କ୍ଷਮਾ କରନ୍ତୁ, ମୁଁ ଆପଣଙ୍କ ଅନୁରୋଧ ପ୍ରକ୍ରିୟାକରଣ କରିପାରିଲି ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।',
    },
    careerAdvisor: {
      title: 'AI ਕੈਰੀਅਰ ਸਲਾਹਕਾਰ',
      description: 'ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਹੈ, ਇਹ ਨਹੀਂ ਜਾਣਦੇ? ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਦੱਸੋ, ਅਤੇ ਸਾਡਾ AI ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਵਿਅਕਤੀਗਤ ਕੈਰੀਅਰ ਯੋਜਨਾ ਤਿਆਰ ਕਰੇਗਾ।',
      skillsLabel: 'ਤੁਹਾਡੇ ਹੁਨਰ',
      skillsPlaceholder: 'ਜਿਵੇਂ, ਖਾਣਾ ਬਣਾਉਣਾ, ਸਫਾਈ ਕਰਨਾ, ਥੋੜ੍ਹਾ ਪੜ੍ਹ ਸਕਦੀ ਹਾਂ',
      interestsLabel: 'ਤੁਹਾਡੀਆਂ ਰੁਚੀਆਂ',
      interestsPlaceholder: 'ਜਿਵੇਂ, ਕੱਪੜੇ ਬਣਾਉਣਾ, ਲੋਕਾਂ ਦੀ ਮਦਦ ਕਰਨਾ, ਗੱਡੀ ਚਲਾਉਣਾ',
      button: 'ਮੇਰੀ ਕੈਰੀਅਰ ਯੋਜਨਾ ਪ੍ਰਾਪਤ ਕਰੋ',
      errors: {
        missingFields: 'ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਬਾਰੇ ਦੱਸੋ।',
        generationFailed: 'ਕੈਰੀਅਰ ਯੋਜਨਾ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      },
      results: {
        jobSuggestions: {
          title: 'ਸਿਫਾਰਸ਼ ਕੀਤੇ ਗਏ ਨੌਕਰੀ ਦੇ ਰੋਲ',
          immediateFit: 'ਤੁਰੰਤ ਫਿੱਟ',
        },
        skillPlan: {
          title: 'ਤੁਹਾਡੀ ਹੁਨਰ ਵਿਕਾਸ ਯੋਜਨਾ',
          nextStep: 'ਇੱਕ ਬਿਹਤਰ ਕੈਰੀਅਰ ਵੱਲ ਤੁਹਾਡਾ ਅਗਲਾ ਕਦਮ',
        },
        futureCareers: {
          title: 'ਤੁਹਾਡਾ ਭਵਿੱਖ ਦਾ ਕੈਰੀਅਰ ਮਾਰਗ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ସାକ୍ଷାତକାର ସିମୁଲେଟର',
      description: 'ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ଚାକିରି ସାକ୍ଷାତକାର ପାଇଁ ଅଭ୍ୟାସ କରନ୍ତୁ। ଆରମ୍ਭ କରିବାକୁ ଏକ ଚାକିରି ଶୀର୍ଷକ ଦିଅନ୍ତୁ।',
      jobTitleLabel: 'ଅଭ୍ୟାସ ପାଇଁ ଚାକିରି ଶୀର୍ଷକ',
      jobTitlePlaceholder: 'ଉଦା., "ରିଆକ୍ଟ ଡେଭଲପର୍" କିମ୍ବା "ଷ୍ଟୋର୍ ହେଲ୍ପର୍"',
      button: 'ଅଭ୍ୟାସ ଅଧିବେଶନ ଆରମ୍ଭ କରନ୍ତୁ',
      errors: {
        missingJobTitle: 'ସିମୁଲେସନ୍ ଆରମ୍ଭ କରିବାକୁ ଦୟାକରି ଏକ ଚାକିରି ଶୀର୍ଷକ ଦିଅନ୍ତୁ।',
        generationFailed: 'ସାକ୍ଷାତକାର ଅଧିବେଶନ ସୃଷ୍ଟି କରିବାରେ ବିଫଳ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟା କରନ୍ତୁ।',
      },
      results: {
        title: 'ଆପଣଙ୍କ ସାକ୍ଷାତକାର ଅଭ୍ୟାସ ଅଧିବେଶନ',
        description: 'ପ୍ରସ୍ତୁତି ପାଇଁ ନିମ୍ନରେ ଦିଆଯାଇଥିବା ପ୍ରଶ୍ନ ଏବଂ ମଡେଲ୍ ଉତ୍ତରଗୁଡ଼ିକୁ ସମୀକ୍ଷା କରନ୍ତୁ।',
        questionsTitle: 'ସାକ୍ଷାତକାର ପ୍ରଶ୍ନ',
        modelAnswer: 'ମଡੇਲ୍ ଉତ୍ତର',
        prepTipsTitle: 'ପ୍ରସ୍ତୁତି ଟିପ୍ସ',
        confidenceTipsTitle: 'ଆତ୍ମବିଶ୍ୱାସ ଟିପ୍ସ',
      },
    },
  },
  pa: {
    common: { generating: 'ਬਣਾਇਆ ਜਾ ਰਿਹਾ ਹੈ...', language: 'ਭਾਸ਼ਾ', learnMore: 'ਹੋਰ ਜਾਣੋ', error: 'ਗਲਤੀ' },
    header: { settings: 'ਸੈਟਿੰਗਾਂ' },
    footer: { copyright: 'ਸ਼ਕਤੀਕਰਨ ਲਈ ਬਣਾਇਆ ਗਿਆ। © {{year}} ਹਰ ਕਨੈਕਟ। ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।' },
    tabs: { overview: 'ਸੰਖੇਪ ਜਾਣਕਾਰੀ', employment: 'ਰੁਜ਼ਗਾਰ', business: 'ਕਾਰੋਬਾਰ', freelance: 'ਫ੍ਰੀਲਾਂਸ', settings: 'ਸੈਟਿੰਗਾਂ' },
    dashboard: {
      welcomeTitle: 'ਹਰ ਕਨੈਕਟ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
      welcomeSubtitle: 'ਇੱਕ ਸੰਪੂਰਨ ਈਕੋਸਿਸਟਮ ਜੋ ਭਾਰਤੀ ਔਰਤਾਂ ਨੂੰ ਸੁਰੱਖਿਅਤ ਨੌਕਰੀਆਂ ਲੱਭਣ, ਕਾਰੋਬਾਰ ਸ਼ੁਰੂ ਕਰਨ, ਅਤੇ ਨਿਰੰਤਰ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਸੁਰੱਖਿਆ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਸ਼ਕਤੀ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।',
    },
    overview: {
      careerPath: {
        title: 'AI ਕੈਰੀਅਰ ਮਾਰਗ',
        description: 'ਸਾਡੇ AI ਤੋਂ ਇੱਕ ਵਿਅਕਤੀਗਤ ਕੈਰੀਅਰ ਯੋਜਨਾ ਪ੍ਰਾਪਤ ਕਰੋ, ਜੋ ਸਿਰਫ਼ ਤੁਹਾਡੇ ਲਈ ਨੌਕਰੀਆਂ ਅਤੇ ਹੁਨਰਾਂ ਦਾ ਸੁਝਾਅ ਦਿੰਦੀ ਹੈ।',
      },
      jobOpportunities: { title: 'ਨੌਕਰੀ ਦੇ ਮੌਕੇ', description: 'AI-ਸੰਚਾਲਿਤ ਮੈਚਿੰਗ ਦੁਆਰਾ ਪੜ੍ਹੀਆਂ-ਲਿਖੀਆਂ ਅਤੇ ਅਨਪੜ੍ਹ ਔਰਤਾਂ ਲਈ ਪ੍ਰਮਾਣਿਤ ਨੌਕਰੀਆਂ ਤੱਕ ਪਹੁੰਚ ਪ੍ਰਾਪਤ ਕਰੋ।' },
      businessAndEntrepreneurship: { title: 'ਕਾਰੋਬਾਰ ਅਤੇ ਉੱਦਮਤਾ', description: 'ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰਾਂ ਤੇ AI ਫੀਡਬੈਕ ਅਤੇ ਫੰਡਿੰਗ ਅਤੇ ਸਰੋਤਾਂ ਤੇ ਮਾਰਗਦਰਸ਼ਨ ਪ੍ਰਾਪਤ ਕਰੋ।' },
      unmatchedSafety: { title: 'ਬੇਮਿਸਾਲ ਸੁਰੱਖਿਆ', description: 'ਸੁਰੱਖਿਆ-ਪ੍ਰਮਾਣਿਤ ਨੌਕਰੀਆਂ, ਲਾਈਵ ਟਿਕਾਣਾ ਟਰੈਕਿੰਗ, ਅਤੇ ਰੀਅਲ-ਟਾਈਮ ਚੇਤਾਵਨੀਆਂ ਨਾਲ ਭਰੋਸੇ ਨਾਲ ਕੰਮ ਕਰੋ।' },
      fundingAssistance: { title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ', description: 'AI-ਸੰਚਾਲਿਤ ਮਾਰਗਦਰਸ਼ਨ ਨਾਲ ਸਰਕਾਰੀ ਸਕੀਮਾਂ, ਬੈਂਕ ਕਰਜ਼ਿਆਂ, ਅਤੇ ਫਿਨਟੈਕ ਵਿਕਲਪਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ।' },
      aiAssistant: { title: 'AI ਸਹਾਇਕ', description: 'ਤੁਹਾਡਾ 24/7 ਨਿੱਜੀ ਗਾਈਡ ਜੋ ਤੁਹਾਡੇ ਸਾਰੇ ਸਵਾਲਾਂ ਲਈ 24 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਉਪਲਬਧ ਹੈ।' },
      safetyMonitoring: { title: 'ਸੁਰੱਖਿਆ ਨਿਗਰਾਨੀ', description: 'ਜਦੋਂ ਤੁਸੀਂ ਕੰਮ ਲਈ ਯਾਤਰਾ ਕਰਦੇ ਹੋ ਤਾਂ ਤੁਹਾਡੀ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਸੁਰੱਖਿਅਤ ਟਿਕਾਣਾ ਟਰੈਕਿੰਗ ਸਿਸਟਮ।' },
      appSettings: { title: 'ਐਪ ਸੈਟਿੰਗਾਂ', description: 'ਆਪਣੀ ਭਾਸ਼ਾ, ਸੂਚਨਾਵਾਂ, ਅਤੇ ਹੋਰ ਐਪਲੀਕੇਸ਼ਨ ਤਰਜੀਹਾਂ ਨੂੰ ਅਨੁਕੂਲਿਤ ਕਰੋ।' },
      freelance: { title: 'ਫ੍ਰੀਲਾਂਸ ਮਾਰਕੀਟਪਲੇਸ', description: 'ਇੱਕ ਸੁਰੱਖਿਅਤ, ਸਿਰਫ਼-ਔਰਤਾਂ ਲਈ ਪਲੇਟਫਾਰਮ ਵਿੱਚ ਆਪਣੀਆਂ ਸੇਵਾਵਾਂ ਪੇਸ਼ ਕਰੋ, ਪ੍ਰੋਜੈਕਟ ਲੱਭੋ, ਅਤੇ ਰਿਮੋਟ ਤੋਂ ਕਮਾਓ।' }
    },
    employment: {
      professionalJobsTitle: 'ਸਿਫ਼ਾਰਸ਼ ਕੀਤੇ ਪੇਸ਼ੇਵਰ ਰੋਲ',
      localJobsTitle: 'ਨੇੜਲੇ ਘਰ-ਅਧਾਰਤ ਮੌਕੇ',
      applyNowButton: 'ਹੁਣੇ ਅਪਲਾਈ ਕਰੋ',
      safetyRating: 'ਸੁਰੱਖਿਆ ਰੇਟਿੰਗ',
      outOf5Stars: '5 ਸਿਤਾਰਿਆਂ ਵਿੱਚੋਂ',
      via: 'ਰਾਹੀਂ',
      jobType: {
        professional: 'ਪੇਸ਼ੇਵਰ',
        local: 'ਸਥਾਨਕ / ਘਰ-ਅਧਾਰਤ',
      },
      jobDescriptionForm: {
        title: 'AI ਨੌਕਰੀ ਵੇਰਵਾ ਜੇਨਰੇਟਰ',
        description: 'ਉੱਦਮੀਆਂ ਲਈ: ਇੱਕ ਪੇਸ਼ੇਵਰ ਨੌਕਰੀ ਦਾ ਵੇਰਵਾ ਤਿਆਰ ਕਰਨ ਲਈ ਇੱਕ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ ਅਤੇ ਕੀਵਰਡ ਦਰਜ ਕਰੋ।',
        jobTitleLabel: 'ਅਹੁਦੇ ਦਾ ਨਾਮ',
        jobTitlePlaceholder: 'ਜਿਵੇਂ, ਮਾਸਟਰ ਦਰਜ਼ੀ',
        keywordsLabel: 'ਕੀਵਰਡਸ',
        keywordsPlaceholder: 'ਜਿਵੇਂ, ਕਟਾਈ, ਸਿਲਾਈ, ਪੈਟਰਨ ਬਣਾਉਣਾ, ਟੀਮ ਦੀ ਨਿਗਰਾਨੀ',
        error: { missingFields: 'ਕਿਰਪਾ ਕਰਕੇ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ ਅਤੇ ਕੀਵਰਡ ਦੋਵੇਂ ਪ੍ਰਦਾਨ ਕਰੋ।', generationFailed: 'ਨੌਕਰੀ ਦਾ ਵੇਰਵਾ ਤਿਆਰ ਕਰਨ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।' },
      },
      generateDescriptionButton: 'ਵੇਰਵਾ ਤਿਆਰ ਕਰੋ',
      generatedJobDescription: { title: 'ਤਿਆਰ ਕੀਤਾ ਗਿਆ ਨੌਕਰੀ ਦਾ ਵੇਰਵਾ' },
      familySafety: {
        title: 'ਪਰਿਵਾਰਕ ਸੁਰੱਖਿਆ ਸਿੰਕ',
        description: 'ਭਰੋਸੇਯੋਗ ਸੰਪਰਕਾਂ ਨਾਲ ਆਪਣਾ ਲਾਈਵ ਟਿਕਾਣਾ ਅਤੇ ਕੰਮ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਸਾਂਝੀ ਕਰਕੇ ਪਰਿਵਾਰਕ ਵਿਸ਼ਵਾਸ ਬਣਾਓ।',
        liveLocation: 'ਲਾਈਵ ਟਿਕਾਣਾ ਸਾਂਝਾ ਕਰੋ',
        shareSchedule: {
          label: 'ਮੇਰੀ ਕੰਮ ਦੀ ਸਮਾਂ-ਸਾਰਣੀ ਸਾਂਝੀ ਕਰੋ',
          description: 'ਮਨ ਦੀ ਸ਼ਾਂਤੀ ਲਈ ਵਿਕਲਪਿਕ ਤੌਰ ਤੇ ਆਪਣੇ ਕੰਮ ਦੇ ਘੰਟੇ ਸਾਂਝੇ ਕਰੋ।'
        }
      },
      monitoring: {
        title: 'ਸੁਰੱਖਿਆ ਨਿਗਰਾਨੀ',
        description: 'ਨੌਕਰੀ ਲਈ ਯਾਤਰਾ ਕਰਦੇ ਸਮੇਂ ਆਪਣੀ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਣ ਲਈ ਲਾਈਵ ਨਿਗਰਾਨੀ ਨੂੰ ਸਮਰੱਥ ਬਣਾਓ।',
        enableMonitoring: 'ਨਿਗਰਾਨੀ ਨੂੰ ਸਮਰੱਥ ਬਣਾਓ',
        monitoringActive: 'ਨਿਗਰਾਨੀ ਸਰਗਰਮ ਹੈ',
        sendAlertButton: 'ਐਮਰਜੈਂਸੀ ਚੇਤਾਵਨੀ ਭੇਜੋ',
        status: { title: 'ਸਥਿਤੀ: ਸੁਰੱਖਿਅਤ ਅਤੇ ਨਿਗਰਾਨੀ ਹੇਠ', description: 'ਤੁਹਾਡਾ ਟਿਕਾਣਾ ({{lat}}, {{long}}) ਟਰੈਕ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ। ਅਸੁਰੱਖਿਅਤ ਖੇਤਰ ਵਿੱਚ ਭਟਕਣ ਦੀ ਸਥਿਤੀ ਵਿੱਚ, ਤੁਹਾਡੇ ਐਮਰਜੈਂਸੀ ਸੰਪਰਕਾਂ ਨੂੰ ਸੁਚੇਤ ਕੀਤਾ ਜਾਵੇਗਾ।' },
        enabled: { title: 'ਨਿਗਰਾਨੀ ਸਮਰੱਥ', description: 'ਤੁਹਾਡਾ ਟਿਕਾਣਾ ਹੁਣ ਸੁਰੱਖਿਅਤ ਢੰਗ ਨਾਲ ਨਿਗਰਾਨੀ ਹੇਠ ਹੈ।' },
        disabled: { title: 'ਨਿਗਰਾਨੀ ਅਯੋਗ', description: 'ਟਿਕਾਣਾ ਟਰੈਕਿੰਗ ਬੰਦ ਕਰ ਦਿੱਤੀ ਗਈ ਹੈ।' },
        error: { title: 'ਟਿਕਾਣਾ ਗਲਤੀ', unknown: 'ਤੁਹਾਡਾ ਟਿਕਾਣਾ ਪ੍ਰਾਪਤ ਕਰਦੇ ਸਮੇਂ ਇੱਕ ਅਣਜਾਣ ਗਲਤੀ ਆਈ।', permissionDenied: 'ਇਸ ਵਿਸ਼ੇਸ਼ਤਾ ਦੀ ਵਰਤੋਂ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਆਪਣੇ ਬ੍ਰਾਊਜ਼ਰ ਸੈਟਿੰਗਾਂ ਵਿੱਚ ਟਿਕਾਣਾ ਪਹੁੰਚ ਦੀ ਆਗਿਆ ਦਿਓ।', unavailable: 'ਤੁਹਾਡੀ ਟਿਕਾਣਾ ਜਾਣਕਾਰੀ ਇਸ ਵੇਲੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ।' },
      },
    },
    business: {
      generator: { title: 'AI ਕਾਰੋਬਾਰ ਯੋਜਨਾ ਜੇਨਰੇਟਰ', description: 'ਇੱਕ ਸਧਾਰਨ ਵਿਚਾਰ ਦਰਜ ਕਰੋ, ਇਸਨੂੰ AI ਨਾਲ ਇੱਕ ਵਿਸਤ੍ਰਿਤ ਪ੍ਰੋਂਪਟ ਵਿੱਚ ਸੁਧਾਰੋ, ਅਤੇ ਫਿਰ ਇੱਕ ਪੂਰੀ ਕਾਰੋਬਾਰੀ ਯੋਜਨਾ ਤਿਆਰ ਕਰੋ।' },
      recorder: { recordIdea: 'ਵਿਚਾਰ ਰਿਕਾਰਡ ਕਰੋ', stop: 'ਰੋਕੋ', transcribing: 'ਲਿਪੀਅੰਤਰਨ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...' },
      generatePromptButton: 'ਪ੍ਰੋਂਪਟ ਤਿਆਰ ਕਰੋ',
      ideaLabel: 'ਤੁਹਾਡਾ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ',
      ideaPlaceholder: "ਜਿਵੇਂ, 'ਪੇਂਡੂ ਔਰਤਾਂ ਦੁਆਰਾ ਹੱਥ ਨਾਲ ਬਣੇ ਸ਼ਿਲਪਕਾਰੀ ਵੇਚਣ ਲਈ ਇੱਕ ਐਪ' ਜਾਂ ਵੌਇਸ ਰਿਕਾਰਡਰ ਦੀ ਵਰਤੋਂ ਕਰੋ।",
      ideaHelpText: 'ਇੱਕ ਸਧਾਰਨ ਵਿਚਾਰ ਨਾਲ ਸ਼ੁਰੂ ਕਰੋ, ਫਿਰ ਇੱਕ ਬਿਹਤਰ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ AI ਨੂੰ ਇਸਨੂੰ ਵਧਾਉਣ ਦੇਣ ਲਈ "ਪ੍ਰੋਂਪਟ ਤਿਆਰ ਕਰੋ" ਤੇ ਕਲਿੱਕ ਕਰੋ।',
      generatePlanButton: 'ਕਾਰੋਬਾਰੀ ਯੋਜਨਾ ਤਿਆਰ ਕਰੋ',
      generatedPlan: { title: 'AI-ਤਿਆਰ ਕੀਤੀ ਕਾਰੋਬਾਰੀ ਯੋਜਨਾ', playAlt: 'ਕਾਰੋਬਾਰੀ ਯੋਜਨਾ ਚਲਾਓ' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿਡੀ ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'ਵਿੱਤੀ ਆਜ਼ਾਦੀ ਦੇ ਸਾਧਨ',
        button: 'ਸਾਧਨ ਦੀ ਵਰਤੋਂ ਕਰੋ',
        tools: {
          sipCalculator: {
            title: 'SIP ਕੈਲਕੁਲੇਟਰ',
            description: 'ਲੰਬੇ ਸਮੇਂ ਦੇ ਟੀਚਿਆਂ ਲਈ ਆਪਣੇ ਮਿਊਚੁਅਲ ਫੰਡ ਨਿਵੇਸ਼ਾਂ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।',
          },
          autoSaving: {
            title: 'ਪਿਗੀ ਬੈਂਕ ਆਟੋ-ਸੇਵਿੰਗ',
            description: 'ਆਪਣੀ ਬੱਚਤ ਬਣਾਉਣ ਲਈ ਸਵੈਚਲਿਤ ਤੌਰ ਤੇ ਛੋਟੀਆਂ ਰਕਮਾਂ ਬਚਾਓ।',
          },
          insurance: {
            title: 'ਬੀਮਾ ਜਾਗਰੂਕਤਾ',
            description: 'ਆਪਣੇ ਪਰਿਵਾਰ ਅਤੇ ਕਾਰੋਬਾਰ ਦੀ ਸੁਰੱਖਿਆ ਲਈ ਬੀਮੇ ਬਾਰੇ ਜਾਣੋ।',
          },
          loanComparison: {
            title: 'ਲੋਨ ਤੁਲਨਾ ਇੰਜਣ',
            description: 'ਵੱਖ-ਵੱਖ ਬੈਂਕਾਂ ਅਤੇ NBFCs ਤੋਂ ਲੋਨ ਪੇਸ਼ਕਸ਼ਾਂ ਦੀ ਤੁਲਨਾ ਕਰੋ।',
          },
          emiPlanner: {
            title: 'EMI ਯੋਜਨਾਕਾਰ',
            description: 'ਆਪਣੀਆਂ ਮਹੀਨਾਵਾਰ ਲੋਨ ਕਿਸ਼ਤਾਂ ਦੀ ਗਣਨਾ ਕਰੋ ਅਤੇ ਆਪਣੇ ਬਜਟ ਦੀ ਯੋਜਨਾ ਬਣਾਓ।',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਵਿਸਤ੍ਰਿਤ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਪ੍ਰਦਾਨ ਕਰੋ (ਘੱਟੋ-ਘੱਟ 20 ਅੱਖਰ)।',
        planGenerationFailed: 'ਕਾਰੋਬਾਰੀ ਯੋਜਨਾ ਤਿਆਰ ਕਰਨ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
        ideaTooShortForPrompt: { title: 'ਵਿਚਾਰ ਬਹੁਤ ਛੋਟਾ ਹੈ', description: 'ਕਿਰਪਾ ਕਰਕੇ ਪਹਿਲਾਂ ਇੱਕ ਸੰਖੇਪ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਰਜ ਕਰੋ (ਘੱਟੋ-ਘੱਟ 10 ਅੱਖਰ)।' },
        ideaTooShortForBranding: 'ਬ੍ਰਾਂਡਿੰਗ ਬਣਾਉਣ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਸੰਖੇਪ ਵਪਾਰਕ ਵਿਚਾਰ (ਘੱਟੋ ਘੱਟ 10 ਅੱਖਰ) ਪ੍ਰਦਾਨ ਕਰੋ।',
        brandingGenerationFailed: 'ਬ੍ਰਾਂਡਿੰਗ ਸੰਪਤੀਆਂ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
        promptGenerationFailed: { title: 'ਪ੍ਰੋਂਪਟ ਤਿਆਰ ਕਰਨ ਵਿੱਚ ਅਸਫਲ', description: 'ਇੱਕ ਬਿਹਤਰ ਪ੍ਰੋਂਪਟ ਤਿਆਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।' },
        transcriptionFailed: { title: 'ਲਿਪੀਅੰਤਰਨ ਅਸਫਲ', description: 'ਆਡੀਓ ਦਾ ਲਿਪੀਅੰਤਰਨ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।' },
        microphoneError: { title: 'ਮਾਈਕ੍ਰੋਫੋਨ ਗਲਤੀ', description: 'ਮਾਈਕ੍ਰੋਫੋਨ ਤੱਕ ਪਹੁੰਚ ਨਹੀਂ ਕੀਤੀ ਜਾ ਸਕੀ। ਕਿਰਪਾ ਕਰਕੇ ਅਨੁਮਤੀਆਂ ਦੀ ਜਾਂਚ ਕਰੋ।' },
        playbackFailed: { title: 'ਪਲੇਬੈਕ ਅਸਫਲ', description: 'ਕਾਰੋਬਾਰੀ ਯੋਜਨਾ ਲਈ ਆਡੀਓ ਤਿਆਰ ਨਹੀਂ ਕੀਤਾ ਜਾ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।' },
      },
    },
    freelance: {
      title: 'ਸਿਰਫ਼-ਔਰਤਾਂ ਲਈ ਫ੍ਰੀਲਾਂਸਰ ਮਾਰਕੀਟਪਲੇਸ',
      description: 'ਇੱਕ ਸੁਰੱਖਿਅਤ ਅਤੇ ਸਹਾਇਕ ਭਾਈਚਾਰੇ ਵਿੱਚ ਆਪਣੀਆਂ ਸੇਵਾਵਾਂ ਪੇਸ਼ ਕਰੋ, ਪ੍ਰੋਜੈਕਟ ਲੱਭੋ, ਅਤੇ ਰਿਮੋਟ ਤੋਂ ਕਮਾਓ।',
      featuredFreelancers: {
        title: 'ਵਿਸ਼ੇਸ਼ ਫ੍ਰੀਲਾਂਸਰ',
        viewProfile: 'ਪ੍ਰੋਫਾਈਲ ਵੇਖੋ',
        rating: 'ਰੇਟਿੰਗ',
        reviews: 'ਸਮੀਖਿਆਵਾਂ'
      },
      availableProjects: {
        title: 'ਉਪਲਬਧ ਪ੍ਰੋਜੈਕਟ',
        apply: 'ਅਪਲਾਈ ਕਰੋ',
        budget: 'ਬਜਟ'
      },
      createProfile: {
        title: 'ਇੱਕ ਫ੍ਰੀਲਾਂਸਰ ਬਣੋ',
        description: 'ਆਪਣੀਆਂ ਸੇਵਾਵਾਂ ਪੇਸ਼ ਕਰਨ ਲਈ ਤਿਆਰ ਹੋ? ਹੁਣੇ ਆਪਣਾ ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ ਅਤੇ ਗਾਹਕਾਂ ਨਾਲ ਜੁੜਨਾ ਸ਼ੁਰੂ ਕਰੋ।',
        button: 'ਆਪਣਾ ਪ੍ਰੋਫਾਈਲ ਬਣਾਓ'
      },
      profiles: {
        writer: { name: 'ਪ੍ਰिया ਐਸ.', skill: 'ਸਮੱਗਰੀ ਲੇਖਕ' },
        designer: { name: 'ਅੰਜਲੀ ਕੇ.', skill: 'ਗ੍ਰਾਫਿਕ ਡਿਜ਼ਾਈਨਰ' },
        cook: { name: 'ਸੁਨੀਤਾ ਐਮ.', skill: 'ਘਰੇਲੂ ਰਸੋਈਆ' }
      },
      projects: {
        logoDesign: {
          title: 'ਨਵੇਂ ਕੈਫੇ ਲਈ ਲੋਗੋ ਡਿਜ਼ਾਈਨ',
          description: 'ਸਾਨੂੰ ਮੁੰਬਈ ਵਿੱਚ ਖੁੱਲ੍ਹ ਰਹੇ ਸਾਡੇ ਨਵੇਂ ਕੈਫੇ ਲਈ ਇੱਕ ਆਧੁਨਿਕ ਅਤੇ ਦੋਸਤਾਨਾ ਲੋਗੋ ਦੀ ਲੋੜ ਹੈ। ਇੱਕ ਸਿਰਜਣਾਤਮਕ ਡਿਜ਼ਾਈਨਰ ਦੀ ਭਾਲ ਵਿੱਚ।'
        },
        blogWriting: {
          title: 'ਸਿਹਤ ਵਿਸ਼ਿਆਂ ਤੇ ਬਲੌਗ ਲੇਖ',
          description: 'ਔਰਤਾਂ ਦੀ ਸਿਹਤ ਅਤੇ ਤੰਦਰੁਸਤੀ ਤੇ 5 ਚੰਗੀ ਤਰ੍ਹਾਂ ਖੋਜ ਕੀਤੇ ਬਲੌਗ ਪੋਸਟ (ਹਰੇਕ 800 ਸ਼ਬਦ) ਲਿਖਣ ਲਈ ਇੱਕ ਲੇਖਕ ਦੀ ਭਾਲ ਵਿੱਚ।'
        },
        translation: {
          title: 'ਇੱਕ ਦਸਤਾਵੇਜ਼ ਦਾ ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਹਿੰਦੀ ਵਿੱਚ ਅਨੁਵਾਦ ਕਰੋ',
          description: 'ਸਾਡੇ ਕੋਲ ਇੱਕ 10-ਪੰਨਿਆਂ ਦਾ ਉਪਭੋਗਤਾ ਮੈਨੂਅਲ ਹੈ ਜਿਸਨੂੰ ਸਾਡੀ ਐਪ ਲਈ ਅੰਗਰੇਜ਼ੀ ਤੋਂ ਹਿੰਦੀ ਵਿੱਚ ਸਹੀ ਢੰਗ ਨਾਲ ਅਨੁਵਾਦ ਕਰਨ ਦੀ ਲੋੜ ਹੈ।'
        }
      }
    },
    settings: {
      title: 'ਐਪਲੀਕੇਸ਼ਨ ਸੈਟਿੰਗਾਂ',
      description: 'ਆਪਣੀ ਭਾਸ਼ਾ, ਸੂਚਨਾ, ਅਤੇ ਥీਮ ਤਰਜੀਹਾਂ ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ।',
      language: { label: 'ਭਾਸ਼ਾ', placeholder: 'ਭਾਸ਼ਾ ਚੁਣੋ' },
      notifications: { label: 'ਪੁਸ਼ ਸੂਚਨਾਵਾਂ', description: 'ਨਵੀਆਂ ਨੌਕਰੀਆਂ ਅਤੇ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ ਬਾਰੇ ਅਪਡੇਟ ਪ੍ਰਾਪਤ ਕਰੋ।' },
      darkMode: { label: 'ਡਾਰਕ ਮੋਡ', description: 'ਲਾਈਟ ਅਤੇ ਡਾਰਕ ਥీਮਾਂ ਵਿਚਕਾਰ ਸਵਿਚ ਕਰੋ।' },
    },
    assistant: {
      title: '24/7 AI ਸਹਾਇਕ',
      description: 'ਤੁਹਾਡਾ ਨਿੱਜੀ ਗਾਈਡ। ਮੈਨੂੰ ਆਪਣੀ ਮਾਤ ਭਾਸ਼ਾ ਵਿੱਚ ਕੁਝ ਵੀ ਪੁੱਛੋ।',
      open: 'AI ਸਹਾਇਕ ਖੋਲ੍ਹੋ',
      selectLanguagePlaceholder: 'ਇੱਕ ਭਾਸ਼ਾ ਚੁਣੋ',
      inputPlaceholder: 'ਆਪਣਾ ਸੁਨੇਹਾ ਟਾਈਪ ਕਰੋ...',
      error: 'ਮਾਫ ਕਰਨਾ, ਮੈਂ ਤੁਹਾਡੀ ਬੇਨਤੀ ਦੀ ਪ੍ਰਕਿਰਿਆ ਨਹੀਂ ਕਰ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    },
    careerAdvisor: {
      title: 'AI ਕੈਰੀਅਰ ਸਲਾਹਕਾਰ',
      description: 'ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਹੈ, ਇਹ ਨਹੀਂ ਜਾਣਦੇ? ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਦੱਸੋ, ਅਤੇ ਸਾਡਾ AI ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਵਿਅਕਤੀਗਤ ਕੈਰੀਅਰ ਯੋਜਨਾ ਤਿਆਰ ਕਰੇਗਾ।',
      skillsLabel: 'ਤੁਹਾਡੇ ਹੁਨਰ',
      skillsPlaceholder: 'ਜਿਵੇਂ, ਖਾਣਾ ਬਣਾਉਣਾ, ਸਫਾਈ ਕਰਨਾ, ਥੋੜ੍ਹਾ ਪੜ੍ਹ ਸਕਦੀ ਹਾਂ',
      interestsLabel: 'ਤੁਹਾਡੀਆਂ ਰੁਚੀਆਂ',
      interestsPlaceholder: 'ਜਿਵੇਂ, ਕੱਪੜੇ ਬਣਾਉਣਾ, ਲੋਕਾਂ ਦੀ ਮਦਦ ਕਰਨਾ, ਗੱਡੀ ਚਲਾਉਣਾ',
      button: 'ਮੇਰੀ ਕੈਰੀਅਰ ਯੋਜਨਾ ਪ੍ਰਾਪਤ ਕਰੋ',
      errors: {
        missingFields: 'ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਬਾਰੇ ਦੱਸੋ।',
        generationFailed: 'ਕੈਰੀਅਰ ਯੋਜਨਾ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      },
      results: {
        jobSuggestions: {
          title: 'ਸਿਫਾਰਸ਼ ਕੀਤੇ ਗਏ ਨੌਕਰੀ ਦੇ ਰੋਲ',
          immediateFit: 'ਤੁਰੰਤ ਫਿੱਟ',
        },
        skillPlan: {
          title: 'ਤੁਹਾਡੀ ਹੁਨਰ ਵਿਕਾਸ ਯੋਜਨਾ',
          nextStep: 'ਇੱਕ ਬਿਹਤਰ ਕੈਰੀਅਰ ਵੱਲ ਤੁਹਾਡਾ ਅਗਲਾ ਕਦਮ',
        },
        futureCareers: {
          title: 'ਤੁਹਾਡਾ ਭਵਿੱਖ ਦਾ ਕੈਰੀਅਰ ਮਾਰਗ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ਇੰਟਰਵਿਊ ਸਿਮੂਲੇਟਰ',
      description: 'ਆਪਣੇ ਅਗਲੇ ਨੌਕਰੀ ਦੇ ਇੰਟਰਵਿਊ ਲਈ ਅਭਿਆਸ ਕਰੋ। ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਇੱਕ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ ਦਰਜ ਕਰੋ।',
      jobTitleLabel: 'ਅਭਿਆਸ ਲਈ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ',
      jobTitlePlaceholder: 'ਜਿਵੇਂ, "ਰਿਐਕਟ ਡਿਵੈਲਪਰ" ਜਾਂ "ਸਟੋਰ ਹੈਲਪਰ"',
      button: 'ਅਭਿਆਸ ਸੈਸ਼ਨ ਸ਼ੁਰੂ ਕਰੋ',
      errors: {
        missingJobTitle: 'ਸਿਮੂਲੇਸ਼ਨ ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਕਿਰਪਾ ਕਰਕੇ ਇੱਕ ਨੌਕਰੀ ਦਾ ਸਿਰਲੇਖ ਦਰਜ ਕਰੋ।',
        generationFailed: 'ਇੰਟਰਵਿਊ ਸੈਸ਼ਨ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      },
      results: {
        title: 'ਤੁਹਾਡਾ ਇੰਟਰਵਿਊ ਅਭਿਆਸ ਸੈਸ਼ਨ',
        description: 'ਤਿਆਰੀ ਲਈ ਹੇਠਾਂ ਦਿੱਤੇ ਸਵਾਲਾਂ ਅਤੇ ਮਾਡਲ ਜਵਾਬਾਂ ਦੀ ਸਮੀਖਿਆ ਕਰੋ।',
        questionsTitle: 'ਇੰਟਰਵਿਊ ਦੇ ਸਵਾਲ',
        modelAnswer: 'ਮਾਡਲ ਜਵਾਬ',
        prepTipsTitle: 'ਤਿਆਰੀ ਦੇ ਸੁਝਾਅ',
        confidenceTipsTitle: 'ਆਤਮ-ਵਿਸ਼ਵਾਸ ਦੇ ਸੁਝਾਅ',
      },
    },
  },
  sat: {
    common: { generating: 'ତିଆରି କରାଯାଉଛି...', language: 'ଭାଷା', learnMore: 'ଅଧିକ ଜାଣନ୍ତୁ', error: 'ତ୍ରୁଟି' },
    header: { settings: 'ସେଟିଂସ' },
    footer: { copyright: 'ସଶକ୍ତିକରଣ ପାଇଁ ତିଆରି। © {{year}} ହର୍ କନେକ୍ଟ। ସମସ୍ତ ଅଧିକାର ସୁରକ୍ଷିତ।' },
    tabs: { overview: 'ପର୍ଯ୍ୟବେକ୍ଷଣ', employment: 'ନିଯୁକ୍ତି', business: 'ବ୍ୟବସାୟ', freelance: 'ଫ୍ରିଲାନ୍ସ', settings: 'ସେଟିଂସ' },
    dashboard: {
      welcomeTitle: 'ହର୍ କନେକ୍ଟକୁ ସ୍ୱାଗତ',
      welcomeSubtitle: 'ଏକ ସମ୍ପୂର୍ଣ୍ଣ ପରିବେଶ ଯାହା ଭାରତୀୟ ମହିଳାମାନଙ୍କୁ ସୁରକ୍ଷିତ ଚାକିରି ଖୋଜିବା, ବ୍ୟବସାୟ ଆରମ୍ଭ କରିବା ଏବଂ ନିରନ୍ତର ମାର୍ଗଦର୍ଶନ ଓ ସୁରକ୍ଷା ପାଇବା ପାଇଁ ସଶକ୍ତ କରେ।',
    },
    overview: {
      careerPath: {
        title: 'AI କ୍ୟାରିଅର୍ ପଥ',
        description: 'ଆମ AI ରୁ ଏକ ବ୍ୟକ୍ତିଗତ କ୍ୟାରିଅର୍ ଯୋਜନା ପାଆନ୍ତୁ, ଯାହା କେବଳ ଆପଣଙ୍କ ପାଇଁ ଚାକିରି ଏବଂ କୌଶଳ ପରାମର୍ଶ ଦେଇଥାଏ।',
      },
      jobOpportunities: { title: 'ଚାକିରି ସୁଯୋଗ', description: 'AI-ଚାଳିତ ମେଳଣ ଦ୍ୱାରਾ ଶିକ୍ଷିତ ଓ ଅଶିକ୍ଷିତ ମହିଳାଙ୍କ ପାଇଁ ପ୍ରମାଣିତ ଚାକିରି ପାଆନ୍ତୁ।' },
      businessAndEntrepreneurship: { title: 'ବ୍ୟବସାୟ ଓ ଉଦ୍ୟମିତା', description: 'ଆପଣଙ୍କ ବ୍ୟବସାୟିକ ଧାରଣା ଉପରେ AI ମତାମତ ଏବଂ ପାଣ୍ଠି ଓ ସମ୍ବଳ ଉପରେ ମାର୍ଗଦର୍ଶନ ପାଆନ୍ତୁ।' },
      unmatchedSafety: { title: 'ଅତୁଳନୀୟ ସୁରକ୍ଷା', description: 'ସୁରକ୍ଷା-ପ੍ਰਮਾଣିତ ଚାକିରି, ଲାଇଭ ଲୋକେସନ ଟ୍ରାକିଂ ଏବଂ ରିଅଲ-ଟାଇମ ଆਲର୍ਟ ସହିତ ଆତ୍ମବିଶ୍ୱାସର ସହିତ କାମ କରନ୍ତୁ।' },
      fundingAssistance: { title: 'ପାଣ୍ଠି ସହାୟତା', description: 'AI-ଚାଳିତ ମାର୍ଗଦର୍ଶନ ସହିତ ସରକାରୀ ଯୋਜନା, ବ୍ୟାଙ୍କ ଋଣ ଏବଂ ଫିନଟେକ ବିକଳ୍ପଗୁଡ଼ିକୁ ଅନୁସନ୍ଧାନ କରନ୍ତୁ।' },
      aiAssistant: { title: 'AI ସହାୟକ', description: 'ଆପଣଙ୍କ ସମସ୍ତ ପ୍ରଶ୍ନ ପାଇଁ ୨୪ଟି ଭାରତୀୟ ଭାଷାରେ ଉପଲବ୍ଧ ଆପଣଙ୍କ ୨୪/୭ ବ୍ୟକ୍ତିଗତ ଗାଇଡ।' },
      safetyMonitoring: { title: 'ସୁରକ୍ଷା ପର୍ଯ୍ୟବେକ୍ଷଣ', description: 'କାମ ପାଇଁ ଯାତ୍ରା କରିବାବେଳେ ଆପଣଙ୍କ ସୁରକ୍ଷା ସୁନିଶ୍ਚିତ କରିବା ପାଇଁ ସୁରକ୍ଷିତ ଲୋକେସନ ଟ୍ରାକିଂ ସିଷ୍ଟମ।' },
      appSettings: { title: 'ଆପ ସେଟିଂସ', description: 'ଆପଣଙ୍କ ଭାଷା, ବିଜ୍ଞਪ୍ତି ଏବଂ ଅନ୍ୟ ଆପ୍ଲିକେସନ ପସନ୍ଦଗୁଡ଼ିକୁ କଷ୍ଟମାଇଜ କରନ୍ତୁ।' },
      freelance: { title: 'ଫ୍ରିଲାନ୍ସ ବଜାର', description: 'ଏକ ସୁରକ୍ଷିତ, କେବଳ ମହିଳାଙ୍କ ପାଇଁ ମଞ୍ଚରେ ଆପଣଙ୍କ ସେବା ପ୍ରଦਾਨ କରନ୍ତୁ, ପ୍ରକଳ୍ପ ଖୋଜନ୍ତୁ ଏବଂ ଦୂରରୁ ରୋଜଗାର କରନ୍ତୁ।' }
    },
    employment: {
      professionalJobsTitle: 'ସୁପାରିଶ କରାଯାଇଥିବା ବୃତ୍ତିଗତ ଭୂମିକା',
      localJobsTitle: 'ନିକଟସ୍ଥ ଘର-ଆଧାରିତ ସୁଯୋଗ',
      applyNowButton: 'ଏବେ ଆବେਦନ କରନ୍ତୁ',
      safetyRating: 'ସୁରକ୍ଷା ରେଟିଂ',
      outOf5Stars: '୫ ତାରକା ମଧ୍ୟରୁ',
      via: 'ମାଧ୍ୟମରେ',
      jobType: {
        professional: 'ବୃତ୍ତିଗତ',
        local: 'ସ୍ଥାନୀୟ / ଘର-ଆଧାରିତ',
      },
      jobDescriptionForm: {
        title: 'AI ଚାକିରି ବିବରଣୀ ଜେନେରେଟର',
        description: 'ଉଦ୍ୟମୀଙ୍କ ପାଇଁ: ଏକ ପੇਸਾਦਾਰ ଚାକିରି ବିବରଣୀ ଜେନେରେਟ କରିବା ପାଇଁ ଚାକିରିର ଶୀର୍ଷକ ଏବଂ କୀୱାର୍ଡ ଦିଅନ୍ତୁ।',
        jobTitleLabel: 'ପଦବୀର ନାମ',
        jobTitlePlaceholder: 'ଉଦା., ମାଷ୍ଟର ଟେਲର',
        keywordsLabel: 'କୀୱାର୍ଡସ',
        keywordsPlaceholder: 'ଉଦା., କାଟିବା, ସିଲେଇ କରିବା, ପ୍ୟାਟର୍ନ ତିଆରି କରିବା, ଟିମ ପର୍ଯ୍ୟବେକ୍ଷଣ',
        error: { missingFields: 'ଦୟାକରି ଚାକିରି ଶୀର୍ଷକ ଏବଂ କୀୱାର୍ଡ ଉଭୟ ପ୍ରଦਾਨ କରନ୍ତୁ।', generationFailed: 'ਚਾਕਿਰੀ ବିବରଣୀ ଜେନେରେਟ କରିବାରେ ବିଫଳ। ਦਯਾକରି ਪੁଣି ਚੇଷ୍ଟਾ କରନ୍ତୁ।' },
      },
      generateDescriptionButton: 'ବିବରଣୀ ଜେନେରେਟ କରନ୍ତୁ',
      generatedJobDescription: { title: 'ଜେନେରେਟ ହୋଇଥିବା ଚାକିରି ବିବରଣୀ' },
      familySafety: {
        title: 'ପରିବାର ସୁରକ୍ଷା ସିଙ୍କ୍',
        description: 'ବିଶ୍ୱସ୍ତ ଯୋଗାଯੋଗ ସହିତ ଆପଣଙ୍କର ଲାଇଭ୍ ସ୍ଥାନ ଏବଂ କାର୍ଯ୍ୟସୂଚୀ ସେୟାର କରି ପରିବାରର ବିଶ୍ୱାସ ସୃଷ୍ଟି କରନ୍ତୁ।',
        liveLocation: 'ଲାଇଭ୍ ସ୍ଥାନ ସେୟାର କରନ୍ତୁ',
        shareSchedule: {
          label: 'ମୋର କାର୍ଯ୍ୟସୂଚୀ ସେୟାର କରନ୍ତୁ',
          description: 'ମନର ଶାନ୍ତି ପାଇଁ ଆପଣଙ୍କ କାର୍ଯ୍ୟ ସମୟ ଇଚ୍ଛାଧୀନ ଭାବରେ ସେୟାର କରନ୍ତୁ।'
        }
      },
      monitoring: {
        title: 'ସୁରକ୍ଷା ପର୍ଯ୍ୟବେକ୍ଷଣ',
        description: 'ਚਾਕਿਰੀ ପାଇଁ ଯାତ୍ରା କରିବାବେଳେ ଆପଣଙ୍କ ସୁରକ୍ଷା ସୁନିଶ୍ਚିତ କରିବା ପାଇଁ ଲାଇଭ୍ ମନିਟରିଂ ସକ୍ଷମ କରନ୍ତୁ।',
        enableMonitoring: 'ମନିਟରିଂ ସକ୍ଷମ କରନ୍ତୁ',
        monitoringActive: 'ମନିਟରିଂ ସକ୍ରିୟ',
        sendAlertButton: 'ଜରୁରୀକାଳୀନ ସତର୍କତା ପଠାନ୍ତୁ',
        status: { title: 'ସ୍ଥିତି: ସୁରକ୍ଷିତ ଓ ପର୍ଯ୍ୟବେକ୍ଷଣରେ', description: 'ଆପଣଙ୍କ ସ୍ଥାନ ({{lat}}, {{long}}) ଟ୍ରାକ୍ କରାଯାଉଛି। ଅସୁରକ୍ଷିତ ଅଞ୍ଚଳକୁ ବିਚ୍ୟୁତ ହେଲେ, ଆପଣଙ୍କ ଜରୁରୀକାଳୀନ ଯੋਗਾଯੋਗକୁ ସତର୍କ କରାଯିବ।' },
        enabled: { title: 'ମନିਟରିଂ ସକ୍ଷମ ହୋଇଛି', description: 'ଆପଣଙ୍କ ସ୍ଥାନ ଏବେ ସୁରକ୍ଷିତ ଭାବରେ ପର୍ଯ୍ୟବେକ୍ଷଣ କରାଯାଉଛି।' },
        disabled: { title: 'ମନିਟରିଂ ଅକ୍ଷମ ହୋଇଛି', description: 'ସ୍ଥାନ ଟ୍ରାକିଂ ବନ୍ଦ କରିଦିଆଯାଇଛି।' },
        error: { title: 'ସ୍ଥାନ ତ୍ରୁଟି', unknown: 'ଆପଣଙ୍କ ସ୍ଥାନ ପାଇବା ବେଳେ ଏକ ଅଜ୍ଞାତ ତ୍ରୁଟି ଘଟିଛି।', permissionDenied: 'ଏହି ସୁବିଧା ବ୍ୟବହାର କରିବାକୁ ଦୟାକରି ଆପଣଙ୍କ ବ୍ରାଉଜର ସେଟିଂସରେ ସ୍ଥାନ ଅନୁମତି ଦିଅନ୍ତୁ।', unavailable: 'ଆପଣଙ୍କ ସ୍ଥାନ ସୂଚନା ବର୍ତ୍ତମਾਨ ଅନୁਪਲବ୍ଧ।' },
      },
    },
    business: {
      generator: { title: 'AI ବ୍ୟବସାୟ ଯੋਜਨਾ ଜେନେରେଟର', description: 'ଏକ ସରଳ ଧାରଣା ଦିଅନ୍ତୁ, ଏହାକୁ AI ସହିତ ଏକ ବିସ୍ତୃତ ਪ੍ਰाम्प्टରେ ପରିମାର୍ਜନ କରନ୍ତୁ, ଏବଂ ତା’ପରେ ଏକ ସମ୍ପୂର୍ଣ୍ଣ ବ୍ୟବସାୟ ଯੋਜਨਾ ପ୍ରସ୍ତୁତ କରନ୍ତୁ।' },
      recorder: { recordIdea: 'ଧାରଣା ରେକର୍ଡ କରନ୍ତୁ', stop: 'ବନ୍ଦ କରନ୍ତୁ', transcribing: 'ଟ୍ରାନ୍ସକ੍ਰାଇବ କରାଯାଉଛି...' },
      generatePromptButton: 'ਪ੍ਰाम्प्ट ଜେନେରେଟ କରନ୍ତୁ',
      ideaLabel: 'ଆପଣଙ୍କ ବ୍ୟବସାୟିକ ଧାରଣା',
      ideaPlaceholder: "ଉଦਾ., 'ଗ୍ରାମୀଣ ମହିଳାଙ୍କ ଦ୍ୱାରਾ ହସ୍ତଶିଳ୍ପ ବିକ୍ରୟ ପାଇଁ ଏକ ଆପ' କିମ୍ବା ଭଏସ ରେକର୍ଡର ବ୍ୟବହାର କରନ୍ତୁ।",
      ideaHelpText: 'ଏକ ସରଳ ଧାରଣାରୁ ଆରମ୍ଭ କରନ୍ତୁ, ତାପରେ ଏକ ଭଲ ବିଶ୍ଳେଷଣ ପାଇଁ AI କୁ ଏହାକୁ ବିସ୍ତାର କରିବାକୁ "ਪ੍ਰाम्प्ट ଜେନେରେଟ କରନ୍ତୁ" ਕਲਿੱਕ କରନ୍ତୁ।',
      generatePlanButton: 'ବ୍ୟବସାୟ ଯੋਜਨਾ ଜେନେରେਟ କରନ୍ତୁ',
      generatedPlan: { title: 'AI-ଜେନେରେଟେଡ ବ୍ୟବସାୟ ଯੋਜਨਾ', playAlt: 'ବ୍ୟବਸਾୟ ଯੋਜਨਾ ਚਲਾନ୍ତು' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'ଆର୍ଥିକ ସ୍ୱାଧୀନତା ସାଧନ',
        button: 'ସାଧନ ବ୍ୟବହାର କରନ୍ତୁ',
        tools: {
          sipCalculator: {
            title: 'SIP କାଲକୁଲେଟର',
            description: 'ଦୀର୍ଘକାଳୀନ ଲକ୍ଷ୍ୟ ପାଇଁ ଆପଣଙ୍କ ମ୍ୟୁଚୁଆଲ୍ ଫଣ୍ଡ ନିବେଶ ଯୋਜନା କରନ୍ତୁ।',
          },
          autoSaving: {
            title: 'ପିଗି ବ୍ୟାଙ୍କ ଅଟୋ-ସେଭିଂ',
            description: 'ଆପଣଙ୍କ ସଞ୍ଚୟ ବଢ଼ାଇବା ପାଇଁ ସ୍ୱୟଂଚାଳିତ ଭାବରେ ଛୋଟ ପରିମାଣ ସଞ୍ଚୟ କରନ୍ତୁ।',
          },
          insurance: {
            title: 'ବୀମା ସଚେତନତା',
            description: 'ଆପଣଙ୍କ ପରିବାର ଏବଂ ବ୍ୟବସାୟକୁ ସୁରକ୍ଷା ଦେବା ପାଇଁ ବୀମା ବିଷୟରେ ଜାଣନ୍ତୁ।',
          },
          loanComparison: {
            title: 'ଋଣ ତୁଳନା ଇଞ୍ଜିନ',
            description: 'ବିଭିନ୍ନ ବ୍ୟାଙ୍କ ଏବଂ NBFC ରୁ ଋଣ ଅଫର୍ ତୁଳନା କରନ୍ତୁ।',
          },
          emiPlanner: {
            title: 'EMI ପ୍ਲାନର୍',
            description: 'ଆପଣଙ୍କ ମାସିକ ଋଣ କିସ୍ତି ଗଣନା କରନ୍ତୁ ଏବଂ ଆପଣଙ୍କ ବଜେଟ୍ ଯୋਜନା କରନ୍ତୁ।',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'ଦୟାକରି ଏକ ବିସ୍ତୃତ ବ୍ୟବସାୟ ଧାରଣା ପ୍ରଦାନ କରନ୍ତୁ (ଅତିକମରେ ୨୦ ଅକ୍ଷର)।',
        planGenerationFailed: 'ବ୍ୟବସାୟ ଯੋਜਨਾ ଜେନେରେଟ୍ କରିବାରେ ବିଫଳ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟା କରନ୍ତୁ।',
        ideaTooShortForPrompt: { title: 'ଧାରଣା ବହୁତ ଛୋଟ', description: 'ଦୟାକରି ପ୍ରଥମେ ଏକ ସଂକ୍ଷିପ୍ତ ବ୍ୟବସାୟ ଧାରଣା ଦିଅନ୍ତୁ (ଅତିକମରେ ୧୦ ଅକ୍ଷର)।' },
        ideaTooShortForBranding: 'ବ୍ରାଣ୍ଡିଂ ଜେନେରେଟ୍ କରିବାକୁ ଦୟାକରି ଏକ ସଂକ୍ଷିପ୍ତ ବ୍ୟବସାୟ ଧାରଣା (ଅତିକମରେ ୧୦ ଅକ୍ଷର) ପ୍ରଦਾਨ କରନ୍ତୁ।',
        brandingGenerationFailed: 'ବ୍ରାଣ୍ଡିଂ ସମ୍ପତ୍ତି ଜେନେରେଟ୍ କରିବାରେ ବିଫଳ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।',
        promptGenerationFailed: { title: 'ਪ੍ਰाम्प्ट ଜେନେରେସନ ବିଫଳ', description: 'ଏକ ଭଲ ਪ੍ਰाम्प्ट ଜେନେରେਟ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।' },
        transcriptionFailed: { title: 'ଟ୍ରାନ୍ସକ୍ରିପସନ ବିଫଳ', description: 'ଅଡିଓ ଟ੍ਰାନ୍ਸକ੍ਰାଇବ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।' },
        microphoneError: { title: 'ମାଇକ୍ରୋଫୋନ ତ୍ରୁଟି', description: 'ମାଇକ୍ରୋଫੋਨ ଆକ୍ସେସ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ଅନୁମତି ଯାଞ୍ଚ କରନ୍ତୁ।' },
        playbackFailed: { title: 'ପ୍ଲେବ୍ୟାକ ବିଫଳ', description: 'ବ୍ୟବସାୟ ଯੋਜਨਾ ପାଇଁ ଅଡିଓ ଜେନେରେਟ କରାଯାଇ ପାରିଲା ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।' },
      },
    },
    freelance: {
      title: 'କେବଳ ମହିଳାଙ୍କ ପାଇଁ ଫ୍ରିଲାନ୍ସର ବଜାର',
      description: 'ଏକ ସୁରକ୍ଷିତ ଏବଂ ସହାୟକ ସମ୍ପ୍ରଦାୟରେ ଆପଣଙ୍କ କୌଶଳ ପ୍ରଦਾਨ କରନ୍ତୁ, ପ୍ରକଳ୍ପ ଖୋଜନ୍ତୁ, ଏବଂ ଦୂରରୁ ରୋଜଗାର କରନ୍ତୁ।',
      featuredFreelancers: {
        title: 'ବିଶେଷ ଫ୍ରିଲାନ୍ସର',
        viewProfile: 'ପ୍ରୋଫାଇଲ୍ ଦେଖନ୍ତୁ',
        rating: 'ରେଟିଂ',
        reviews: 'ସମୀକ୍ଷା'
      },
      availableProjects: {
        title: 'ଉପଲବ୍ଧ ପ୍ରକଳ୍ପ',
        apply: 'ଆବେਦନ କରନ୍ତୁ',
        budget: 'ବଜେଟ୍'
      },
      createProfile: {
        title: 'ଜଣେ ଫ୍ରିଲାନ୍ସର ହୁଅନ୍ତୁ',
        description: 'ଆପଣଙ୍କ କୌਸ਼ଳ ପ୍ରଦਾਨ କରିବାକୁ ପ୍ରସ୍ତୁତ କି? ବର୍ତ୍ତମਾਨ ଆପଣଙ୍କର ପ୍ରੋਫਾਈਲ୍ ତିଆରି କରନ୍ତୁ ଏବଂ ଗ୍ରਾਹକଙ୍କ ସହ ଯୋଗାଯੋਗ କରିବା ଆରମ୍ਭ କରନ୍ତୁ।',
        button: 'ଆପଣଙ୍କ ପ୍ରੋਫਾਈਲ୍ ତିଆରି କରନ୍ତୁ'
      },
      profiles: {
        writer: { name: 'ପ୍ରିୟା ଏସ୍.', skill: 'ବିଷୟବସ୍ତୁ ଲେଖକ' },
        designer: { name: 'ଅଞ୍ଜଳି କେ.', skill: 'ଗ୍ରਾਫିକ୍ ଡିଜାଇନର୍' },
        cook: { name: 'ସୁନିତା ଏମ୍.', skill: 'ଘରୋଇ ରୋଷେୟା' }
      },
      projects: {
        logoDesign: {
          title: 'ନୂଆ କେଫେ ପାଇଁ ଲੋਗੋ ଡିଜାଇନ୍',
          description: 'ମୁମ୍ବାଇରେ ଖୋଲୁଥିବା ଆମର ନୂଆ କେଫେ ପାଇଁ ଏକ ଆଧੁਨਿਕ ଏବଂ ବନ୍ଧୁତ୍ୱପୂର୍ଣ୍ଣ ଲੋਗੋ ଦରକାର। ଜଣେ ସୃଜନଶୀଳ ଡିଜାଇନର୍ ଖୋଜୁଛୁ।'
        },
        blogWriting: {
          title: 'ସ୍ୱାସ୍ଥ୍ୟ ବିଷୟରେ ବ୍ਲਗ୍ ଲେଖା',
          description: 'ମହିଳାଙ୍କ ସ୍ୱାସ୍ଥ୍ୟ ଏବଂ ସୁସ୍ଥତା ଉପରେ ୫ଟି ଭଲ ଭାବରେ ଗବେଷଣା କରାଯାଇଥିବା ବ୍ਲਗ୍ ਪੋଷ୍ଟ (ପ୍ରତ୍ୟେକ ୮୦୦ ଶବ୍ଦ) ଲେଖିବାକୁ ଜଣେ ଲେଖକ ଖୋଜୁଛୁ।'
        },
        translation: {
          title: 'ଏକ ଡକ୍ୟୁମେଣ୍ଟକୁ ଇଂରାଜୀରୁ ହିନ୍ଦୀକୁ ଅନୁବାଦ କରନ୍ତୁ',
          description: 'ଆମ ଆପ୍ ପାଇଁ ଇଂରାଜୀରୁ ହିନ୍ଦୀକୁ ସଠିକ୍ ଭାବରେ ଅନୁବାଦ କରିବାକୁ ଆମର ଏକ ୧୦-ପୃଷ୍ଠାର ବ୍ୟବହାରକାରୀ ମାନୁଆਲ୍ ଅଛି।'
        }
      }
    },
    settings: {
      title: 'ଆପ୍ଲିକେସନ ସେଟିଂସ',
      description: 'ଆପଣଙ୍କ ଭਾଷା, ବିଜ୍ଞਪ୍ତି ଏବଂ ଥିମ ପସନ୍ଦଗୁଡ଼ିକୁ ପରିଚାଳନା କରନ୍ତୁ।',
      language: { label: 'ଭਾଷା', placeholder: 'ଭਾଷା ବାଛନ୍ତୁ' },
      notifications: { label: 'ਪੁਸ਼ ବିଜ୍ଞਪ୍ତି', description: 'ନୂତନ ଚାକିରି ଏବଂ ସୁବିଧା ବିଷୟରେ ଅପଡେଟ ପାଆନ୍ତୁ।' },
      darkMode: { label: 'ଡାର୍କ ମੋਡ', description: 'ଲାଇਟ ଏବଂ ଡାର୍କ ଥିମ ମଧ୍ୟରେ ସ୍ୱਿਚ କରନ୍ତୁ।' },
    },
    assistant: {
      title: '୨୪/୭ AI ସହାୟକ',
      description: 'ଆପଣଙ୍କ ବ୍ୟକ୍ତିଗତ ଗାଇଡ। ଆପଣଙ୍କ ମାତୃଭାଷାରେ ମୋତେ କିଛି ବି ପଚାରନ୍ତୁ।',
      open: 'AI ସହାୟକ ଖୋਲନ୍ତୁ',
      selectLanguagePlaceholder: 'ଏକ ଭାଷା ବାଛନ୍ତୁ',
      inputPlaceholder: 'ଆପଣଙ୍କ ବାର୍ତ୍ତା ଟାଇପ କରନ୍ତୁ...',
      error: 'କ୍ଷਮਾ କରନ୍ତୁ, ମୁଁ ଆପଣଙ୍କ ଅନୁରୋଧ ପ୍ରକ୍ରିୟାକରଣ କରିପାରିଲି ନାହିଁ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟా କରନ୍ତୁ।',
    },
    careerAdvisor: {
      title: 'AI ਕੈਰੀਅਰ ਸਲਾਹਕਾਰ',
      description: 'ਕਿੱਥੋਂ ਸ਼ੁਰੂ ਕਰਨਾ ਹੈ, ਇਹ ਨਹੀਂ ਜਾਣਦੇ? ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਦੱਸੋ, ਅਤੇ ਸਾਡਾ AI ਤੁਹਾਡੇ ਲਈ ਇੱਕ ਵਿਅਕਤੀਗਤ ਕੈਰੀਅਰ ਯੋਜਨਾ ਤਿਆਰ ਕਰੇਗਾ।',
      skillsLabel: 'ਤੁਹਾਡੇ ਹੁਨਰ',
      skillsPlaceholder: 'ਜਿਵੇਂ, ਖਾਣਾ ਬਣਾਉਣਾ, ਸਫਾਈ ਕਰਨਾ, ਥੋੜ੍ਹਾ ਪੜ੍ਹ ਸਕਦੀ ਹਾਂ',
      interestsLabel: 'ਤੁਹਾਡੀਆਂ ਰੁਚੀਆਂ',
      interestsPlaceholder: 'ਜਿਵੇਂ, ਕੱਪੜੇ ਬਣਾਉਣਾ, ਲੋਕਾਂ ਦੀ ਮਦਦ ਕਰਨਾ, ਗੱਡੀ ਚਲਾਉਣਾ',
      button: 'ਮੇਰੀ ਕੈਰੀਅਰ ਯੋਜਨਾ ਪ੍ਰਾਪਤ ਕਰੋ',
      errors: {
        missingFields: 'ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਆਪਣੇ ਹੁਨਰ ਅਤੇ ਰੁਚੀਆਂ ਬਾਰੇ ਦੱਸੋ।',
        generationFailed: 'ਕੈਰੀਅਰ ਯੋਜਨਾ ਬਣਾਉਣ ਵਿੱਚ ਅਸਫਲ। ਕਿਰਪਾ ਕਰਕੇ ਬਾਅਦ ਵਿੱਚ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
      },
      results: {
        jobSuggestions: {
          title: 'ਸਿਫਾਰਸ਼ ਕੀਤੇ ਗਏ ਨੌਕਰੀ ਦੇ ਰੋਲ',
          immediateFit: 'ਤੁਰੰਤ ਫਿੱਟ',
        },
        skillPlan: {
          title: 'ਤੁਹਾਡੀ ਹੁਨਰ ਵਿਕਾਸ ਯੋਜਨਾ',
          nextStep: 'ਇੱਕ ਬਿਹਤਰ ਕੈਰੀਅਰ ਵੱਲ ਤੁਹਾਡਾ ਅਗਲਾ ਕਦਮ',
        },
        futureCareers: {
          title: 'ਤੁਹਾਡਾ ਭਵਿੱਖ ਦਾ ਕੈਰੀਅਰ ਮਾਰਗ',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ସାକ୍ଷାତକାର ସିମୁଲେଟର',
      description: 'ଆପଣଙ୍କ ପରବର୍ତ୍ତୀ ଚାକିରି ସାକ୍ଷାତକାର ପାଇଁ ଅଭ୍ୟାସ କରନ୍ତୁ। ଆରମ୍ଭ କରିବାକୁ ଏକ ଚାକିରି ଶୀର୍ଷକ ଦିଅନ୍ତୁ।',
      jobTitleLabel: 'ଅଭ୍ୟାସ ପାଇଁ ଚାକିରି ଶୀର୍ଷକ',
      jobTitlePlaceholder: 'ଉଦା., "ରିଆକ୍ଟ ଡେଭଲପର୍" କିମ୍ବା "ଷ୍ଟୋର୍ ହେଲ୍ପର୍"',
      button: 'ଅଭ୍ୟାସ ଅଧିବେଶନ ଆରମ୍ଭ କରନ୍ତୁ',
      errors: {
        missingJobTitle: 'ସିମୁଲେସନ୍ ଆରମ୍ଭ କରିବାକୁ ଦୟାକରି ଏକ ଚାକିରି ଶୀର୍ଷକ ଦିଅନ୍ତୁ।',
        generationFailed: 'ସାକ୍ଷାତକାର ଅଧିବେଶନ ସୃଷ୍ଟି କରିବାରେ ବିଫଳ। ଦୟାକରି ପୁଣି ଚେଷ୍ਟା କରନ୍ତୁ।',
      },
      results: {
        title: 'ଆପଣଙ୍କ ସାକ୍ଷାତକାର ଅଭ୍ୟାସ ଅଧିବେଶନ',
        description: 'ପ୍ରସ୍ତୁତି ପାଇଁ ନିମ୍ନରେ ଦିଆଯାଇଥିବା ପ୍ରଶ୍ନ ଏବଂ ମଡେଲ୍ ଉତ୍ତରଗୁଡ଼ିକୁ ସମୀକ୍ଷା କରନ୍ତୁ।',
        questionsTitle: 'ସାକ୍ଷାତକାର ପ୍ରଶ୍ନ',
        modelAnswer: 'ମଡੇਲ୍ ଉତ୍ତର',
        prepTipsTitle: 'ପ୍ରସ୍ତୁତି ଟିପ୍ସ',
        confidenceTipsTitle: 'ଆତ୍ମବିଶ୍ୱାସ ଟିପ୍ସ',
      },
    },
  },
  ta: {
    common: { generating: 'உருவாக்கப்படுகிறது...', language: 'மொழி', learnMore: 'மேலும் அறிக', error: 'பிழை' },
    header: { settings: 'அமைப்புகள்' },
    footer: { copyright: 'அதிகாரமளிப்பதற்காக உருவாக்கப்பட்டது. © {{year}} ஹெர் கனெக்ட். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.' },
    tabs: { overview: 'கண்ணோட்டம்', employment: 'வேலைவாய்ப்பு', business: 'வணிகம்', freelance: 'ஃப்ரீலான்ஸ்', settings: 'அமைப்புகள்' },
    dashboard: {
      welcomeTitle: 'ஹெர் கனெக்ட்டிற்கு வரவேற்கிறோம்',
      welcomeSubtitle: 'இந்தியப் பெண்களுக்குப் பாதுகாப்பான வேலைகளைக் கண்டறியவும், வணிகங்களைத் தொடங்கவும், நிலையான வழிகாட்டுதலையும் பாதுகாப்பையும் பெறவும் அதிகாரம் அளிக்கும் ஒரு முழுமையான சூழலமைப்பு.',
    },
    overview: {
      careerPath: {
        title: 'AI தொழில் பாதை',
        description: 'எங்கள் AI இலிருந்து ஒரு தனிப்பயனாக்கப்பட்ட தொழில் திட்டத்தைப் பெறுங்கள், இது உங்களுக்காக மட்டுமே வேலைகளையும் திறன்களையும் பரிந்துரைக்கிறது.',
      },
      jobOpportunities: { title: 'வேலை வாய்ப்புகள்', description: 'AI-ಚಾಲಿತ ಹೊಂದಾಣಿಕೆಯಿಂದ ವಿದ್ಯಾವಂತ ಮತ್ತು ಅವಿದ್ಯಾವಂತ ಮಹಿಳೆಯರಿಗಾಗಿ ಪರಿಶೀಲಿಸಿದ ಉದ್ಯೋಗಗಳನ್ನು ಪ್ರವೇಶಿಸಿ.' },
      businessAndEntrepreneurship: { title: 'வணிகம் மற்றும் தொழில்முனைவு', description: 'உங்கள் வணிக யோசனைகள் மீது AI கருத்தைப் பெறுங்கள் மற்றும் நிதி மற்றும் வளங்கள் மீது வழிகாட்டுதலைப் பெறுங்கள்.' },
      unmatchedSafety: { title: 'இணையற்ற பாதுகாப்பு', description: 'பாதுகாப்பு-சரிபார்க்கப்பட்ட வேலைகள், நேரடி இருப்பிட கண்காணிப்பு மற்றும் நிகழ்நேர எச்சரிக்கைகளுடன் நம்பிக்கையுடன் வேலை செய்யுங்கள்.' },
      fundingAssistance: { title: 'நிதி உதவி', description: 'AI-ಚಾಲಿತ வழிகாட்டுதலுடன் அரசாங்கத் திட்டங்கள், வங்கிக் கடன்கள் மற்றும் ஃபின்டெக் விருப்பங்களை ஆராயுங்கள்.' },
      aiAssistant: { title: 'AI உதவியாளர்', description: 'உங்கள் அனைத்து கேள்விகளுக்கும் 24 இந்திய மொழிகளில் கிடைக்கும் உங்கள் 24/7 தனிப்பட்ட வழிகாட்டி.' },
      safetyMonitoring: { title: 'பாதுகாப்பு கண்காணிப்பு', description: 'நீங்கள் வேலைக்காகப் பயணம் செய்யும்போது உங்கள் பாதுகாப்பை உறுதிப்படுத்த பாதுகாப்பான இருப்பிட கண்காணிப்பு அமைப்பு.' },
      appSettings: { title: 'பயன்பாட்டு அமைப்புகள்', description: 'உங்கள் மொழி, அறிவிப்புகள் மற்றும் பிற பயன்பாட்டு விருப்பங்களைத் தனிப்பயனாக்குங்கள்.' },
      freelance: { title: 'ஃப்ரீலான்ஸ் சந்தை', description: 'பாதுகாப்பான, பெண்கள்-மட்டும் தளத்தில் உங்கள் சேவைகளை வழங்குங்கள், திட்டங்களைக் கண்டறியுங்கள், மற்றும் தொலைதூரத்தில் சம்பாதியுங்கள்.' }
    },
    employment: {
      professionalJobsTitle: 'பரிந்துரைக்கப்பட்ட தொழில்முறை பாத்திரங்கள்',
      localJobsTitle: 'அருகிலுள்ள வீட்டு அடிப்படையிலான வாய்ப்புகள்',
      applyNowButton: 'இப்போதே விண்ணப்பிக்கவும்',
      safetyRating: 'பாதுகாப்பு மதிப்பீடு',
      outOf5Stars: '5 நட்சத்திரங்களில்',
      via: 'வழியாக',
      jobType: {
        professional: 'தொழில்முறை',
        local: 'உள்ளூர் / வீட்டு அடிப்படையிலானது',
      },
      jobDescriptionForm: {
        title: 'AI வேலை விவரம் உருவாக்கி',
        description: 'தொழில்முனைவோருக்கு: ஒரு தொழில்முறை வேலை விவரத்தை உருவாக்க ஒரு வேலை தலைப்பு மற்றும் முக்கிய வார்த்தைகளை உள்ளிடவும்.',
        jobTitleLabel: 'பதவிப் பெயர்',
        jobTitlePlaceholder: 'எ.கா., முதன்மை தையல்காரர்',
        keywordsLabel: 'முக்கிய வார்த்தைகள்',
        keywordsPlaceholder: 'எ.கா., வெட்டுதல், தையல், மாதிரி தயாரித்தல், குழு மேற்பார்வை',
        error: { missingFields: 'தயచేసి ఉద్యోగ శీర్షిక మరియు కీలకపదాలు రెండింటినీ అందించండి.', generationFailed: 'வேலை விவரத்தை உருவாக்க முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
      },
      generateDescriptionButton: 'விவரத்தை உருவாக்கு',
      generatedJobDescription: { title: 'உருவாக்கப்பட்ட வேலை விவரம்' },
      familySafety: {
        title: 'குடும்ப பாதுகாப்பு ஒத்திசைவு',
        description: 'நம்பகமான தொடர்புகளுடன் உங்கள் நேரடி இருப்பிடம் மற்றும் பணி அட்டவணையைப் பகிர்வதன் மூலம் குடும்ப நம்பிக்கையை உருவாக்குங்கள்.',
        liveLocation: 'நேரடி இருப்பிடத்தைப் பகிரவும்',
        shareSchedule: {
          label: 'எனது பணி அட்டவணையைப் பகிரவும்',
          description: 'மன அமைதிக்காக உங்கள் வேலை நேரங்களை விருப்பமாகப் பகிரவும்.'
        }
      },
      monitoring: {
        title: 'பாதுகாப்பு கண்காணிப்பு',
        description: 'வேலைக்காகப் பயணம் செய்யும்போது உங்கள் பாதுகாப்பை உறுதிப்படுத்த நேரடி கண்காணிப்பை இயக்குங்கள்.',
        enableMonitoring: 'கண்காணிப்பை இயக்கு',
        monitoringActive: 'கண்காணிப்பு செயலில் உள்ளது',
        sendAlertButton: 'அவசர எச்சரிக்கை அனுப்பு',
        status: { title: 'நிலை: பாதுகாப்பானது மற்றும் கண்காணிக்கப்படுகிறது', description: 'உங்கள் இருப்பிடம் ({{lat}}, {{long}}) கண்காணிக்கப்படுகிறது. பாதுகாப்பற்ற பகுதிக்குள் விலகினால், உங்கள் அவசர தொடர்புகளுக்கு எச்சரிக்கை செய்யப்படும்.' },
        enabled: { title: 'கண்காணிப்பு இயக்கப்பட்டது', description: 'உங்கள் இருப்பிடம் இப்போது பாதுகாப்பாகக் கண்காணிக்கப்படுகிறது.' },
        disabled: { title: 'கண்காணிப்பு முடக்கப்பட்டது', description: 'இருப்பிட கண்காணிப்பு அணைக்கப்பட்டுள்ளது.' },
        error: { title: 'இருப்பிடப் பிழை', unknown: 'உங்கள் இருப்பிடத்தைப் பெறும்போது அறியப்படாத பிழை ஏற்பட்டது.', permissionDenied: 'இந்த அம்சத்தைப் பயன்படுத்த உங்கள் உலாவி அமைப்புகளில் இருப்பிட அணுகலை அனுமதிக்கவும்.', unavailable: 'உங்கள் இருப்பிடத் தகவல் தற்போது கிடைக்கவில்லை.' },
      },
    },
    business: {
      generator: { title: 'AI வணிகத் திட்டம் உருவாக்கி', description: 'ஒரு எளிய யோசனையை உள்ளிடவும், அதை AI உடன் ஒரு விரிவான தூண்டுதலாகப் परिष्కరించவும், பின்னர் ஒரு முழுமையான வணிகத் திட்டத்தை உருவாக்கவும்.' },
      recorder: { recordIdea: 'யோசனையைப் பதிவு செய்', stop: 'நிறுத்து', transcribing: 'படியெடுத்தல்...' },
      generatePromptButton: 'தூண்டுதலை உருவாக்கு',
      ideaLabel: 'உங்கள் வணிக யோசனை',
      ideaPlaceholder: "எ.கா., 'கிராமப்புறப் பெண்களால் கையால் செய்யப்பட்ட கைவினைப் பொருட்களை விற்பனை செய்வதற்கான ஒரு செயலி' அல்லது குரல் பதிவைப் பயன்படுத்தவும்.",
      ideaHelpText: 'ஒரு ലളിതമായ ആശയം ഉപയോഗിച്ച് ആരംഭിക്കുക, തുടർന്ന് മികച്ച വിശകലനത്തിനായി AI-യെ വികസിപ്പിക്കാൻ അനുവദിക്കുന്നതിന് "പ്രോംപ്റ്റ് സൃഷ്‌ടിക്കുക" ക്ലിക്കുചെയ്യുക.',
      generatePlanButton: 'வணிகத் திட்டத்தை உருவாக்கு',
      generatedPlan: { title: 'AI-உருவாக்கிய வணிகத் திட்டம்', playAlt: 'வணிகத் திட்டத்தை இயக்கு' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'நிதி சுதந்திரக் கருவிகள்',
        button: 'கருவியைப் பயன்படுத்து',
        tools: {
          sipCalculator: {
            title: 'SIP கால்குலேட்டர்',
            description: 'நீண்ட கால இலக்குகளுக்காக உங்கள் மியூச்சுவல் ஃபண்ட் முதலீடுகளைத் திட்டமிடுங்கள்.',
          },
          autoSaving: {
            title: 'பிக்கி பேங்க் ஆட்டோ-சேவிங்',
            description: 'உங்கள் சேமிப்பை உருவாக்க தானாகவே சிறிய தொகைகளைச் சேமிக்கவும்.',
          },
          insurance: {
            title: 'காப்பீட்டு விழிப்புணர்வு',
            description: 'உங்கள் குடும்பம் மற்றும் வணிகத்தைப் பாதுகாக்க காப்பீடு பற்றி அறியுங்கள்.',
          },
          loanComparison: {
            title: 'கடன் ஒப்பீட்டு இயந்திரம்',
            description: 'பல்வேறு வங்கிகள் மற்றும் NBFC-களிலிருந்து கடன் சலுகைகளை ஒப்பிடவும்.',
          },
          emiPlanner: {
            title: 'EMI பிளானர்',
            description: 'உங்கள் மாதாந்திர கடன் தவணைகளைக் கணக்கிட்டு உங்கள் பட்ஜெட்டைத் திட்டமிடுங்கள்.',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'தயచేసి వివరణాత్మక వ్యాపార ఆలోచనను అందించండి (కనీసం 20 అక్షరాలు).',
        planGenerationFailed: 'வணிகத் திட்டத்தை உருவாக்க முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        ideaTooShortForPrompt: { title: 'யோசனை மிகவும் சிறியது', description: 'தயచేసి ముందుగా ఒక సంక్షిప్త వ్యాపార ఆలోచనను నమోదు చేయండి (కనీసం 10 అక్షరాలు).' },
        ideaTooShortForBranding: 'பிராண்டிங்கை உருவாக்க ದಯವಿಟ್ಟು ஒரு சுருக்கமான வணிக யோசனையை (குறைந்தபட்சம் 10 எழுத்துகள்) வழங்கவும்.',
        brandingGenerationFailed: 'பிராண்டிங் சொத்துக்களை உருவாக்க முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        promptGenerationFailed: { title: 'தூண்டுதல் உருவாக்கம் தோல்வியடைந்தது', description: 'சிறந்த தூண்டுதலை உருவாக்க முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
        transcriptionFailed: { title: 'படியெடுத்தல் தோல்வியடைந்தது', description: 'ஆடியோவைப் படியெடுக்க முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
        microphoneError: { title: 'மைக்ரோஃபோன் பிழை', description: 'மைக்ரோஃபோனை அணுக முடியவில்லை. ದಯವಿಟ್ಟು ಅನುಮதிகளைச் சரிபார்க்கவும்.' },
        playbackFailed: { title: 'பிளேபேக் தோல்வியடைந்தது', description: 'வணிகத் திட்டத்திற்கான ஆடியோவை உருவாக்க முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' },
      },
    },
    freelance: {
      title: 'பெண்கள்-மட்டும் ஃப்ரீலான்ஸர் சந்தை',
      description: 'பாதுகாப்பான மற்றும் ஆதரவான சமூகத்தில் உங்கள் திறமைகளை வழங்குங்கள், திட்டங்களைக் கண்டறியுங்கள், மற்றும் தொலைவிலிருந்து சம்பாதியுங்கள்.',
      featuredFreelancers: {
        title: 'சிறப்பு ஃப்ரீலான்ஸர்கள்',
        viewProfile: 'சுயவிவரத்தைக் காண்க',
        rating: 'மதிப்பீடு',
        reviews: 'விமர்சனங்கள்'
      },
      availableProjects: {
        title: 'கிடைக்கும் திட்டங்கள்',
        apply: 'விண்ணப்பிக்கவும்',
        budget: 'பட்ஜெட்'
      },
      createProfile: {
        title: 'ஒரு ஃப்ரீலான்ஸர் ஆகுங்கள்',
        description: 'உங்கள் திறமைகளை வழங்கத் தயாரா? இப்போது உங்கள் சுயவிவரத்தை உருவாக்கி, வாடிக்கையாளர்களுடன் இணையத் தொடங்குங்கள்.',
        button: 'உங்கள் சுயவிவரத்தை உருவாக்குங்கள்'
      },
      profiles: {
        writer: { name: 'பிரியா எஸ்.', skill: 'உள்ளடக்க எழுத்தாளர்' },
        designer: { name: 'அஞ்சலி கே.', skill: 'கிராஃபிக் வடிவமைப்பாளர்' },
        cook: { name: 'சுனிதா எம்.', skill: 'வீட்டு சமையல்காரர்' }
      },
      projects: {
        logoDesign: {
          title: 'புதிய кафеக்கான லோகோ வடிவமைப்பு',
          description: 'மும்பையில் திறக்கப்படும் எங்கள் புதிய кафеக்கு ஒரு நவீன மற்றும் நட்பான லோகோ தேவை. ஒரு படைப்பாற்றல் மிக்க வடிவமைப்பாளரைத் தேடுகிறோம்.'
        },
        blogWriting: {
          title: 'சுகாதாரத் தலைப்புகளில் வலைப்பதிவுக் கட்டுரைகள்',
          description: 'பெண்கள் உடல்நலம் மற்றும் ஆரோக்கியம் குறித்து 5 நன்கு ஆராயப்பட்ட வலைப்பதிவு இடுகைகளை (ஒவ்வொன்றும் 800 வார்த்தைகள்) எழுத ஒரு எழுத்தாளரைத் தேடுகிறோம்.'
        },
        translation: {
          title: 'ஒரு ஆவணத்தை ஆங்கிலத்திலிருந்து இந்திக்கு மொழிபெயர்க்கவும்',
          description: 'எங்கள் பயன்பாட்டிற்காக ஆங்கிலத்திலிருந்து இந்திக்குத் துல்லியமாக மொழிபெயர்க்கப்பட வேண்டிய 10 பக்க பயனர் கையேடு எங்களிடம் உள்ளது.'
        }
      }
    },
    settings: {
      title: 'பயன்பாட்டு அமைப்புகள்',
      description: 'உங்கள் மொழி, அறிவிப்பு மற்றும் தீம் விருப்பங்களை நிர்வகிக்கவும்.',
      language: { label: 'மொழி', placeholder: 'மொழியைத் தேர்ந்தெடுக்கவும்' },
      notifications: { label: 'புஷ் அறிவிப்புகள்', description: 'புதிய வேலைகள் மற்றும் அம்சங்கள் பற்றிய அறிவிப்புகளைப் பெறுங்கள்.' },
      darkMode: { label: 'இருண்ட பயன்முறை', description: 'ஒளி மற்றும் இருண்ட தீம்களுக்கு இடையில் மாறவும்.' },
    },
    assistant: {
      title: '24/7 AI உதவியாளர்',
      description: 'உங்கள் தனிப்பட்ட வழிகாட்டி. உங்கள் தாய்மொழியில் என்னிடம் எதையும் கேளுங்கள்.',
      open: 'AI உதவியாளரைத் திறக்கவும்',
      selectLanguagePlaceholder: 'ஒரு மொழியைத் தேர்ந்தெடுக்கவும்',
      inputPlaceholder: 'உங்கள் செய்தியைத் தட்டச்சு செய்யவும்...',
      error: 'மன்னிக்கவும், உங்கள் கோரிக்கையைச் செயல்படுத்த முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    },
    careerAdvisor: {
      title: 'AI தொழில் ஆலோசகர்',
      description: 'ಎಲ್ಲಿಂದ ಪ್ರಾರಂಭಿಸಬೇಕು ಎಂದು ತಿಳಿದಿಲ್ಲವೇ? ನಿಮ್ಮ ಕೌಶಲ್ಯ ಮತ್ತು ಆಸಕ್ತಿಗಳನ್ನು ನಮಗೆ ತಿಳಿಸಿ, ಮತ್ತು ನಮ್ಮ AI ನಿಮಗಾಗಿ ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ವೃತ್ತಿ ಯೋಜನೆಯನ್ನು ರಚಿಸುತ್ತದೆ।',
      skillsLabel: 'உங்கள் திறன்கள்',
      skillsPlaceholder: 'எ.கா., சமையல், சுத்தம் செய்தல், கொஞ்சம் படிக்க முடியும்',
      interestsLabel: 'உங்கள் ஆர்வங்கள்',
      interestsPlaceholder: 'எ.கா., ஆடைகள் தயாரித்தல், மக்களுக்கு உதவுதல், வாகனம் ஓட்டுதல்',
      button: 'எனது தொழில் திட்டத்தைப் பெறுங்கள்',
      errors: {
        missingFields: 'தயచేసి మీ నైపుణ్యాలు మరియు ఆసక్తులను మాకు తెలియజేయండి।',
        generationFailed: 'தொழில் திட்டத்தை உருவாக்க முடியவில்லை. ದಯವಿಟ್ಟು ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ।',
      },
      results: {
        jobSuggestions: {
          title: 'பரிந்துரைக்கப்பட்ட வேலைப் பாத்திரங்கள்',
          immediateFit: 'உடனடி பொருத்தம்',
        },
        skillPlan: {
          title: 'உங்கள் திறன் மேம்பாட்டுத் திட்டம்',
          nextStep: 'சிறந்த தொழிலுக்கான உங்கள் அடுத்த படி',
        },
        futureCareers: {
          title: 'உங்கள் எதிர்கால தொழில் பாதை',
        },
      },
    },
    interviewSimulator: {
      title: 'AI நேர்காணல் சிமுலேட்டர்',
      description: 'உங்கள் அடுத்த வேலை நேர்காணலுக்குப் பயிற்சி செய்யுங்கள்। தொடங்குவதற்கு ஒரு வேலை தலைப்பை உள்ளிடவும்।',
      jobTitleLabel: 'பயிற்சிக்கான வேலை தலைப்பு',
      jobTitlePlaceholder: 'எ.கா., "ரியாக்ட் டெவலப்பர்" அல்லது "ஸ்டோர் ஹெல்பர்"',
      button: 'பயிற்சி அமர்வைத் தொடங்கவும்',
      errors: {
        missingJobTitle: 'சிமுலேஷனைத் தொடங்க ದಯವಿಟ್ಟು ஒரு வேலை தலைப்பை உள்ளிடவும்।',
        generationFailed: 'நேர்காணல் அமர்வை உருவாக்க முடியவில்லை. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ।',
      },
      results: {
        title: 'உங்கள் நேர்காணல் பயிற்சி அமர்வு',
        description: 'தயாரிப்பிற்காகக் கீழே உள்ள கேள்விகள் மற்றும் மாதிரி பதில்களை மதிப்பாய்வு செய்யவும்।',
        questionsTitle: 'நேர்காணல் கேள்விகள்',
        modelAnswer: 'மாதிரி பதில்',
        prepTipsTitle: 'தயாரிப்பு குறிப்புகள்',
        confidenceTipsTitle: 'தன்னம்பிக்கை குறிப்புகள்',
      },
    },
  },
  te: {
    common: { generating: 'సృష్టించబడుతోంది...', language: 'భాష', learnMore: 'మరింత తెలుసుకోండి', error: 'దోషం' },
    header: { settings: 'సెట్టింగ్‌లు' },
    footer: { copyright: 'సాధికారత కోసం నిర్మించబడింది. © {{year}} హర్ కనెక్ట్. అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.' },
    tabs: { overview: 'అవలోకనం', employment: 'ఉద్యోగం', business: 'వ్యాపారం', freelance: 'ఫ్రీలాన్స్', settings: 'సెట్టింగ్‌లు' },
    dashboard: {
      welcomeTitle: 'హర్ కనెక్ట్‌కు స్వాగతం',
      welcomeSubtitle: 'భారతీయ మహిళలకు సురక్షితమైన ఉద్యోగాలను కనుగొనడానికి, వ్యాపారాలను ప్రారంభించడానికి మరియు నిరంతర మార్గదర్శకత్వం మరియు రక్షణను పొందడానికి అధికారం ఇచ్చే పూర్తి పర్యావరణ వ్యవస్థ.',
    },
    overview: {
      careerPath: {
        title: 'AI కెరీర్ మార్గం',
        description: 'మా AI నుండి వ్యక్తిగతీకరించిన కెరీర్ ప్రణాళికను పొందండి, ఇది మీ కోసం ఉద్యోగాలు మరియు నైపుణ్యాలను సూచిస్తుంది.',
      },
      jobOpportunities: { title: 'ఉద్యోగ అవకాశాలు', description: 'AI-ఆధారిత మ్యాచింగ్ ద్వారా విద్యావంతులైన మరియు అవిద్యావంతులైన మహిళల కోసం ధృవీకరించబడిన ఉద్యోగాలను యాక్సెస్ చేయండి.' },
      businessAndEntrepreneurship: { title: 'వ్యాపారం మరియు వ్యవస్థాపకత', description: 'మీ వ్యాపార ఆలోచనలపై AI అభిప్రాయాన్ని మరియు నిధులు మరియు వనరులపై మార్గదర్శకత్వాన్ని పొందండి.' },
      unmatchedSafety: { title: 'అసాటిలేని భద్రత', description: 'భద్రత-ధృవీకరించబడిన ఉద్యోగాలు, ప్రత్యక్ష స్థాన ట్రాకింగ్ మరియు నిజ-సమయ హెచ్చరికలతో విశ్వాసంగా పని చేయండి.' },
      fundingAssistance: { title: 'నిధుల సహాయం', description: 'AI-ఆధారిత మార్గదర్శకత్వంతో ప్రభుత్వ పథకాలు, బ్యాంక్ రుణాలు మరియు ఫిన్‌టెక్ ఎంపికలను అన్వేషించండి.' },
      aiAssistant: { title: 'AI సహాయకుడు', description: 'మీ అన్ని ప్రశ్నల కోసం 24 భారతీయ భాషలలో అందుబాటులో ఉన్న మీ 24/7 వ్యక్తిగత మార్గదర్శి.' },
      safetyMonitoring: { title: 'భద్రతా పర్యవేక్షణ', description: 'మీరు పని కోసం ప్రయాణించేటప్పుడు మీ భద్రతను నిర్ధారించడానికి సురక్షిత స్థాన ట్రాకింగ్ వ్యవస్థ.' },
      appSettings: { title: 'యాప్ సెట్టింగ్‌లు', description: 'మీ భాష, నోటిఫికేషన్‌లు మరియు ఇతర అప్లికేషన్ ప్రాధాన్యతలను అనుకూలీకరించండి.' },
      freelance: { title: 'ఫ్రీలాన్స్ మార్కెట్‌ప్లేస్', description: 'సురక్షితమైన, మహిళల-మాత్రమే వేదికపై మీ సేవలను అందించండి, ప్రాజెక్ట్‌లను కనుగొనండి మరియు రిమోట్‌గా సంపాదించండి.' }
    },
    employment: {
      professionalJobsTitle: 'సిఫార్సు చేయబడిన వృత్తిపరమైన పాత్రలు',
      localJobsTitle: 'సమీపంలోని ఇంటి-ఆధారిత అవకాశాలు',
      applyNowButton: 'ఇప్పుడే దరఖాస్తు చేసుకోండి',
      safetyRating: 'భద్రతా రేటింగ్',
      outOf5Stars: '5 నక్షత్రాలలో',
      via: 'ద్వారా',
      jobType: {
        professional: 'వృత్తిపరమైన',
        local: 'స్థానిక / ఇంటి-ఆధారిత',
      },
      jobDescriptionForm: {
        title: 'AI ఉద్యోగ వివరణ జనరేటర్',
        description: 'వ్యవస్థాపకుల కోసం: వృత్తిపరమైన ఉద్యోగ వివరణను రూపొందించడానికి ఉద్యోగ శీర్షిక మరియు కీలకపదాలను నమోదు చేయండి.',
        jobTitleLabel: 'ఉద్యోగ శీర్షిక',
        jobTitlePlaceholder: 'ఉదా., మాస్టర్ టైలర్',
        keywordsLabel: 'కీలకపదాలు',
        keywordsPlaceholder: 'ఉదా., కటింగ్, కుట్టు, నమూనా తయారీ, జట్టు పర్యవేక్షణ',
        error: { missingFields: 'దయచేసి ఉద్యోగ శీర్షిక మరియు కీలకపదాలు రెండింటినీ అందించండి.', generationFailed: 'ఉద్యోగ వివరణను రూపొందించడంలో విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.' },
      },
      generateDescriptionButton: 'వివరణను రూపొందించండి',
      generatedJobDescription: { title: 'ఉత్పత్తి చేయబడిన ఉద్యోగ వివరణ' },
      familySafety: {
        title: 'కుటుంబ భద్రతా సింక్',
        description: 'విశ్వసనీయ పరిచయాలతో మీ ప్రత్యక్ష స్థానం మరియు పని షెడ్యూల్‌ను పంచుకోవడం ద్వారా కుటుంబ విశ్వాసాన్ని పెంచుకోండి.',
        liveLocation: 'ప్రత్యక్ష స్థానాన్ని పంచుకోండి',
        shareSchedule: {
          label: 'నా పని షెడ్యూల్‌ను పంచుకోండి',
          description: 'మనశ్శాంతి కోసం మీ పని గంటలను ఐచ్ఛికంగా పంచుకోండి.'
        }
      },
      monitoring: {
        title: 'భద్రతా పర్యవేక్షణ',
        description: 'ఉద్యోగం కోసం ప్రయాణిస్తున్నప్పుడు మీ భద్రతను నిర్ధారించుకోవడానికి ప్రత్యక్ష పర్యవేక్షణను ప్రారంభించండి.',
        enableMonitoring: 'పర్యవేక్షణను ప్రారంభించండి',
        monitoringActive: 'పర్యవేక్షణ సక్రియం',
        sendAlertButton: 'అత్యవసర హెచ్చరిక పంపండి',
        status: { title: 'స్థితి: సురక్షితం మరియు పర్యవేక్షించబడింది', description: 'మీ స్థానం ({{lat}}, {{long}}) ట్రాక్ చేయబడుతోంది. అసురక్షిత ప్రాంతంలోకి విచలనం ஏற்பட்டാല്‍, మీ అత్యవసర పరిచయాలకు హెచ్చరిక చేయబడుతుంది.' },
        enabled: { title: 'పర్యవేక్షణ ప్రారంభించబడింది', description: 'మీ స్థానం ఇప్పుడు సురక్షితంగా పర్యవేక్షించబడుతోంది.' },
        disabled: { title: 'పర్యవేక్షణ నిలిపివేయబడింది', description: 'స్థాన ట్రాకింగ్ ఆపివేయబడింది.' },
        error: { title: 'స్థాన దోషం', unknown: 'మీ స్థానాన్ని పొందుతున్నప్పుడు తెలియని దోషం సంభవించింది.', permissionDenied: 'ఈ ఫీచర్‌ను ఉపయోగించడానికి దయచేసి మీ బ్రౌజర్ సెట్టింగ్‌లలో స్థాన ప్రాప్యతను అనుమతించండి.', unavailable: 'మీ స్థాన సమాచారం ప్రస్తుతం అందుబాటులో లేదు.' },
      },
    },
    business: {
      generator: { title: 'AI వ్యాపార ప్రణాళిక జనరేటర్', description: 'ఒక సాధారణ ఆలోచనను నమోదు చేయండి, దానిని AI తో వివరణాత్మక ప్రాంప్ట్‌గా మెరుగుపరచండి, ఆపై పూర్తి వ్యాపార ప్రణాళికను రూపొందించండి.' },
      recorder: { recordIdea: 'ఆలోచనను రికార్డ్ చేయండి', stop: 'ఆపండి', transcribing: 'ట్రాన్స్‌క్రైబ్ చేస్తోంది...' },
      generatePromptButton: 'ప్రాంప్ట్‌ను రూపొందించండి',
      ideaLabel: 'మీ వ్యాపార ఆలోచన',
      ideaPlaceholder: "ఉదా., 'గ్రామీణ మహిళల చేతితో తయారు చేసిన చేతిపనులను విక్రయించడానికి ఒక యాప్' లేదా వాయిస్ రికార్డర్‌ను ఉపయోగించండి.",
      ideaHelpText: 'ఒక సాధారణ ఆలోచనతో ప్రారంభించండి, ఆపై మెరుగైన విశ్లేషణ కోసం AI దానిని విస్తరించడానికి "ప్రాంప్ట్‌ను రూపొందించండి" క్లిక్ చేయండి.',
      generatePlanButton: 'వ్యాపార ప్రణాళికను రూపొందించండి',
      generatedPlan: { title: 'AI- రూపొందించిన వ్యాపార ప్రణాళిక', playAlt: 'వ్యాపార ప్రణాళికను ప్లే చేయండి' },
      branding: {
        title: 'AI ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਜੇਨਰੇਟਰ',
        description: 'ਇੱਕ ਵਿਲੱਖਣ ਨਾਮ, ਟੈਗਲਾਈਨ, ਲੋਗੋ, ਅਤੇ ਰੰਗ ਥੀਮ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਆਪਣੇ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਦਾ ਵਰਣਨ ਕਰੋ।',
        placeholder: 'ਜਿਵੇਂ, "ਮੇਰੇ ਸਥਾਨਕ ਖੇਤਰ ਵਿੱਚ ਜੈਵਿਕ ਕੇਕ ਵੇਚਣ ਵਾਲੀ ਇੱਕ ਘਰ-ਅਧਾਰਤ ਬੇਕਰੀ।"',
        button: 'ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ ਤਿਆਰ ਕਰੋ',
        results: {
          title: 'ਤੁਹਾਡੀ AI-ਤਿਆਰ ਕੀਤੀ ਬ੍ਰਾਂਡਿੰਗ ਕਿੱਟ',
          description: 'ਤੁਹਾਡੇ ਨਵੇਂ ਕਾਰੋਬਾਰੀ ਵਿਚਾਰ ਲਈ ਸਿਰਜਣਾਤਮਕ ਸੰਪਤੀਆਂ ਇੱਥੇ ਹਨ।',
          colorTheme: 'ਬ੍ਰਾਂਡ ਰੰਗ ਥੀਮ',
        },
      },
      funding: {
        title: 'ਫੰਡਿੰਗ ਸਹਾਇਤਾ',
        interestRate: 'ਵਿਆਜ ਦਰ',
        eligibility: 'ਯੋਗਤਾ',
        schemes: {
          mudraYojana: { name: 'ਮੁਦਰਾ ਯੋਜਨਾ', description: 'ਗੈਰ-ਕਾਰਪੋਰੇਟ, ਗੈਰ-ਖੇਤੀ ਛੋਟੇ/ਮਾਈਕਰੋ ਉਦਯੋਗਾਂ ਲਈ ₹10 ਲੱਖ ਤੱਕ ਦੇ ਜਮਾਂਦਰੂ-ਮੁਕਤ ਕਰਜ਼ੇ।', interest: 'ਬੈਂਕ ਅਨੁਸਾਰ ਬਦਲਦਾ ਹੈ', eligibility: 'ਸਾਰੇ ਗੈਰ-ਖੇਤੀ ਕਾਰੋਬਾਰ' },
          standUpIndia: { name: 'ਸਟੈਂਡ-ਅੱਪ ਇੰਡੀਆ', description: 'ਪ੍ਰਤੀ ਬੈਂਕ ਸ਼ਾਖਾ ਘੱਟੋ-ਘੱਟ ਇੱਕ SC/ST ਅਤੇ ਇੱਕ ਮਹਿਲਾ ਕਰਜ਼ਦਾਰ ਨੂੰ ₹10 ਲੱਖ ਤੋਂ ₹1 ਕਰੋੜ ਤੱਕ ਦੇ ਬੈਂਕ ਕਰਜ਼ੇ।', interest: 'ਬੇਸ ਰੇਟ + 3% + ਟੇਨਿਓਰ ਪ੍ਰੀਮੀਅਮ', eligibility: 'SC/ST ਜਾਂ ਮਹਿਲਾ ਉੱਦਮੀ' },
          pmegp: { name: 'PMEGP', description: 'ਗੈਰ-ਖੇਤੀ ਖੇਤਰ ਵਿੱਚ ਨਵੇਂ ਮਾਈਕਰੋ-ਉਦਯੋਗਾਂ ਦੀ ਸਥਾਪਨਾ ਲਈ ਇੱਕ ਕ੍ਰੈਡਿਟ-ਲਿੰਕਡ ਸਬਸਿडी ਪ੍ਰੋਗਰਾਮ।', interest: 'ਬਦਲਦਾ ਹੈ', eligibility: '18 ਸਾਲ ਤੋਂ ਵੱਧ, 8ਵੀਂ ਜਮਾਤ ਪਾਸ' },
        },
      },
      banks: {
        title: 'ਬੈਂਕਾਂ ਦੀ ਪੜਚੋਲ ਕਰੋ',
        visitWebsite: 'ਵੈੱਬਸਾਈਟ ਤੇ ਜਾਓ',
        list: {
          sbi: { description: 'ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਜਨਤਕ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          pnb: { description: 'ਭਾਰਤ ਦੇ ਸਭ ਤੋਂ ਪੁਰਾਣੇ ਬੈਂਕਾਂ ਵਿੱਚੋਂ ਇੱਕ।' },
          bob: { description: 'ਇੱਕ ਪ੍ਰਮੁੱਖ ਭਾਰਤੀ ਬਹੁ-ਰਾਸ਼ਟਰੀ, ਜਨਤਕ ਖੇਤਰ ਦੀ ਬੈਂਕਿੰਗ ਕੰਪਨੀ।' },
          hdfc: { description: 'ਸੰਪਤੀਆਂ ਦੁਆਰਾ ਭਾਰਤ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਨਿੱਜੀ ਖੇਤਰ ਦਾ ਬੈਂਕ।' },
          icici: { description: 'ਇੱਕ ਬਹੁ-ਰਾਸ਼ਟਰੀ ਬੈਂਕਿੰਗ ਅਤੇ ਵਿੱਤੀ ਸੇਵਾਵਾਂ ਕੰਪਨੀ।' },
        },
      },
      registration: {
        title: 'ਰਜਿਸਟ੍ਰੇਸ਼ਨ ਅਤੇ ਪਾਲਣਾ',
        benefits: 'ਲਾਭ',
        items: {
          gst: {
            name: 'GST ਰਜਿਸਟ੍ਰੇਸ਼ਨ',
            description: 'ਇੱਕ ਨਿਸ਼ਚਿਤ ਸੀਮਾ ਤੋਂ ਵੱਧ ਸਾਲਾਨਾ ਟਰਨਓਵਰ ਵਾਲੇ ਕਾਰੋਬਾਰਾਂ ਲਈ ਲੋੜੀਂਦਾ ਹੈ, ਜੋ ਤੁਹਾਨੂੰ ਟੈਕਸ ਇਕੱਠਾ ਕਰਨ ਦੀ ਇਜਾਜ਼ਤ ਦਿੰਦਾ ਹੈ।',
            benefits: 'ਇਨਪੁਟ ਟੈਕਸ ਕ੍ਰੈਡਿਟ, ਕਾਨੂੰਨੀ ਮਾਨਤਾ, ਅਤੇ ਸੌਖਾ ਅੰਤਰ-ਰਾਜੀ ਵਪਾਰ।'
          },
          msme: {
            name: 'MSME ਰਜਿਸਟ੍ਰੇਸ਼ਨ (ਉਦਯਮ)',
            description: 'ਤੁਹਾਡੇ ਕਾਰੋਬਾਰ ਨੂੰ ਸਰਕਾਰ ਕੋਲ ਇੱਕ ਮਾਈਕਰੋ, ਛੋਟੇ, ਜਾਂ ਦਰਮਿਆਨੇ ਉੱਦਮ ਵਜੋਂ ਰਜਿਸਟਰ ਕਰਦਾ ਹੈ।',
            benefits: 'ਸਰਕਾਰੀ ਸਕੀਮਾਂ ਤੱਕ ਪਹੁੰਚ, ਘੱਟ ਵਿਆਜ ਦਰਾਂ ਤੇ ਕਰਜ਼ੇ, ਅਤੇ ਹੋਰ ਲਾਭ।'
          },
          fssai: {
            name: 'FSSAI ਲਾਇਸੈਂਸ',
            description: 'ਭੋਜਨ ਉਤਪਾਦਾਂ ਦੇ ਨਿਰਮਾਣ, ਪ੍ਰੋਸੈਸਿੰਗ, ਜਾਂ ਵੇਚਣ ਵਿੱਚ ਸ਼ਾਮਲ ਕਿਸੇ ਵੀ ਕਾਰੋਬਾਰ ਲਈ ਲਾਜ਼ਮੀ ਹੈ।',
            benefits: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨੂੰ ਯਕੀਨੀ ਬਣਾਉਂਦਾ ਹੈ, ਖਪਤਕਾਰਾਂ ਦਾ ਵਿਸ਼ਵਾਸ ਬਣਾਉਂਦਾ ਹੈ, ਅਤੇ ਇਹ ਇੱਕ ਕਾਨੂੰਨੀ ਲੋੜ ਹੈ।'
          },
          trademark: {
            name: 'ਟ੍ਰੇਡਮਾਰਕ ਬੁਨਿਆਦ',
            description: 'ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਨਾਮ, ਲੋਗੋ, ਅਤੇ ਟੈਗਲਾਈਨ ਨੂੰ ਦੂਜਿਆਂ ਦੁਆਰਾ ਵਰਤੇ ਜਾਣ ਤੋਂ ਬਚਾਉਂਦਾ ਹੈ।',
            benefits: 'ਇੱਕ ਵਿਲੱਖਣ ਬ੍ਰਾਂਡ ਪਛਾਣ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੇ ਬ੍ਰਾਂਡ ਲਈ ਕਾਨੂੰਨੀ ਸੁਰੱਖਿਆ ਪ੍ਰਦਾਨ ਕਰਦਾ ਹੈ।'
          }
        }
      },
      financialTools: {
        title: 'ఆర్థిక స్వాతంత్ర్య సాధనాలు',
        button: 'సాధనాన్ని ఉపయోగించండి',
        tools: {
          sipCalculator: {
            title: 'SIP కాలిక్యులేటర్',
            description: 'దీర్ఘకాలిక లక్ష్యాల కోసం మీ మ్యూచువల్ ఫండ్ పెట్టుబడులను ప్లాన్ చేసుకోండి.',
          },
          autoSaving: {
            title: 'పిగ్గీ బ్యాంక్ ఆటో-సేవింగ్',
            description: 'మీ పొదుపులను పెంచుకోవడానికి స్వయంచాలకంగా చిన్న మొత్తాలను ఆదా చేయండి.',
          },
          insurance: {
            title: 'భీమా అవగాహన',
            description: 'మీ కుటుంబం మరియు వ్యాపారాన్ని రక్షించడానికి భీమా గురించి తెలుసుకోండి.',
          },
          loanComparison: {
            title: 'రుణ పోలిక ఇంజిన్',
            description: 'వివిధ బ్యాంకులు మరియు NBFCల నుండి రుణ ఆఫర్లను పోల్చండి.',
          },
          emiPlanner: {
            title: 'EMI ప్లానర్',
            description: 'మీ నెలవారీ రుణ వాయిదాలను లెక్కించండి మరియు మీ బడ్జెట్‌ను ప్లాన్ చేసుకోండి.',
          },
        },
      },
      errors: {
        ideaTooShortForPlan: 'దయచేసి వివరణాత్మక వ్యాపార ఆలోచనను అందించండి (కనీసం 20 అక్షరాలు).',
        planGenerationFailed: 'వ్యాపార ప్రణాళికను రూపొందించడంలో విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.',
        ideaTooShortForPrompt: { title: 'ఆలోచన చాలా చిన్నది', description: 'దయచేసి ముందుగా ఒక సంక్షిప్త వ్యాపార ఆలోచనను నమోదు చేయండి (కనీసం 10 అక్షరాలు).' },
        ideaTooShortForBranding: 'బ్రాండింగ్‌ను రూపొందించడానికి దయచేసి ఒక సంక్షిప్త వ్యాపార ఆలోచనను (కనీసం 10 అక్షరాలు) అందించండి.',
        brandingGenerationFailed: 'బ్రాండింగ్ ఆస్తులను రూపొందించడంలో విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి.',
        promptGenerationFailed: { title: 'ప్రాంప్ట్ జనరేషన్ విఫలమైంది', description: 'మెరుగైన ప్రాంప్ట్‌ను రూపొందించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.' },
        transcriptionFailed: { title: 'ట్రాన్స్‌క్రిప్షన్ విఫలమైంది', description: 'ఆడియోను ట్రాన్స్‌క్రైబ్ చేయలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.' },
        microphoneError: { title: 'మైక్రోఫోన్ దోషం', description: 'మైక్రోఫోన్‌ను యాక్సెస్ చేయలేకపోయాము. దయచేసి అనుమతులను తనిఖీ చేయండి.' },
        playbackFailed: { title: 'ప్లేబ్యాక్ విఫలమైంది', description: 'వ్యాపార ప్రణాళిక కోసం ఆడియోను రూపొందించలేకపోయాము. దయచేసి మళ్లీ ప్రయత్నించండి.' },
      },
    },
    freelance: {
      title: 'మహిళల-మాత్రమే ఫ్రీలాన్సర్ మార్కెట్‌ప్లేస్',
      description: 'సురక్షితమైన మరియు సహాయక సమాజంలో మీ నైపుణ్యాలను అందించండి, ప్రాజెక్ట్‌లను కనుగొనండి మరియు రిమోట్‌గా సంపాదించండి.',
      featuredFreelancers: {
        title: 'ఫీచర్డ్ ఫ్రీలాన్సర్లు',
        viewProfile: 'ప్రొఫైల్ చూడండి',
        rating: 'రేటింగ్',
        reviews: 'సమీక్షలు'
      },
      availableProjects: {
        title: 'అందుబాటులో ఉన్న ప్రాజెక్ట్‌లు',
        apply: 'దరఖాస్తు చేసుకోండి',
        budget: 'బడ్జెట్'
      },
      createProfile: {
        title: 'ఫ్రీలాన్సర్‌గా మారండి',
        description: 'మీ నైపుణ్యాలను అందించడానికి సిద్ధంగా ఉన్నారా? ఇప్పుడే మీ ప్రొఫైల్‌ను సృష్టించండి మరియు ఖాతాదారులతో కనెక్ట్ అవ్వడం ప్రారంభించండి.',
        button: 'మీ ప్రొఫైల్‌ను సృష్టించండి'
      },
      profiles: {
        writer: { name: 'ప్రియా ఎస్.', skill: 'కంటెంట్ రైటర్' },
        designer: { name: 'అంజలి కె.', skill: 'గ్రాఫిక్ డిజైనర్' },
        cook: { name: 'సునీత ఎం.', skill: 'ఇంటి వంటమనిషి' }
      },
      projects: {
        logoDesign: {
          title: 'కొత్త కేఫ్ కోసం లోగో డిజైన్',
          description: 'ముంబైలో ప్రారంభించబోయే మా కొత్త కేఫ్ కోసం ఆధునిక మరియు స్నేహపూర్వక లోగో కావాలి. సృజనాత్మక డిజైనర్ కోసం చూస్తున్నాము.'
        },
        blogWriting: {
          title: 'ఆరోగ్య అంశాలపై బ్లాగ్ కథనాలు',
          description: 'మహిళల ఆరోగ్యం మరియు శ్రేయస్సుపై 5 బాగా పరిశోధించిన బ్లాగ్ పోస్ట్‌లను (ప్రతిదీ 800 పదాలు) వ్రాయడానికి రచయిత కోసం చూస్తున్నాము.'
        },
        translation: {
          title: 'పత్రాన్ని ఇంగ్లీష్ నుండి హిందీకి అనువదించండి',
          description: 'మా యాప్ కోసం ఇంగ్లీష్ నుండి హిందీకి ఖచ్చితంగా అనువదించాల్సిన 10-పేజీల వినియోగదారు మాన్యువల్ మా వద్ద ఉంది।'
        }
      }
    },
    settings: {
      title: 'అప్లికేషన్ సెట్టింగ్‌లు',
      description: 'మీ భాష, నోటిఫికేషన్ మరియు థీమ్ ప్రాధాన్యతలను నిర్వహించండి.',
      language: { label: 'భాష', placeholder: 'భాషను ఎంచుకోండి' },
      notifications: { label: 'పుష్ నోటిఫికేషన్‌లు', description: 'కొత్త ఉద్యోగాలు మరియు ఫీచర్ల గురించి అప్‌డేట్‌లను స్వీకరించండి।' },
      darkMode: { label: 'డార్క్ మోడ్', description: 'లైట్ మరియు డార్క్ థీమ్‌ల మధ్య మారండి।' },
    },
    assistant: {
      title: '24/7 AI సహాయకుడు',
      description: 'మీ వ్యక్తిగత మార్గదర్శి। మీ మాతృభాషలో నన్ను ఏదైనా అడగండి।',
      open: 'AI సహాయకుడిని తెరవండి',
      selectLanguagePlaceholder: 'ఒక భాషను ఎంచుకోండి',
      inputPlaceholder: 'మీ సందేశాన్ని టైప్ చేయండి...',
      error: 'క్షమించండి, నేను మీ అభ్యర్థనను ప్రాసెస్ చేయలేకపోయాను। దయచేసి మళ్లీ ప్రయత్నించండి।',
    },
    careerAdvisor: {
      title: 'AI కెరీర్ సలహాదారు',
      description: 'ఎక్కడ ప్రారంభించాలో తెలియదా? మీ నైపుణ్యాలు మరియు ఆసక్తులను మాకు చెప్పండి, మరియు మా AI మీ కోసం వ్యక్తిగతీకరించిన కెరీర్ ప్రణాళికను సృష్టిస్తుంది।',
      skillsLabel: 'మీ నైపుణ్యాలు',
      skillsPlaceholder: 'ఉదా., వంట, శుభ్రపరచడం, కొద్దిగా చదవగలను',
      interestsLabel: 'మీ ఆసక్తులు',
      interestsPlaceholder: 'ఉదా., బట్టలు తయారు చేయడం, ప్రజలకు సహాయం చేయడం, డ్రైవింగ్',
      button: 'నా కెరీర్ ప్రణాళికను పొందండి',
      errors: {
        missingFields: 'దయచేసి మీ నైపుణ్యాలు మరియు ఆసక్తులను మాకు తెలియజేయండి।',
        generationFailed: 'కెరీర్ ప్రణాళికను రూపొందించలేకపోయాము। దయచేసి తర్వాత మళ్లీ ప్రయత్నించండి।',
      },
      results: {
        jobSuggestions: {
          title: 'సిఫార్సు చేయబడిన ఉద్యోగ పాత్రలు',
          immediateFit: 'తక్షణ సరిపోలిక',
        },
        skillPlan: {
          title: 'మీ నైపుణ్య అభివృద్ధి ప్రణాళిక',
          nextStep: 'మెరుగైన కెరీర్ వైపు మీ తదుపరి అడుగు',
        },
        futureCareers: {
          title: 'మీ భవిష్యత్ కెరీర్ మార్గం',
        },
      },
    },
    interviewSimulator: {
      title: 'AI ఇంటర్వ్యూ సిమ్యులేటర్',
      description: 'మీ తదుపరి ఉద్యోగ ఇంటర్వ్యూ కోసం ప్రాక్టీస్ చేయండి। ప్రారంభించడానికి ఉద్యోగ శీర్షికను నమోదు చేయండి।',
      jobTitleLabel: 'ప్రాక్టీస్ కోసం ఉద్యోగ శీర్షిక',
      jobTitlePlaceholder: 'ఉదా., "రియాక్ట్ డెవలపర్" లేదా "స్టోర్ హెల్పర్"',
      button: 'ప్రాక్టీస్ సెషన్‌ను ప్రారంభించండి',
      errors: {
        missingJobTitle: 'సిమ్యులేషన్‌ను ప్రారంభించడానికి దయచేసి ఉద్యోగ శీర్షికను నమోదు చేయండి।',
        generationFailed: 'ఇంటర్వ్యూ సెషన్‌ను రూపొందించడంలో విఫలమైంది. దయచేసి మళ్లీ ప్రయత్నించండి।',
      },
      results: {
        title: 'మీ ఇంటర్వ్యూ ప్రాక్టీస్ సెషన్',
        description: 'తయారీ కోసం క్రింది ప్రశ్నలు మరియు మోడల్ సమాధానాలను సమీక్షించండి।',
        questionsTitle: 'ఇంటర్వ్యూ ప్రశ్నలు',
        modelAnswer: 'మోడల్ సమాధానం',
        prepTipsTitle: 'తయారీ చిట్కాలు',
        confidenceTipsTitle: 'ఆత్మవిశ్వాస చిట్కాలు',
      },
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

    
