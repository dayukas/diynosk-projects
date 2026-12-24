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
    team: string;
    emailPlaceholder: string;
    teamSignIn: string;
    signOut: string;
  };
  home: {
    heroHeadline: string;
    heroDescription: string;
    exploreCta: string;
    upcomingCta: string;
    heroImageAlt: string;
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
      team: 'Team',
      emailPlaceholder: 'Email link editable in siteConfig.ts',
      teamSignIn: 'Team Sign In',
      signOut: 'Sign Out',
    },
    home: {
      heroHeadline: 'Independent products. One unified ecosystem.',
      heroDescription:
        'DIYNOSK OFFICIAL is an independent technology and digital products team building applications, AI-powered experiences, entertainment platforms, and desktop software.',
      exploreCta: 'Explore Our Projects',
      upcomingCta: 'Upcoming Releases',
      heroImageAlt:
        'Illustrative dark obsidian architectural visual representing the Diynosk ecosystem',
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
      upcomingSubtitle: 'Editable slots reserved for future Diynosk releases.',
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
      galleryTitle: 'Screenshots & Brand Assets',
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
        'Questions about a Diynosk product, collaborations, or upcoming releases? Update your real email and social links in',
      directEmail: 'Direct Email',
      emailEditableNote: 'Editable placeholder until you provide your official inbox.',
      placeholderBadge: 'Placeholder',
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
        github: { label: 'GitHub', handle: 'Add your GitHub profile' },
        discord: { label: 'Discord', handle: 'Add your Discord invite' },
        x: { label: 'X / Twitter', handle: 'Add your X handle' },
        youtube: { label: 'YouTube', handle: 'Add your YouTube channel' },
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
      team: 'الفريق',
      emailPlaceholder: 'يمكن تعديل البريد في siteConfig.ts',
      teamSignIn: 'دخول الفريق',
      signOut: 'تسجيل الخروج',
    },
    home: {
      heroHeadline: 'منتجات مستقلة. منظومة واحدة موحّدة.',
      heroDescription:
        'DIYNOSK OFFICIAL فريق مستقل للتكنولوجيا والمنتجات الرقمية يطوّر التطبيقات وتجارب الذكاء الاصطناعي ومنصات الترفيه وبرامج سطح المكتب.',
      exploreCta: 'استكشف مشاريعنا',
      upcomingCta: 'الإصدارات القادمة',
      heroImageAlt: 'تصميم بصري داكن توضيحي يعبّر عن منظومة ديينوسك الرسمية',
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
      upcomingSubtitle: 'خانات قابلة للتعديل مخصّصة لإصدارات ديينوسك المستقبلية.',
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
      galleryTitle: 'اللقطات والهوية الرسمية',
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
        'هل لديك استفسار حول أحد منتجات ديينوسك أو التعاون أو الإصدارات القادمة؟ حدّث بريدك وروابط التواصل الفعلية في',
      directEmail: 'البريد المباشر',
      emailEditableNote: 'قيمة مؤقتة قابلة للتعديل حتى تزوّدنا بالبريد الرسمي.',
      placeholderBadge: 'رابط مؤقت',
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
        github: { label: 'GitHub', handle: 'أضف رابط حساب GitHub' },
        discord: { label: 'Discord', handle: 'أضف رابط دعوة Discord' },
        x: { label: 'X / تويتر', handle: 'أضف حساب X الخاص بك' },
        youtube: { label: 'YouTube', handle: 'أضف رابط قناة YouTube' },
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
      'تطبيق موسيقى خفيف مبني بلغة Rust يركّز على السرعة والكفاءة وسلاسة الأداء.',
    overview:
      'يقدّم Vesper تجربة استماع سريعة الاستجابة مع استهلاك منخفض للموارد بفضل بنيته المعتمدة على Rust.',
    description:
      'Vesper هو تطبيق موسيقى خفيف الوزن مبني بلغة Rust، يركّز على السرعة والكفاءة وسلاسة الأداء. تساعد بنيته المدعومة بلغة Rust على تقديم تجربة سريعة الاستجابة مع الحفاظ على خفة استخدام الموارد.',
    features: [
      'مبني بلغة Rust.',
      'بنية خفيفة الوزن.',
      'أداء سريع وسريع الاستجابة.',
      'تجربة استخدام سلسة.',
    ],
    technologies: ['Rust'],
    ctaLabel: 'تحميل Vesper',
    screenshotCaptions: {
      'vesper-preview-1': 'مشغّل الموسيقى Vesper — واجهة كلمات الأغاني المتزامنة',
      'vesper-preview-2': 'عمل فني رسمي من مستودع Vesper',
    },
  },
  hyperclick: {
    name: 'HyperClick',
    shortDescription:
      'برنامج AutoClicker عالي السرعة مصمّم للنقر التلقائي السريع والدقيق مع سرعة وفواصل زمنية قابلة للتخصيص.',
    overview:
      'يتيح HyperClick لمستخدمي سطح المكتب تخصيص سرعة النقر وضبط الفواصل الزمنية وفق احتياجاتهم الخاصة.',
    description:
      'HyperClick هو برنامج نقر تلقائي (AutoClicker) عالي السرعة مصمّم للنقر الآلي السريع والدقيق. يتيح للمستخدمين تخصيص سرعة النقر وتهيئة الفواصل الزمنية للنقر بما يناسب احتياجاتهم.',
    features: [
      'نقر تلقائي عالي السرعة.',
      'سرعة نقر قابلة للتخصيص.',
      'فواصل زمنية قابلة للتهيئة.',
      'إعدادات أتمتة مرنة.',
      'برنامج لسطح المكتب.',
    ],
    technologies: [],
    ctaLabel: 'تحميل HyperClick',
    screenshotCaptions: {
      'hyperclick-preview-1': 'واجهة تطبيق سطح المكتب HyperClick v0.8.4',
    },
  },
  animds: {
    name: 'Animds',
    shortDescription:
      'منصة مخصّصة لاكتشاف وبث الأنمي بدون إعلانات مع تجربة تصفح نظيفة ومنظمة.',
    overview:
      'يوفّر Animds لعشاق الأنمي وجهة واحدة منظمة لاستكشاف العناوين والحلقات من خلال واجهة نظيفة وسهلة الاستخدام.',
    description:
      'Animds هي منصة مخصّصة لاكتشاف وبث الأنمي صُمّمت لعشاق الأنمي. توفّر وجهة منظمة لاستكشاف أعمال وحلقات الأنمي عبر واجهة واضحة وسهلة الوصول.',
    features: [
      'منصة مخصّصة للأنمي.',
      'اكتشاف الأنمي والحلقات.',
      'تجربة تصفح منظمة.',
      'تجربة خالية من الإعلانات.',
    ],
    technologies: [],
    ctaLabel: 'زيارة Animds',
    screenshotCaptions: {
      'animds-preview-1': 'الشعار الرسمي من animds.ai.studio',
    },
  },
  diynosk: {
    name: 'Diynosk',
    shortDescription:
      'منصة ترفيهية خالية من الإعلانات تجمع الأفلام والمسلسلات التلفزيونية والأنمي في وجهة واحدة منظمة.',
    overview:
      'تجمع Diynosk الأفلام والمسلسلات التلفزيونية والأنمي معاً في تجربة تصفح مريحة وخالية من الإعلانات.',
    description:
      'Diynosk هي منصة ترفيهية مخصّصة للأفلام والمسلسلات التلفزيونية والأنمي. تجمع أنواعاً مختلفة من الترفيه في وجهة واحدة منظمة، لتقدّم للمستخدمين تجربة تصفح مريحة بدون إعلانات.',
    features: [
      'أفلام.',
      'مسلسلات تلفزيونية.',
      'أنمي.',
      'اكتشاف محتوى منظّم.',
      'تجربة خالية من الإعلانات.',
    ],
    technologies: [],
    ctaLabel: 'زيارة Diynosk',
    screenshotCaptions: {
      'diynosk-preview-1': 'البانر الرسمي من diynosk.ai.studio',
    },
  },
  'diynosk-ai': {
    name: 'Diynosk AI',
    shortDescription:
      'منصة ذكاء اصطناعي تجمع المساعدة والإنتاجية والإبداع ووضع عدم الاتصال في تجربة واحدة موحّدة.',
    overview:
      'يوفّر Diynosk AI واجهة حديثة ومرنة للتفاعل مع الذكاء الاصطناعي، بما في ذلك وضع عدم الاتصال (Offline Mode).',
    description:
      'Diynosk AI هي منصة ذكاء اصطناعي مصمّمة لجمع المساعدة المتقدمة والإنتاجية والإبداع في تجربة واحدة موحّدة. تتضمن قدرات مثل وضع عدم الاتصال (Offline Mode) وميزات أخرى مدعومة بالذكاء الاصطناعي، مما يوفّر بيئة مرنة للتفاعل مع الذكاء الاصطناعي.',
    features: [
      'وضع عدم الاتصال (Offline Mode).',
      'مساعدة مدعومة بالذكاء الاصطناعي.',
      'قدرات ذكية متعددة.',
      'واجهة حديثة وموحّدة.',
    ],
    technologies: [],
    ctaLabel: 'استكشف Diynosk AI',
    screenshotCaptions: {
      'diynosk-ai-preview-1': 'الشعار الرسمي من diynosk-1.ai.studio',
    },
  },
  'upcoming-slot-1': {
    name: 'خانة مشروع قادم',
    shortDescription:
      'خانة قابلة للتعديل مخصّصة لإصدار قادم من ديينوسك. يمكنك تحديث الاسم والوصف والمميزات والرابط الرسمي في أي وقت.',
    overview:
      'لم يُعلن عن اسم مشروع مستقبلي بعد. استبدل هذه الخانة فور جاهزية التفاصيل.',
    description:
      'تتيح هذه البطاقة القابلة للتعديل لفريق ديينوسك تقديم منتجات مستقبلية دون إعادة تصميم الموقع. عدّلها مباشرة في src/data/projects.ts أو سجّل الدخول لإضافة وتحديث الخانات.',
    features: [
      'اسم ووصف قابلان للتعديل.',
      'حالة ورابط رسمي قابلان للتهيئة.',
      'صفحة تفاصيل مخصّصة جاهزة تلقائياً.',
    ],
    technologies: [],
    ctaLabel: 'عرض التفاصيل',
    screenshotCaptions: {
      'upcoming-1': 'معاينة بصرية تجريدية مؤقتة',
    },
  },
  'upcoming-slot-2': {
    name: 'خانة مشروع قادم 02',
    shortDescription:
      'خانة قابلة للتعديل مخصّصة لمنتج قادم آخر من ديينوسك قيد التخطيط.',
    overview:
      'لم يُعلن عن اسم مشروع مستقبلي بعد. استبدل هذه الخانة فور جاهزية التفاصيل.',
    description:
      'مصمّمة بحيث يتوسع دليل منظومة ديينوسك بصورة طبيعية مع دخول تطبيقات ومنصات جديدة مرحلة التطوير.',
    features: [
      'إعداد مركزي للمشاريع.',
      'يدعم روابط المواقع الرسمية أو إصدارات GitHub.',
      'دعم ثنائي اللغة كامل للعربية والإنجليزية.',
    ],
    technologies: [],
    ctaLabel: 'عرض التفاصيل',
    screenshotCaptions: {
      'upcoming-2': 'معاينة بصرية تجريدية مؤقتة',
    },
  },
};
