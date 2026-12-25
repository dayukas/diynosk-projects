import {
  ProjectCategory,
  ProjectLinkType,
  ProjectStatus,
  ProjectVisualPreset,
} from '../data/projects';

export type Language = 'en' | 'ar';

export interface LocalizedProjectText {
  name: string;
  shortDescription: string;
  overview: string;
  description: string;
  features: string[];
  technologies: string[];
  ctaLabel: string;
  secondaryLabel?: string;
  screenshotCaptions: Record<string, string>;
}

export interface TranslationDictionary {
  metaTitle: string;
  nav: {
    home: string;
    projects: string;
    upcoming: string;
    about: string;
    contact: string;
    exploreProjects: string;
    openMenu: string;
    closeMenu: string;
    primaryLabel: string;
    mobileLabel: string;
    switchLanguage: string;
    switchToLight: string;
    switchToDark: string;
  };
  brand: {
    name: string;
    tagline: string;
    copyrightSuffix: string;
    footerSummary: string;
  };
  footer: {
    navigation: string;
    ourProjects: string;
    productsHeading: string;
    team: string;
    emailPlaceholder: string;
    teamSignIn: string;
    signOut: string;
  };
  home: {
    heroHeadline: string;
    heroHeadlineLead: string;
    heroHeadlineAccent: string;
    heroDescription: string;
    exploreCta: string;
    upcomingCta: string;
    heroImageAlt: string;
    heroDockLabel: string;
    stageAppLabel: string;
    stageBrandLabel: string;
    stageViewDetails: string;
    stageSwapHint: string;
    stagePauseAria: string;
    stagePlayAria: string;
    ecosystemStrip: { value: string; label: string }[];
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllProjects: string;
    aboutTitle: string;
    aboutLead: string;
    aboutBody: string;
    learnMoreAbout: string;
    upcomingTitle: string;
    upcomingSubtitle: string;
    exploreUpcoming: string;
  };
  projects: {
    kicker: string;
    title: string;
    subtitle: string;
    addProject: string;
    signInToAdd: string;
    searchPlaceholder: string;
    tabCurrent: string;
    tabUpcoming: string;
    tabAll: string;
    categoryAll: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    viewDetails: string;
    visitProject: string;
    officialScreenshotLabel: string;
    officialBrandLabel: string;
    visualPreviewLabel: string;
    visualPreviewDisclaimer: string;
    loadingProjects: string;
    loadError: string;
  };
  details: {
    backToProjects: string;
    backToUpcoming: string;
    editProject: string;
    deleteProject: string;
    confirmDeletePrompt: string;
    confirmDelete: string;
    deleting: string;
    cancel: string;
    placeholderUrlTag: string;
    featuresTitle: string;
    technologiesTitle: string;
    noTechListed: string;
    directLinkTitle: string;
    directLinkNotePrefix: string;
    directLinkNoteSuffix: string;
    screenshotsTitle: string;
    galleryTitle: string;
    previous: string;
    next: string;
    adjacentLabel: string;
  };
  upcoming: {
    kicker: string;
    title: string;
    subtitle: string;
    addUpcoming: string;
    signInToAdd: string;
    emptyTitle: string;
    emptySubtitle: string;
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    whatWeDoTitle: string;
    areas: {
      index: string;
      title: string;
      body: string;
    }[];
    closingHeadline: string;
    closingBody: string;
    closingTagline: string;
  };
  contact: {
    kicker: string;
    title: string;
    subtitlePrefix: string;
    directEmail: string;
    emailEditableNote: string;
    placeholderBadge: string;
    openLink: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendButton: string;
    errName: string;
    errEmail: string;
    errMessage: string;
    sentTitle: string;
    sentBodyPrefix: string;
    sentBodySuffix: string;
    sendAnother: string;
    socials: Record<string, { label: string; handle: string }>;
  };
  notFound: {
    kicker: string;
    title: string;
    body: string;
    returnHome: string;
    browseProjects: string;
  };
  placeholderModal: {
    title: string;
    closeAria: string;
    bodyPrefix: string;
    bodySuffix: string;
    hintPrefix: string;
    hintMiddle: string;
    hintSuffix: string;
    closeButton: string;
  };
  formModal: {
    titleEdit: string;
    titleAddUpcoming: string;
    titleAdd: string;
    closeAria: string;
    nameLabel: string;
    namePlaceholder: string;
    categoryLabel: string;
    statusLabel: string;
    upcomingCheckbox: string;
    featuredCheckbox: string;
    shortDescLabel: string;
    shortDescPlaceholder: string;
    overviewLabel: string;
    overviewPlaceholder: string;
    fullDescLabel: string;
    fullDescPlaceholder: string;
    urlLabel: string;
    linkTypeLabel: string;
    ctaLabel: string;
    ctaPlaceholder: string;
    visualPresetLabel: string;
    featuresLabel: string;
    addFeature: string;
    featurePlaceholder: string;
    removeFeatureAria: string;
    techLabel: string;
    addTech: string;
    techPlaceholder: string;
    removeTechAria: string;
    cancel: string;
    saving: string;
    saveChanges: string;
    saveProject: string;
    errName: string;
    errShortDesc: string;
    errUrl: string;
    errGeneric: string;
  };
  errorBoundary: {
    kicker: string;
    title: string;
    reload: string;
    fallback: string;
  };
  categories: Record<ProjectCategory, string>;
  statuses: Record<ProjectStatus, string>;
  linkTypes: Record<ProjectLinkType, string>;
  visualPresets: Record<ProjectVisualPreset, string>;
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    metaTitle: 'DIYNOSK OFFICIAL — Independent Digital Products Ecosystem',
    nav: {
      home: 'Home',
      projects: 'Projects',
      upcoming: 'Upcoming',
      about: 'About',
      contact: 'Contact',
      exploreProjects: 'Explore Projects',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      primaryLabel: 'Primary navigation',
      mobileLabel: 'Mobile navigation',
      switchLanguage: 'Switch language',
      switchToLight: 'Switch to light mode',
      switchToDark: 'Switch to dark mode',
    },
    brand: {
      name: 'DIYNOSK OFFICIAL',
      tagline:
        'An independent technology and digital products team building applications, AI-powered experiences, entertainment platforms, and desktop software.',
      copyrightSuffix: 'All rights reserved.',
      footerSummary: 'One unified ecosystem for independent Diynosk products.',
    },
    footer: {
      navigation: 'Navigation',
      ourProjects: 'Our Projects',
      productsHeading: 'Official Products',
      team: 'Team',
      emailPlaceholder: 'discord.gg/bBpy6SRFHu',
      teamSignIn: 'Team Sign In',
      signOut: 'Sign Out',
    },
    home: {
      heroHeadline: 'Apps, platforms & AI. Built by Diynosk.',
      heroHeadlineLead: 'Apps, platforms & AI.',
      heroHeadlineAccent: 'Built by Diynosk.',
      heroDescription:
        'Independent software for music, automation, streaming, and AI—fast, ad-free, and built to last.',
      exploreCta: 'Explore Projects',
      upcomingCta: 'Upcoming',
      heroImageAlt: 'Diynosk interactive product showcase',
      heroDockLabel: 'Official Products',
      stageAppLabel: 'Live UI',
      stageBrandLabel: 'Cover',
      stageViewDetails: 'View Details',
      stageSwapHint: 'Click to swap view',
      stagePauseAria: 'Pause showcase rotation',
      stagePlayAria: 'Resume showcase rotation',
      ecosystemStrip: [
        { value: '5', label: 'Official Products' },
        { value: '4 Live Web Apps', label: 'Embedded & Ready to Try' },
        { value: 'Ad-Free', label: 'Streaming Platforms' },
        { value: 'v0.1.9 · v0.8.4', label: 'GitHub Releases' },
      ],
      featuredTitle: 'Featured Products',
      featuredSubtitle:
        'Independent releases across music, AI-powered assistance, and entertainment—brought together under Diynosk.',
      viewAllProjects: 'View all projects',
      aboutTitle: 'About Diynosk',
      aboutLead:
        'Diynosk is an independent digital technology team driven by creativity, innovation, and the ambition to build meaningful digital experiences.',
      aboutBody:
        'From intelligent AI-powered experiences to lightweight desktop applications and entertainment platforms, every project represents a different part of our vision: making technology more accessible, useful, and enjoyable.',
      learnMoreAbout: 'Learn more about Diynosk',
      upcomingTitle: 'Upcoming Projects',
      upcomingSubtitle: 'Future Diynosk releases currently in development and planning.',
      exploreUpcoming: 'Explore upcoming',
    },
    projects: {
      kicker: 'Our Projects',
      title: 'The Diynosk ecosystem',
      subtitle:
        'Explore all five official Diynosk products across desktop software, streaming platforms, and AI—with direct links to official websites and GitHub releases.',
      addProject: 'Add Project',
      signInToAdd: 'Sign In to Add',
      searchPlaceholder: 'Search products, features, or categories...',
      tabCurrent: 'Official',
      tabUpcoming: 'Upcoming',
      tabAll: 'All',
      categoryAll: 'All',
      emptyTitle: 'No projects match those filters',
      emptySubtitle: 'Clear your search or switch back to the full Diynosk catalog.',
      resetFilters: 'Reset Filters',
      viewDetails: 'View Details',
      visitProject: 'Visit Project',
      officialScreenshotLabel: 'App Screenshot',
      officialBrandLabel: 'Official Brand',
      visualPreviewLabel: 'Visual Preview',
      visualPreviewDisclaimer: 'Illustrative preview — not an actual product screenshot.',
      loadingProjects: 'Syncing latest catalog updates...',
      loadError: 'Showing built-in official catalog; cloud sync is temporarily unavailable.',
    },
    details: {
      backToProjects: 'Back to Projects',
      backToUpcoming: 'Back to Upcoming Projects',
      editProject: 'Edit Project',
      deleteProject: 'Delete',
      confirmDeletePrompt: 'Remove this project from your cloud catalog?',
      confirmDelete: 'Confirm Delete',
      deleting: 'Deleting...',
      cancel: 'Cancel',
      placeholderUrlTag: 'Placeholder URL — editable',
      featuresTitle: 'Key Features',
      technologiesTitle: 'Confirmed Technologies',
      noTechListed:
        'Only confirmed technologies are listed. Additional stack details are not publicly specified.',
      directLinkTitle: 'Official Link',
      directLinkNotePrefix: 'Replace this placeholder inside',
      directLinkNoteSuffix: 'or edit this project once signed in.',
      screenshotsTitle: 'Visual Previews',
      galleryTitle: 'App Screenshots',
      previous: 'Previous',
      next: 'Next',
      adjacentLabel: 'Adjacent projects',
    },
    upcoming: {
      kicker: 'Upcoming Projects',
      title: 'In development at Diynosk',
      subtitle:
        'A dedicated roadmap space for future Diynosk releases. Replace these neutral slots anytime as new projects are announced.',
      addUpcoming: 'Add Upcoming Project',
      signInToAdd: 'Sign In to Add',
      emptyTitle: 'No upcoming projects listed yet',
      emptySubtitle: 'Use the button above to add the next release in development.',
    },
    about: {
      kicker: 'About Diynosk',
      title: 'We Build. We Create. We Innovate.',
      paragraphs: [
        'Diynosk is an independent digital technology team driven by creativity, innovation, and the ambition to build meaningful digital experiences.',
        'We bring ideas to life through technology, developing a diverse ecosystem of products across artificial intelligence, software, music, and digital entertainment.',
        'From intelligent AI-powered experiences to lightweight desktop applications and entertainment platforms, every project represents a different part of our vision: making technology more accessible, useful, and enjoyable.',
      ],
      visionTitle: 'Our Vision',
      visionBody:
        'To build a growing ecosystem of innovative digital products that push boundaries and create better experiences for everyone.',
      missionTitle: 'Our Mission',
      missionBody:
        'To transform ideas into practical digital solutions through creativity, continuous learning, and thoughtful development.',
      whatWeDoTitle: 'What We Do',
      areas: [
        {
          index: '01',
          title: 'Artificial Intelligence',
          body: 'Exploring intelligent technologies and AI-powered experiences.',
        },
        {
          index: '02',
          title: 'Software Development',
          body: 'Creating lightweight, practical, and performance-focused applications.',
        },
        {
          index: '03',
          title: 'Digital Entertainment',
          body: 'Building platforms that bring music, movies, series, and anime together.',
        },
      ],
      closingHeadline: 'One Team. Multiple Ideas. Endless Possibilities.',
      closingBody:
        'Diynosk is more than a collection of projects. It is an evolving journey of creativity, experimentation, and innovation.',
      closingTagline: 'This is Diynosk. This is just the beginning.',
    },
    contact: {
      kicker: 'Contact',
      title: 'Connect with Diynosk',
      subtitlePrefix:
        'Questions about a Diynosk product, collaborations, or upcoming releases? Connect with the team through our official channels below.',
      directEmail: 'Direct Email',
      emailEditableNote: 'Official contact inbox will appear here once published.',
      placeholderBadge: 'Pending',
      openLink: 'Open',
      formTitle: 'Send an Inquiry',
      nameLabel: 'Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Message',
      messagePlaceholder: 'Share how we can help or what project you are reaching out about.',
      sendButton: 'Send Message',
      errName: 'Please enter your name.',
      errEmail: 'Please enter a valid email address.',
      errMessage: 'Please enter a brief message (at least 10 characters).',
      sentTitle: 'Message validated',
      sentBodyPrefix:
        'No email delivery service is connected yet. Connect your preferred form endpoint or official inbox in',
      sentBodySuffix: 'to receive submissions directly.',
      sendAnother: 'Send Another Draft',
      socials: {
        github: { label: 'GitHub', handle: '@dayukas' },
        discord: { label: 'Discord', handle: 'discord.gg/bBpy6SRFHu' },
      },
    },
    notFound: {
      kicker: 'Error 404',
      title: 'Page not found.',
      body: 'The route or project you requested does not exist inside DIYNOSK OFFICIAL.',
      returnHome: 'Return Home',
      browseProjects: 'Browse Projects',
    },
    placeholderModal: {
      title: 'Link Placeholder',
      closeAria: 'Close notice',
      bodyPrefix: 'The live URL for',
      bodySuffix: 'has not been set yet. No external link was invented.',
      hintPrefix: 'Update',
      hintMiddle: 'in',
      hintSuffix:
        '(or sign in as a team member and edit this project) to connect the real destination.',
      closeButton: 'Close',
    },
    formModal: {
      titleEdit: 'Edit Project',
      titleAddUpcoming: 'Add Upcoming Project',
      titleAdd: 'Add Project',
      closeAria: 'Close modal',
      nameLabel: 'Project Name',
      namePlaceholder: 'e.g. New Diynosk Release',
      categoryLabel: 'Category',
      statusLabel: 'Status',
      upcomingCheckbox: 'List in Upcoming Projects',
      featuredCheckbox: 'Feature on Homepage',
      shortDescLabel: 'Short Description',
      shortDescPlaceholder: 'Concise summary shown on project cards.',
      overviewLabel: 'Overview',
      overviewPlaceholder: 'Headline summary displayed on the project detail page.',
      fullDescLabel: 'Full Description',
      fullDescPlaceholder: 'Detailed explanation of the product and its purpose.',
      urlLabel: 'Official URL (optional — leave blank for editable placeholder)',
      linkTypeLabel: 'Link Type',
      ctaLabel: 'Button Label (optional)',
      ctaPlaceholder: 'e.g. Visit Project or Download App',
      visualPresetLabel: 'Visual Preview Preset',
      featuresLabel: 'Key Features',
      addFeature: 'Add Feature',
      featurePlaceholder: 'Feature',
      removeFeatureAria: 'Remove feature',
      techLabel: 'Confirmed Technologies (optional)',
      addTech: 'Add Tech',
      techPlaceholder: 'Technology',
      removeTechAria: 'Remove technology',
      cancel: 'Cancel',
      saving: 'Saving...',
      saveChanges: 'Save Changes',
      saveProject: 'Save Project',
      errName: 'Project name must be at least 2 characters.',
      errShortDesc: 'Short description must be at least 10 characters.',
      errUrl: 'Direct project URL must start with https:// or be left empty.',
      errGeneric: 'Could not save project.',
    },
    errorBoundary: {
      kicker: 'Application Notice',
      title: 'Something interrupted this view',
      reload: 'Reload View',
      fallback: 'An unexpected error occurred.',
    },
    categories: {
      'Music Application': 'Music Application',
      'Desktop Automation Software': 'Desktop Automation Software',
      'Anime Streaming Platform': 'Anime Streaming Platform',
      'Movies & Series Streaming Platform': 'Movies & Series Streaming Platform',
      'Artificial Intelligence Platform': 'Artificial Intelligence Platform',
      'Web Platform': 'Web Platform',
    },
    statuses: {
      Live: 'Live',
      Available: 'Available',
      'In Development': 'In Development',
      Planned: 'Planned',
    },
    linkTypes: {
      website: 'Official Website',
      'github-release': 'GitHub Releases',
    },
    visualPresets: {
      music: 'Vesper App Screenshot',
      autoclicker: 'HyperClick App Screenshot',
      anime: 'Animds Official Brand',
      movies: 'Diynosk Official Banner',
      ai: 'Diynosk AI Official Brand',
      'blueprint-grid': 'Abstract Grid Plate',
      'blueprint-wave': 'Abstract Signal Plate',
      'blueprint-nodes': 'Abstract Node Plate',
    },
  },
  ar: {
    metaTitle: 'ديينوسك أوفيشال — منظومة منتجات رقمية مستقلة',
    nav: {
      home: 'الرئيسية',
      projects: 'المشاريع',
      upcoming: 'القادمة',
      about: 'من نحن',
      contact: 'تواصل معنا',
      exploreProjects: 'استكشف المشاريع',
      openMenu: 'فتح القائمة',
      closeMenu: 'إغلاق القائمة',
      primaryLabel: 'التنقل الرئيسي',
      mobileLabel: 'قائمة الجوال',
      switchLanguage: 'تغيير اللغة',
      switchToLight: 'التبديل إلى الوضع الفاتح',
      switchToDark: 'التبديل إلى الوضع الداكن',
    },
    brand: {
      name: 'DIYNOSK OFFICIAL',
      tagline:
        'فريق مستقل للتكنولوجيا والمنتجات الرقمية يطوّر التطبيقات وتجارب الذكاء الاصطناعي ومنصات الترفيه وبرامج سطح المكتب.',
      copyrightSuffix: 'جميع الحقوق محفوظة.',
      footerSummary: 'منظومة موحّدة تجمع منتجات ديينوسك المستقلة.',
    },
    footer: {
      navigation: 'التنقل',
      ourProjects: 'مشاريعنا',
      productsHeading: 'المنتجات الرسمية',
      team: 'الفريق',
      emailPlaceholder: 'discord.gg/bBpy6SRFHu',
      teamSignIn: 'دخول الفريق',
      signOut: 'تسجيل الخروج',
    },
    home: {
      heroHeadline: 'تطبيقات ومنصات وذكاء اصطناعي. من تطوير ديينوسك.',
      heroHeadlineLead: 'تطبيقات ومنصات وذكاء اصطناعي.',
      heroHeadlineAccent: 'من تطوير ديينوسك.',
      heroDescription:
        'برمجيات مستقلة للموسيقى والأتمتة والبث والذكاء الاصطناعي — سريعة وخالية من الإعلانات.',
      exploreCta: 'استكشف المشاريع',
      upcomingCta: 'القادمة',
      heroImageAlt: 'عرض تفاعلي لمنتجات ديينوسك الرسمية',
      heroDockLabel: 'المنتجات الرسمية',
      stageAppLabel: 'الواجهة',
      stageBrandLabel: 'الغلاف',
      stageViewDetails: 'عرض التفاصيل',
      stageSwapHint: 'اضغط للتبديل',
      stagePauseAria: 'إيقاف التبديل التلقائي',
      stagePlayAria: 'تشغيل التبديل التلقائي',
      ecosystemStrip: [
        { value: '5', label: 'منتجات رسمية' },
        { value: '4 تطبيقات ويب', label: 'مباشرة وقابلة للتجربة الآن' },
        { value: 'بدون إعلانات', label: 'تجربة بث مريحة' },
        { value: 'v0.1.9 · v0.8.4', label: 'إصدارات GitHub' },
      ],
      featuredTitle: 'المنتجات المميزة',
      featuredSubtitle:
        'إصدارات مستقلة في الموسيقى والمساعدة بالذكاء الاصطناعي والترفيه ضمن منظومة ديينوسك.',
      viewAllProjects: 'عرض جميع المشاريع',
      aboutTitle: 'عن ديينوسك',
      aboutLead:
        'ديينوسك فريق مستقل للتكنولوجيا الرقمية تحرّكه روح الإبداع والابتكار والطموح لبناء تجارب رقمية ذات معنى.',
      aboutBody:
        'من تجارب الذكاء الاصطناعي إلى تطبيقات سطح المكتب الخفيفة ومنصات الترفيه، يمثّل كل مشروع جزءاً من رؤيتنا في جعل التكنولوجيا أكثر سهولة وفائدة ومتعة.',
      learnMoreAbout: 'اعرف المزيد عن ديينوسك',
      upcomingTitle: 'المشاريع القادمة',
      upcomingSubtitle: 'إصدارات مستقبلية من ديينوسك قيد التطوير والتخطيط.',
      exploreUpcoming: 'استعراض المشاريع القادمة',
    },
    projects: {
      kicker: 'مشاريعنا',
      title: 'منظومة ديينوسك',
      subtitle:
        'استكشف جميع منتجات ديينوسك الخمسة الرسمية في برامج سطح المكتب ومنصات البث والذكاء الاصطناعي مع روابط مباشرة للمواقع الرسمية وإصدارات GitHub.',
      addProject: 'إضافة مشروع',
      signInToAdd: 'سجّل الدخول للإضافة',
      searchPlaceholder: 'ابحث عن منتج أو ميزة أو تصنيف...',
      tabCurrent: 'الرسمية',
      tabUpcoming: 'القادمة',
      tabAll: 'الكل',
      categoryAll: 'الكل',
      emptyTitle: 'لا توجد مشاريع مطابقة لخيارات البحث',
      emptySubtitle: 'امسح البحث أو ارجع لعرض جميع مشاريع ديينوسك.',
      resetFilters: 'إعادة ضبط الفلاتر',
      viewDetails: 'عرض التفاصيل',
      visitProject: 'زيارة المشروع',
      officialScreenshotLabel: 'لقطة من التطبيق',
      officialBrandLabel: 'الشعار الرسمي',
      visualPreviewLabel: 'معاينة بصرية',
      visualPreviewDisclaimer: 'معاينة توضيحية — وليست لقطة شاشة فعلية للمنتج.',
      loadingProjects: 'جارٍ مزامنة آخر تحديثات الدليل...',
      loadError: 'يتم عرض الدليل الرسمي المدمج حالياً؛ تعذّرت المزامنة السحابية مؤقتاً.',
    },
    details: {
      backToProjects: 'العودة إلى المشاريع',
      backToUpcoming: 'العودة إلى المشاريع القادمة',
      editProject: 'تعديل المشروع',
      deleteProject: 'حذف',
      confirmDeletePrompt: 'هل تريد إزالة هذا المشروع من قاعدة البيانات السحابية؟',
      confirmDelete: 'تأكيد الحذف',
      deleting: 'جارٍ الحذف...',
      cancel: 'إلغاء',
      placeholderUrlTag: 'رابط مؤقت — قابل للتعديل',
      featuresTitle: 'أبرز المميزات',
      technologiesTitle: 'التقنيات المؤكدة',
      noTechListed:
        'يتم عرض التقنيات المؤكدة فقط. لم تُنشر تفاصيل تقنية إضافية بعد.',
      directLinkTitle: 'الرابط الرسمي',
      directLinkNotePrefix: 'استبدل هذا الرابط المؤقت داخل',
      directLinkNoteSuffix: 'أو عدّل المشروع بعد تسجيل الدخول.',
      screenshotsTitle: 'المعاينات البصرية',
      galleryTitle: 'لقطات التطبيق',
      previous: 'السابق',
      next: 'التالي',
      adjacentLabel: 'المشاريع المجاورة',
    },
    upcoming: {
      kicker: 'المشاريع القادمة',
      title: 'قيد التطوير في ديينوسك',
      subtitle:
        'مساحة مخصّصة لخارطة طريق الإصدارات المستقبلية. استبدل هذه الخانات المحايدة في أي وقت عند الإعلان عن مشاريع جديدة.',
      addUpcoming: 'إضافة مشروع قادم',
      signInToAdd: 'سجّل الدخول للإضافة',
      emptyTitle: 'لا توجد مشاريع قادمة حالياً',
      emptySubtitle: 'استخدم الزر أعلاه لإضافة الإصدار القادم قيد التطوير.',
    },
    about: {
      kicker: 'عن ديينوسك',
      title: 'نبني. نُبدع. نبتكر.',
      paragraphs: [
        'ديينوسك فريق مستقل للتكنولوجيا الرقمية تحرّكه روح الإبداع والابتكار والطموح لبناء تجارب رقمية ذات معنى.',
        'نحوّل الأفكار إلى واقع عبر التكنولوجيا، من خلال تطوير منظومة متنوعة من المنتجات في مجالات الذكاء الاصطناعي والبرمجيات والموسيقى والترفيه الرقمي.',
        'من تجارب الذكاء الاصطناعي إلى تطبيقات سطح المكتب الخفيفة ومنصات الترفيه، يمثّل كل مشروع جزءاً مختلفاً من رؤيتنا: جعل التكنولوجيا أكثر سهولة وفائدة ومتعة.',
      ],
      visionTitle: 'رؤيتنا',
      visionBody:
        'بناء منظومة متنامية من المنتجات الرقمية المبتكرة التي تتجاوز الحدود وتقدّم تجارب أفضل للجميع.',
      missionTitle: 'مهمتنا',
      missionBody:
        'تحويل الأفكار إلى حلول رقمية عملية من خلال الإبداع والتعلّم المستمر والتطوير المدروس.',
      whatWeDoTitle: 'ماذا نفعل',
      areas: [
        {
          index: '01',
          title: 'الذكاء الاصطناعي',
          body: 'استكشاف التقنيات الذكية والتجارب المدعومة بالذكاء الاصطناعي.',
        },
        {
          index: '02',
          title: 'تطوير البرمجيات',
          body: 'إنشاء تطبيقات خفيفة وعملية تركّز على الأداء والكفاءة.',
        },
        {
          index: '03',
          title: 'الترفيه الرقمي',
          body: 'بناء منصات تجمع الموسيقى والأفلام والمسلسلات والأنمي معاً.',
        },
      ],
      closingHeadline: 'فريق واحد. أفكار متعددة. إمكانيات لا تنتهي.',
      closingBody:
        'ديينوسك أكثر من مجرد مجموعة مشاريع؛ إنها رحلة متطورة من الإبداع والتجربة والابتكار.',
      closingTagline: 'هذه هي ديينوسك. وهذه مجرد البداية.',
    },
    contact: {
      kicker: 'تواصل معنا',
      title: 'ابقَ على تواصل مع ديينوسك',
      subtitlePrefix:
        'هل لديك استفسار حول أحد منتجات ديينوسك أو التعاون أو الإصدارات القادمة؟ تواصل معنا عبر القنوات الرسمية أدناه.',
      directEmail: 'البريد المباشر',
      emailEditableNote: 'سيظهر البريد الرسمي هنا فور إتاحته.',
      placeholderBadge: 'قريباً',
      openLink: 'فتح',
      formTitle: 'أرسل رسالة',
      nameLabel: 'الاسم',
      namePlaceholder: 'اسمك',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'الرسالة',
      messagePlaceholder: 'اشرح كيف يمكننا مساعدتك أو المشروع الذي تستفسر عنه.',
      sendButton: 'إرسال الرسالة',
      errName: 'يرجى إدخال اسمك.',
      errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      errMessage: 'يرجى كتابة رسالة مختصرة لا تقل عن 10 أحرف.',
      sentTitle: 'تم التحقق من الرسالة',
      sentBodyPrefix:
        'لم يتم ربط خدمة إرسال بريد بعد. اربط نقطة الاستقبال المفضّلة أو بريدك الرسمي داخل',
      sentBodySuffix: 'لاستلام الرسائل مباشرة.',
      sendAnother: 'إعداد رسالة أخرى',
      socials: {
        github: { label: 'GitHub', handle: '@dayukas' },
        discord: { label: 'Discord', handle: 'discord.gg/bBpy6SRFHu' },
      },
    },
    notFound: {
      kicker: 'خطأ 404',
      title: 'الصفحة غير موجودة.',
      body: 'المسار أو المشروع الذي طلبته غير موجود داخل DIYNOSK OFFICIAL.',
      returnHome: 'العودة للرئيسية',
      browseProjects: 'تصفح المشاريع',
    },
    placeholderModal: {
      title: 'رابط مؤقت',
      closeAria: 'إغلاق التنبيه',
      bodyPrefix: 'لم يتم تحديد الرابط الفعلي لمشروع',
      bodySuffix: 'بعد. لم نُنشئ أي رابط خارجي وهمي.',
      hintPrefix: 'قم بتحديث',
      hintMiddle: 'داخل',
      hintSuffix:
        '(أو سجّل الدخول كعضو في الفريق لتعديل المشروع) لربط الرابط الحقيقي.',
      closeButton: 'إغلاق',
    },
    formModal: {
      titleEdit: 'تعديل المشروع',
      titleAddUpcoming: 'إضافة مشروع قادم',
      titleAdd: 'إضافة مشروع',
      closeAria: 'إغلاق النافذة',
      nameLabel: 'اسم المشروع',
      namePlaceholder: 'مثال: إصدار ديينوسك جديد',
      categoryLabel: 'التصنيف',
      statusLabel: 'الحالة',
      upcomingCheckbox: 'إدراج ضمن المشاريع القادمة',
      featuredCheckbox: 'إبراز في الصفحة الرئيسية',
      shortDescLabel: 'وصف مختصر',
      shortDescPlaceholder: 'ملخص موجز يظهر على بطاقات المشاريع.',
      overviewLabel: 'نظرة عامة',
      overviewPlaceholder: 'عنوان تعريفي يظهر في صفحة تفاصيل المشروع.',
      fullDescLabel: 'الوصف الكامل',
      fullDescPlaceholder: 'شرح تفصيلي للمنتج وهدفه.',
      urlLabel: 'الرابط الرسمي (اختياري — اتركه فارغاً لرابط مؤقت)',
      linkTypeLabel: 'نوع الرابط',
      ctaLabel: 'نص زر الإجراء (اختياري)',
      ctaPlaceholder: 'مثال: زيارة المشروع أو تحميل التطبيق',
      visualPresetLabel: 'نموذج المعاينة البصرية',
      featuresLabel: 'أبرز المميزات',
      addFeature: 'إضافة ميزة',
      featurePlaceholder: 'ميزة',
      removeFeatureAria: 'إزالة الميزة',
      techLabel: 'التقنيات المؤكدة (اختياري)',
      addTech: 'إضافة تقنية',
      techPlaceholder: 'تقنية',
      removeTechAria: 'إزالة التقنية',
      cancel: 'إلغاء',
      saving: 'جارٍ الحفظ...',
      saveChanges: 'حفظ التغييرات',
      saveProject: 'حفظ المشروع',
      errName: 'يجب أن يكون اسم المشروع حرفين على الأقل.',
      errShortDesc: 'يجب أن يكون الوصف المختصر 10 أحرف على الأقل.',
      errUrl: 'يجب أن يبدأ رابط المشروع بـ https:// أو يُترك فارغاً.',
      errGeneric: 'تعذّر حفظ المشروع.',
    },
    errorBoundary: {
      kicker: 'تنبيه التطبيق',
      title: 'حدث خلل أثناء عرض هذه الصفحة',
      reload: 'إعادة تحميل العرض',
      fallback: 'حدث خطأ غير متوقع.',
    },
    categories: {
      'Music Application': 'تطبيق موسيقى',
      'Desktop Automation Software': 'برنامج أتمتة لسطح المكتب',
      'Anime Streaming Platform': 'منصة بث أنمي',
      'Movies & Series Streaming Platform': 'منصة بث أفلام ومسلسلات',
      'Artificial Intelligence Platform': 'منصة ذكاء اصطناعي',
      'Web Platform': 'منصة ويب',
    },
    statuses: {
      Live: 'متاح الآن',
      Available: 'متوفر',
      'In Development': 'قيد التطوير',
      Planned: 'مخطّط له',
    },
    linkTypes: {
      website: 'الموقع الرسمي',
      'github-release': 'إصدارات GitHub',
    },
    visualPresets: {
      music: 'لقطة تطبيق Vesper',
      autoclicker: 'لقطة تطبيق HyperClick',
      anime: 'الشعار الرسمي لموقع Animds',
      movies: 'البانر الرسمي لمنصة Diynosk',
      ai: 'الشعار الرسمي لمنصة Diynosk AI',
      'blueprint-grid': 'لوحة شبكة هندسية',
      'blueprint-wave': 'لوحة موجات صوتية',
      'blueprint-nodes': 'لوحة عقد متصلة',
    },
  },
};

export const ARABIC_PROJECT_TRANSLATIONS: Record<string, LocalizedProjectText> = {
  vesper: {
    name: 'Vesper',
    shortDescription:
      'مشغّل موسيقى داكن للويب وسطح مكتب Windows مع كلمات متزامنة ومعادل صوت ووضع عدم الاتصال واستيراد القوائم.',
    overview:
      'صُمّم للسرعة واستهلاك منخفض للموارد، ويجمع Vesper بين تطبيق سطح مكتب خفيف وتجربة ويب متكاملة مع قوائم Discover Weekly والكلمات المتزامنة والتحديثات التلقائية الموقّعة.',
    description:
      'Vesper هو مشغّل موسيقى داكن متاح على الويب وكتطبيق Windows x64 مبني بـ Tauri v2 وRust. أنشئ قوائم التشغيل أو استوردها من Spotify وCSV، واستمع بدون اتصال، وتابع كلمات الأغاني المتزامنة واضبط الصوت بالمعادل المدمج وشارك الاستماع مع الأصدقاء.',
    features: [
      'مشغّل ويب ومثبّتات Windows x64 (.exe / .msi).',
      'استيراد قوائم Spotify وCSV مع قوائم Discover Weekly.',
      'كلمات متزامنة، معادل صوت، قائمة انتظار، ومشغّل مصغّر.',
      'وضع عدم الاتصال والاستماع المشترك مع الأصدقاء.',
      'تحديثات تلقائية موقّعة عبر GitHub Releases.',
    ],
    technologies: ['TypeScript', 'Tauri v2', 'Rust'],
    ctaLabel: 'تحميل Vesper',
    secondaryLabel: 'فتح نسخة الويب',
    screenshotCaptions: {
      'vesper-shot-home': 'الصفحة الرئيسية ومكتبة Vesper مع قوائم Discover Weekly',
      'vesper-shot-lyrics': 'واجهة الكلمات المتزامنة بملء الشاشة في Vesper',
    },
  },
  hyperclick: {
    name: 'HyperClick',
    shortDescription:
      'برنامج نقر تلقائي سريع لسطح مكتب Windows مبني بلغة Rust مع سرعة تصل إلى 3,000 CPS واختصارات مخصّصة وحماية تلقائية.',
    overview:
      'مبني بلغة Rust للدقة والاستجابة الفورية، يتيح لك HyperClick ربط أي مفتاح أو زر جانبي للفأرة، والتبديل بين وضعي Hold وToggle، وضبط عشوائية التوقيت، والنقر داخل النوافذ الخلفية.',
    description:
      'HyperClick هو برنامج نقر تلقائي أصلي لنظام Windows مكتوب بلغة Rust. اضبط سرعة النقر حتى 3,000 CPS مع محاكاة توقيت بشري طبيعي ومدة ضغط الزر، مع إيقاف آمن بمفتاح Esc أو الزاوية العلوية، ووضعيات Cursor وFixed وMulti، وثيمات Frosted وNormal مع تصغير لشريط المهام.',
    features: [
      'نسخة Windows x64 أصلية بصيغة .exe و.zip.',
      'ملفات سرعة نقر قابلة للتخصيص حتى 3,000 CPS.',
      'ربط أي مفتاح أو زر جانبي مع وضعي Hold وToggle.',
      'إيقاف بمفتاح Esc وحماية الزاوية العلوية وصوت نقر اختياري.',
      'مواقع Cursor وFixed وMulti مع دعم النقر في الخلفية.',
      'مظهر Frosted وNormal داكن مع التصغير إلى شريط النظام.',
    ],
    technologies: ['Rust'],
    ctaLabel: 'تحميل HyperClick',
    screenshotCaptions: {
      'hyperclick-shot-app': 'الواجهة الكاملة لتطبيق HyperClick v0.8.4 على Windows',
    },
  },
  animds: {
    name: 'Animds',
    shortDescription:
      'منصة عربية خالية من الإعلانات لمشاهدة واكتشاف الأنمي المترجم مع جدول العرض الأسبوعي والمفضلة ومتابعة تقدم الحلقات.',
    overview:
      'بُنيت لعشّاق الأنمي بواجهة عربية داكنة وأنيقة، وتجمع Animds أحدث الحلقات والأعمال الرائجة وأفلام الأنمي والجدول الأسبوعي في وجهة واحدة سريعة.',
    description:
      'Animds هي منصة عربية مخصّصة لمشاهدة واكتشاف الأنمي المترجم. تصفّح المكتبة الكاملة وأفلام الأنمي، وتابع جدول العرض الأسبوعي وأحدث الحلقات، واحفظ المفضلة وتابع تقدمك، مع إمكانية تحميل التطبيق وتصفّح نظيف بالكامل بدون إعلانات.',
    features: [
      'واجهة عربية RTL مصمّمة خصيصاً للأنمي المترجم.',
      'تحديثات أحدث الحلقات وقسم الأعمال الرائجة.',
      'مكتبة كاملة وأفلام أنمي وجدول عرض أسبوعي.',
      'قائمة المفضلة ومتابعة تقدم الحلقات.',
      'دعم تثبيت التطبيق وتجربة خالية من الإعلانات.',
    ],
    technologies: [],
    ctaLabel: 'زيارة Animds',
    screenshotCaptions: {
      'animds-shot-home': 'الصفحة الرئيسية المباشرة لمنصة Animds — الأنمي الرائج وأحدث الحلقات',
    },
  },
  diynosk: {
    name: 'Diynosk',
    shortDescription:
      'منصة سينمائية داكنة بدون إعلانات لمشاهدة واكتشاف الأفلام والمسلسلات والأنمي مع العروض التشويقية ومزامنة المكتبة ومتابعة الحلقات.',
    overview:
      'تجمع Diynosk الأفلام والمسلسلات والأنمي في واجهة سوداء وقرمزية أنيقة مع قوائم الرائج والتقييمات والبحث الذكي والعروض التشويقية والمزامنة عبر الأجهزة.',
    description:
      'Diynosk هي منصة ترفيهية خالية من الإعلانات تجمع الأفلام والمسلسلات التلفزيونية والأنمي في مكان واحد منظّم. اكتشف الأعمال الرائجة أسبوعياً مع التقييمات والعروض التشويقية، واستخدم البحث الصوتي أو الفلاتر المتقدمة، واحفظ المفضلة وتابع الحلقات مع مزامنة تلقائية عبر أجهزتك.',
    features: [
      'دليل موحّد يجمع الأفلام والمسلسلات والأنمي.',
      'واجهة الأعمال الرائجة أسبوعياً مع التقييمات والتريلرات.',
      'مكتبة شخصية ومفضلة ومتابعة تقدم الحلقات.',
      'مزامنة البيانات عبر الأجهزة عند تسجيل الدخول.',
      'بحث صوتي وفلترة ذكية حسب التصنيف.',
      'واجهة سينمائية داكنة خالية تماماً من الإعلانات.',
    ],
    technologies: [],
    ctaLabel: 'زيارة Diynosk',
    screenshotCaptions: {
      'diynosk-shot-home': 'الصفحة الرئيسية المباشرة لمنصة Diynosk — أفلام ومسلسلات وأنمي',
    },
  },
  'diynosk-ai': {
    name: 'Diynosk AI',
    shortDescription:
      'استوديو ذكاء اصطناعي أسود خالص للمساعدين المخصّصين والوكلاء والإضافات وتوليد الصور والأكواد والمساحات التعاونية ووضع عدم الاتصال.',
    overview:
      'ابنِ وخصّص وتحدّث مع مساعدين أذكياء في مساحة عمل نظيفة تدعم جميع اللغات والمحادثة الصوتية وقراءة الصور وملفات PDF والصوت والفيديو والأكواد.',
    description:
      'يجمع Diynosk AI الدردشة وتوليد الصور وأدوات البرمجة والإضافات والوكلاء المخصّصين والمساحات التعاونية الحية في استوديو أسود خالص وبسيط. استخدمه كضيف أو اربط حساب Google، وبدّل النماذج بسهولة، وثبّت التطبيق، واستفد من وضع عدم الاتصال (Offline Mode).',
    features: [
      'مساعدون مخصّصون، وكلاء (Agents)، إضافات (Plugins)، وأدوات برمجة.',
      'فهم متعدد الوسائط: صور وPDF وصوت وفيديو وأكواد.',
      'توليد صور ومحادثة صوتية ودعم لجميع اللغات.',
      'مساحات تعاونية (Spaces) لمشاركة المحادثات مباشرة.',
      'وضع عدم الاتصال (Offline Mode) وتطبيق قابل للتثبيت.',
      'مساحة عمل سوداء نظيفة بوضع الضيف أو ربط Google.',
    ],
    technologies: [],
    ctaLabel: 'استكشف Diynosk AI',
    screenshotCaptions: {
      'diynosk-ai-shot-workspace': 'واجهة Diynosk AI المباشرة — الإضافات والوكلاء والأكواد والمساحات',
    },
  },
};
