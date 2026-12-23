document.addEventListener('DOMContentLoaded', () => {
  const mobileMenuBtn = document.querySelector('.menu-toggle');
  const mainNav = document.getElementById('mainNav');
  const audio = document.getElementById('radioAudio');
  const stickyPlayBtn = document.getElementById('stickyPlayBtn');
  const stickyPlayer = document.getElementById('stickyPlayer');
  const heroPlayBtn = document.getElementById('heroPlayBtn');
  const volumeSlider = document.getElementById('volumeSlider');
  const volumeIcon = document.getElementById('volumeIcon');
  const muteBtn = document.getElementById('muteBtn');
  const playerTrackTitle = document.getElementById('playerTrackTitle');
  const playerSubtitle = document.getElementById('playerSubtitle');
  const breakingNewsGrid = document.getElementById('breakingNewsGrid');
  const archiveNewsGrid = document.getElementById('archiveNewsGrid');
  const archiveSearch = document.getElementById('archiveSearch');
  const archiveDate = document.getElementById('archiveDate');
  const archiveCount = document.getElementById('archiveCount');
  const archiveEmptyState = document.getElementById('archiveEmptyState');
  const newsCategoryEmpty = document.getElementById('newsCategoryEmpty');
  const resetNewsCategory = document.getElementById('resetNewsCategory');

  let activeNewsCategory = 'ሁሉም ዜናዎች';
  let radioNewsData = null;
  let isPlaying = false;
  let lastVolume = 0.8;
  audio.volume = Number(volumeSlider.value);

  const translations = {
    am: {
      siteTitle: 'ኮንሶ ሬዲዮ',
      siteSubtitle: 'ብሮድካስቲንግ',
      navHome: 'መነሻ',
      navLive: 'ቀጥታ ስርጭት',
      navNews: 'ዜናዎች',
      navPodcast: 'ፖድካስት',
      navAbout: 'ስለ እኛ',
      navContact: 'ያግኙን',
      badgeBreaking: '',
      onAirNow: 'አሁን በስርጭት ላይ',
      listenLive: 'ቀጥታ ስርጭት ያዳምጡ',
      pauseLive: 'ስርጭቱን ያቁሙ',
      upNext: 'ቀጥሎ የሚመጣው፦',
      latestNewsTitle: 'ትኩስ ዜናዎች',
      viewAll: 'ሁሉንም ይመልከቱ',
      archiveLink: 'የቆዩ ዜናዎች / ማህደር',
      archiveTitle: 'የቆዩ ዜናዎች / ማህደር',
      archiveSearch: 'በዜና ውስጥ ይፈልጉ',
      archiveDate: 'በቀን ያጣሩ',
      archiveClear: 'ማጣሪያ አጽዳ',
      archiveNoResults: 'የሚዛመድ ዜና አልተገኘም።',
      urgentLabel: 'አስቸኳይ',
      liveOff: 'አሁን በስርጭት ላይ አይደለም',
      updatedAt: 'መጨረሻ የተዘመነው፦ ',
      podcastsTitle: 'ፕሮግራሞች (ፖድካስት)',
      communityTitle: 'አስተያየት፣ ጥቆማ ወይም የማስታወቂያ አገልግሎት ይፈልጋሉ? በTelegram እና በFacebook ቻናሎቻችን በቀጥታ ያግኙን።',
      communityDesc: 'በTelegram እና በFacebook ቻናሎቻችን በቀጥታ ያግኙን።',
      readMore: 'ሙሉውን ያንብቡ ',
      categoryAll: 'ሁሉም ዜናዎች',
      categoryCommunity: 'ማህበረሰብ',
      categoryEducation: 'ትምህርት',
      categoryAgriculture: 'ግብርና',
      categoryHealth: 'ጤና',
      categoryCulture: 'ባህል',
      aboutHeading: 'ስለእኛ',
      fullNameLabel: 'ሙሉ ስም',
      emailLabel: 'ኢሜይል አድራሻ',
      phoneLabel: 'ስልክ ቁጥር',
      subjectLabel: 'ርዕስ',
      messageLabel: 'መልክት',
      submitMessage: 'መልክት ይላኩ',
      telegramContact: 'Telegram ያግኙን',
      facebookContact: 'Facebook ያግኙን',
      newsCommentAction: 'አስተያየት ያጋሩ',
      commentPrefix: 'አስተያየት ለ፡ ',
      pageTitle: 'ኮንሶ ሬዲዮ ብሮድካስቲንግ | Konso Radio Broadcasting',
      pageDescription: 'ኮንሶ ሬዲዮ ብሮድካስቲንግ — ቀጥታ ስርጭት፣ ዜና፣ ፕሮግራም እና ፖድካስት ከካራት፣ ኮንሶ።',
      languageGroup: 'ቋንቋ ይምረጡ',
      langAmLabel: 'አማርኛ',
      langEnLabel: 'እንግሊዝኛ',
      menuOpen: 'ሜኑ ክፈት',
      menuClose: 'ሜኑ ዝጋ',
      mainNavigation: 'ዋና ሜኑ',
      archiveAria: 'የዜና ማህደር',
      archiveSearchPlaceholder: 'ዜና ይፈልጉ...',
      liveHeading: 'ቀጥታ ስርጭት',
      presenterLabel: 'አቅራቢ፦',
      morningSchedule: '02:00 - 04:00 (ጠዋት)',
      upNextSchedule: 'የኮንሶ ባህልና ሙዚቃ',
      contactFormAria: 'የግብረመልስ ቅጽ',
      fullNamePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
      emailPlaceholder: 'ኢሜይል ያስገቡ',
      phonePlaceholder: 'ስልክ ቁጥርዎን ያስገቡ',
      subjectPlaceholder: 'የመልክትዎን ርዕስ ያስገቡ',
      messagePlaceholder: 'መልክትዎን ያስገቡ',
      formValidationError: 'እባክዎ ሁሉንም አስፈላጊ መረጃዎች ያሟሉ።',
      formSending: 'መልክት እየተላከ ነው...',
      formSuccess: 'እናመሰግናለን! መልክትዎ ተልኳል።',
      formFallbackError: 'መልክቱ ላከው አልተሳካም። እባክዎ እንደገና ይሞክሩ።',
      visionHeading: 'ራዕይ፦',
      visionText: 'የኮንሶን ዕምቅ ባህል፣ ታሪክና ቅርስ ለዓለም ማስተዋወቅ፤ የማኅበረሰቡን ልማትና መልካም አስተዳደር በተዓማኒ መረጃ መምራት፤ እንዲሁም ከኮንሶና ከሀገሪቱ አልፎ በምሥራቅ አፍሪካ ግንባር ቀደም ተጽዕኖ ፈጣሪ የኦንላይን ሚዲያ መሆን።',
      missionHeading: 'ተልእኮ፦',
      missionText: 'የኮንሶን ማኅበረሰብ ባህል፣ ቋንቋና የሥራ ታታሪነት ለአዲሱ ትውልድና ለዓለም በዘመናዊ ዲጂታል ሚዲያ ማስተላለፍ፤ ወቅታዊና ተዓማኒ መረጃዎችን በማቅረብ የመልካም አስተዳደር ችግሮች እንዲፈቱ የሕዝብና የመንግሥት ድልድይ መሆን፤ እንዲሁም ሚዲያውን ከግልና ከፖለቲካ ወገንተኝነት ነፃ አድርጎ ለማኅበረሰቡ ዘላቂ ተጠቃሚነት ማብቃት።',
      valuesHeading: 'ቁልፍ እሴቶች፦',
      valuesText: 'እውነተኛነትና ሚዛናዊነት፣ ከግል ዝናና ጥቅም ይልቅ የማኅበረሰቡን ዘላቂ ልማት ማስቀደም፣ የሕዝብ ቅሬታዎችንና የመልካም አስተዳደር ችግሮችን በሙያዊ ሥነ-ምግባር ማጋለጥ፣ እንዲሁም ከባለሙያዎችና ከሕዝብ ጋር በትብብር መሥራት።',
      footerTitle: 'ኮንሶ ሬዲዮ ብሮድካስቲንግ',
      footerDescription: 'እውነተኛነትና ሚዛናዊነት፣ ከግል ዝናና ጥቅም ይልቅ የማኅበረሰቡን ዘላቂ ልማት ማስቀደም፣ የሕዝብ ቅሬታዎችን እና የመልካም አስተዳደር ችግሮችን በሙያዊ ሥነ-ምግባር ማጋለጥ፣ እንዲሁም ከባለሙያዎችና ከሕዝብ ጋር በትብብር መሥራት።',
      quickLinks: 'ፈጣን ሊንኮች',
      archiveFooterLink: 'የዜና ማህደር',
      addressHeading: 'አድራሻ',
      addressText: 'ካራት ከተማ፣ ኮንሶ፣ ኢትዮጵያ',
      socialLinksAria: 'ማህበራዊ ሚዲያ ሊኮች',
      copyright: '© 2026 ኮንሶ ሬዲዮ ብሮድካስቲንግ (Konso Radio Broadcasting). መብቱ በሕግ የተጠበቀ ነው።',
      playPauseAria: 'ይጫወቱ ወይም ያቁሙ',
      muteAria: 'ድምጽ ይዝጉ',
      unmuteAria: 'ድምጽ ይክፈቱ',
      volumeAria: 'ድምጽ',
      playerSubtitle: 'ቀጥታ ስርጭት',
      demoStreamError: 'Stream URL ያስገቡ (Demo Mode)',
      podcastPlaying: 'ፖድካስት በመጫወት ላይ...',
      playAria: 'ይጫወቱ',
      pauseAria: 'ያቁሙ',
      podcastPlayAria: 'ፖድካስት ይጫወቱ',
      podcast1Title: 'ቃለ-መጠይቅ፦ የኮንሶ ባህላዊ አስተዳደር (ኼልታ)',
      podcast1Meta: '42 ደቂቃ • ፖድካስት #14',
      podcast2Title: 'የአርሶ አደሩ ድምጽ፦ የማዳበሪያ አቅርቦት',
      podcast2Meta: '28 ደቂቃ • ፖድካስት #13',
      podcast3Title: 'የወጣቶች ንቃት፦ የቴክኖሎጂ ስራ ፈጠራ',
      podcast3Meta: '35 ደቂቃ • ፖድካስት #12',
      heroNewsTitle: 'እንኳን ወደ Konso Radio Broadcasting በሰላም መጡ!',
      heroNewsDesc: 'ይህ ድረ-ገጽ በኮንሶ ዙሪያ የሚገኙ ወቅታዊ ዜናዎችን፣ የአስተዳደር እና የልማት ሪፖርቶችን፣ ማህበረሰብ ተኮር ዘገባዎችን እንዲሁም የኮንሶን ባህል፣ ታሪክ እና አካባቢ የሚያስተዋውቅ የዲጂታል ሚዲያ መድረክ ነው።',
      categoryFilterAria: 'የዜና ምድቦች',
      categoryEmptyText: 'አሁን ለዚህ ምድብ የሚዛመድ ዜና አልተገኘም።',
      categoryResetText: 'ወደ ሁሉም ዜናዎች ይመለሱ',
      heroImageAlt: 'የኮንሶ ሬዲዮ ብሮድካስቲንግ ስቱዲዮ ሎጎ',
      presenterImageAlt: 'የኮንሶ ሬዲዮ አቅራቢ',
      playerTrackTitle: 'ኮንሶ ሬዲዮ - የቀጥታ ስርጭት'
    },
    en: {
      siteTitle: 'Konso Radio',
      siteSubtitle: 'Broadcasting',
      navHome: 'Home',
      navLive: 'Live',
      navNews: 'News',
      navPodcast: 'Podcasts',
      navAbout: 'About',
      navContact: 'Contact',
      badgeBreaking: 'BREAKING NEWS',
      onAirNow: 'ON AIR NOW',
      listenLive: 'Listen Live',
      pauseLive: 'Stop',
      upNext: 'Up Next:',
      latestNewsTitle: 'Latest News',
      viewAll: 'View All',
      archiveLink: 'News archive',
      archiveTitle: 'Older News / Archive',
      archiveSearch: 'Search news',
      archiveDate: 'Filter by date',
      archiveClear: 'Clear filters',
      archiveNoResults: 'No matching news found.',
      urgentLabel: 'Urgent',
      liveOff: 'Currently off air',
      updatedAt: 'Last updated: ',
      podcastsTitle: 'Featured Podcasts & Replays',
      communityTitle: 'Have news feedback, a tip, or an advertising inquiry? Contact us directly on Telegram and Facebook.',
      communityDesc: 'Reach us directly on our Telegram and Facebook channels.',
      readMore: 'Read more ',
      categoryAll: 'All news',
      categoryCommunity: 'Community',
      categoryEducation: 'Education',
      categoryAgriculture: 'Agriculture',
      categoryHealth: 'Health',
      categoryCulture: 'Culture',
      aboutHeading: 'About Us',
      fullNameLabel: 'Full name',
      emailLabel: 'Email address',
      phoneLabel: 'Phone number',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
      submitMessage: 'Send message',
      telegramContact: 'Contact on Telegram',
      facebookContact: 'Contact on Facebook',
      newsCommentAction: 'Share feedback',
      commentPrefix: 'Feedback on: ',
      pageTitle: 'Konso Radio Broadcasting',
      pageDescription: 'Konso Radio Broadcasting — live audio, news, programs and podcasts from Karat, Konso.',
      languageGroup: 'Choose language',
      langAmLabel: 'አማርኛ',
      langEnLabel: 'English',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      mainNavigation: 'Main navigation',
      archiveAria: 'News archive',
      archiveSearchPlaceholder: 'Search news...',
      liveHeading: 'Live Broadcast',
      presenterLabel: 'Presenter:',
      morningSchedule: '02:00 - 04:00 (Morning)',
      upNextSchedule: 'Konso culture and music',
      contactFormAria: 'Feedback form',
      fullNamePlaceholder: 'Enter your full name',
      emailPlaceholder: 'Enter your email address',
      phonePlaceholder: 'Enter your phone number',
      subjectPlaceholder: 'Enter the message subject',
      messagePlaceholder: 'Enter your message',
      formValidationError: 'Please complete all required fields.',
      formSending: 'Sending message...',
      formSuccess: 'Thank you! Your message has been sent.',
      formFallbackError: 'The message could not be sent. Please try again.',
      visionHeading: 'Vision:',
      visionText: 'Promote Konso’s deep culture, history and heritage worldwide; guide community development and good governance with reliable information; and become a leading East African online media organization with influence beyond Konso and Ethiopia.',
      missionHeading: 'Mission:',
      missionText: 'Transmit Konso community culture, language and work ethic to the new generation and the world through modern digital media; provide timely and reliable information, serve as a bridge between the public and government to help resolve good-governance issues; and keep media free from personal and political bias to deliver lasting benefits to the community.',
      valuesHeading: 'Core Values:',
      valuesText: 'Truthfulness and balance; prioritizing the community’s sustainable development over personal fame or benefit; exposing public concerns and good-governance challenges with professional ethics; and working collaboratively with experts and the public.',
      footerTitle: 'Konso Radio Broadcasting',
      footerDescription: 'Truthfulness and balance, prioritizing the community’s sustainable development over personal fame or benefit, responsibly exposing public concerns and governance challenges, and working collaboratively with experts and the public.',
      quickLinks: 'Quick Links',
      archiveFooterLink: 'News Archive',
      addressHeading: 'Address',
      addressText: 'Karat Town, Konso, Ethiopia',
      socialLinksAria: 'Social media links',
      copyright: '© 2026 Konso Radio Broadcasting. All rights reserved.',
      playPauseAria: 'Play or pause',
      muteAria: 'Mute',
      unmuteAria: 'Unmute',
      volumeAria: 'Volume',
      playerSubtitle: 'Live Broadcast',
      demoStreamError: 'Enter a stream URL (Demo Mode)',
      podcastPlaying: 'Podcast playing...',
      playAria: 'Play',
      pauseAria: 'Pause',
      podcastPlayAria: 'Play podcast',
      podcast1Title: 'Interview: Konso traditional governance (Helta)',
      podcast1Meta: '42 minutes • Podcast #14',
      podcast2Title: 'Farmers’ Voices: Fertilizer Supply',
      podcast2Meta: '28 minutes • Podcast #13',
      podcast3Title: 'Youth Momentum: Technology and Innovation',
      podcast3Meta: '35 minutes • Podcast #12',
      heroNewsTitle: 'Welcome to Konso Radio Broadcasting!',
      heroNewsDesc: 'A digital media platform sharing timely Konso news, governance and development reports, community stories, and coverage of Konso culture, history and landscapes.',
      categoryFilterAria: 'News categories',
      categoryEmptyText: 'No news matching this category is available yet.',
      categoryResetText: 'Return to all news',
      heroImageAlt: 'Konso Radio Broadcasting studio logo',
      presenterImageAlt: 'Konso Radio presenter',
      playerTrackTitle: 'Konso Radio - Live Broadcast'
    }
  };

  const staticNewsTranslations = {
    '📍 የኤሌክትሪክ': {
      title: '📍 Electricity Infrastructure Rehabilitation and Capacity Improvement Project',
      summary: 'The project is rehabilitating and upgrading electricity infrastructure across nine cities, including Konso, to improve access and distribution capacity.',
      tag: 'Electricity'
    },
    'በመስክ ምልከታ': {
      title: 'Field review missions are essential for verifying tangible public benefits',
      summary: 'Executive institutions are being assessed through field visits to confirm practical public benefits and implementation progress.',
      tag: 'Agriculture'
    },
    'የዩኔስኮ': {
      title: 'UNESCO representatives, ambassadors and diplomats visited Gamole Amba village',
      summary: 'Delegates visited UNESCO-registered Konso heritage villages to promote culture, tourism and sustainable community development.',
      tag: 'Culture and Tourism'
    },
    'በተጠባቂው': {
      title: 'Gulele City defeated Konso New York 1–0 in the reserve league',
      summary: 'Gulele City won 1–0 in the reserve league match after making effective use of its goal opportunity.',
      tag: 'Sports'
    }
  };

  function applyStaticNewsTranslations(lang) {
    document.querySelectorAll('.news-card').forEach((card) => {
      const title = card.querySelector('h3');
      const firstParagraph = card.querySelector('.news-body p');
      const tag = card.querySelector('.tag');
      const image = card.querySelector('img');
      const date = card.querySelector('.news-date');
      if (!title) return;

      if (!title.dataset.amText) {
        title.dataset.amText = title.textContent.trim();
        if (firstParagraph) firstParagraph.dataset.amText = firstParagraph.textContent;
        if (tag) tag.dataset.amText = tag.textContent.trim();
        if (image) image.dataset.amAlt = image.alt;
        if (date) date.dataset.amText = date.textContent.trim();
      }

      const key = Object.keys(staticNewsTranslations).find((prefix) => title.dataset.amText.includes(prefix));
      if (!key) return;
      const translated = staticNewsTranslations[key];

      title.textContent = lang === 'en' ? translated.title : title.dataset.amText;
      if (firstParagraph) firstParagraph.textContent = lang === 'en' ? translated.summary : firstParagraph.dataset.amText;

      card.querySelectorAll('.news-body p').forEach((paragraph, index) => {
        if (lang === 'en' && index > 0) paragraph.hidden = true;
        else paragraph.hidden = false;
      });
      if (tag) tag.textContent = lang === 'en' ? translated.tag : tag.dataset.amText;
      if (image) image.alt = lang === 'en'
        ? translated.title
        : image.dataset.amAlt;
      if (date) {
        const englishDates = {
          '2026-12-21': 'December 21, 2026',
          '2026-12-17': 'December 17, 2026',
          '2026-12-11': 'December 11, 2026',
          '2026-12-07': 'December 7, 2026'
        };
        date.textContent = lang === 'en'
          ? (englishDates[card.dataset.date] || card.dataset.date)
          : date.dataset.amText;
      }

      const action = card.querySelector('.news-comment-action');
      if (action) {
        const feedbackTitle = lang === 'en' ? translated.title : title.dataset.amText;
        action.dataset.newsTitle = feedbackTitle;
        action.setAttribute('aria-label', `${lang === 'en' ? 'Share feedback' : 'አስተያየት ያጋሩ'}: ${feedbackTitle}`);
        const actionLabel = action.querySelector('span');
        if (actionLabel) actionLabel.textContent = lang === 'en' ? 'Share feedback' : 'አስተያየት ያጋሩ';
      }
    });
  }

  function currentDict() {
    const lang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') === 'en' ? 'en' : 'am';
    return translations[lang];
  }

  function parseNewsDate(value) {
    if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const timestamp = Date.parse(`${value}T00:00:00Z`);
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== value) return null;
    return timestamp;
  }

  function sortNewestFirst(items) {
    return [...items].sort((first, second) => {
      const firstDate = parseNewsDate(first.date);
      const secondDate = parseNewsDate(second.date);
      if (firstDate === null) return secondDate === null ? 0 : 1;
      if (secondDate === null) return -1;
      return secondDate - firstDate;
    });
  }

  function inferNewsCategory(story) {
    const allowed = ['ማህበረሰብ', 'ትምህርት', 'ግብርና', 'ጤና', 'ባህል'];
    if (typeof story.category === 'string' && allowed.includes(story.category)) return story.category;

    const text = `${story.title || ''} ${story.summary || ''}`;
    if (/ጤና|ሆስፒታል|ደዌ|መድኃኒት/.test(text)) return 'ጤና';
    if (/ትምህርት|ተማሪ|ትምህርት ቤት/.test(text)) return 'ትምህርት';
    if (/ግብርና|እርሻ|ስንዴ|መስኖ|ዘር/.test(text)) return 'ግብርና';
    if (/ባህል|ቱሪዝም|ዩኔስኮ|ቅርስ/.test(text)) return 'ባህል';
    return 'ማህበረሰብ';
  }

  function getLocalizedNewsValue(story, field) {
    const lang = document.querySelector('.lang-btn.active')?.dataset.lang === 'en' ? 'en' : 'am';
    if (lang === 'en') {
      const bilingualKey = `${field}_en`;
      if (typeof story[bilingualKey] === 'string' && story[bilingualKey].trim()) return story[bilingualKey];
    }
    return typeof story[field] === 'string' ? story[field] : '';
  }

  function getLocalizedLiveValue(live, field) {
    const lang = document.querySelector('.lang-btn.active')?.dataset.lang === 'en' ? 'en' : 'am';
    if (lang === 'en' && typeof live[`${field}_en`] === 'string' && live[`${field}_en`].trim()) {
      return live[`${field}_en`];
    }
    return typeof live[field] === 'string' ? live[field] : '';
  }

  function createNewsCard(story) {
    const card = document.createElement('article');
    card.className = 'news-card';
    card.dataset.category = inferNewsCategory(story);

    if (parseNewsDate(story.date) !== null) card.dataset.date = story.date;

    if (typeof story.image === 'string' && story.image.trim()) {
      const media = document.createElement('div');
      media.className = 'news-img';
      const image = document.createElement('img');
      image.src = story.image;
      image.alt = getLocalizedNewsValue(story, 'title') || '';
      media.append(image);

      if (story.urgent) {
        const urgentTag = document.createElement('span');
        urgentTag.className = 'tag tag-earth';
        urgentTag.dataset.i18n = 'urgentLabel';
        urgentTag.textContent = currentDict().urgentLabel;
        media.append(urgentTag);
      }
      card.append(media);
    }

    const body = document.createElement('div');
    body.className = 'news-body';
    const date = document.createElement('time');
    date.className = 'news-date';
    if (parseNewsDate(story.date) !== null) date.dateTime = story.date;
    date.textContent = story.date || '';
    const title = document.createElement('h3');
    title.textContent = getLocalizedNewsValue(story, 'title') || '';
    const summary = document.createElement('p');
    summary.textContent = getLocalizedNewsValue(story, 'summary') || '';
    body.append(date, title, summary);

    const action = createNewsCommentAction(getLocalizedNewsValue(story, 'title') || '');
    body.append(action);
    card.append(body);
    return card;
  }

  function createNewsCommentAction(newsTitle) {
    const action = document.createElement('button');
    action.type = 'button';
    action.className = 'news-comment-action';
    action.dataset.newsTitle = newsTitle;
    action.setAttribute('aria-label', `አስተያየት ያጋሩ: ${newsTitle}`);
    action.innerHTML = `<span>${currentDict().newsCommentAction || 'አስተያየት ያጋሩ'}</span><span aria-hidden="true">→</span>`;
    action.addEventListener('click', () => prefillContactFromNews(newsTitle));
    return action;
  }

  function prefillContactFromNews(newsTitle) {
    const contactSection = document.getElementById('contact');
    const subjectInput = document.getElementById('subject');
    const messageTextarea = document.getElementById('message');
    if (!contactSection || !subjectInput || !messageTextarea) return;

    const autoPrefill = currentDict().commentPrefix
      ? `${currentDict().commentPrefix}${newsTitle}`
      : `አስተያየት ለ፡ ${newsTitle}`;
    const canReplace = !subjectInput.value.trim()
      || subjectInput.dataset.autoFilled === 'true'
      || subjectInput.value === subjectInput.dataset.autoFilledValue;

    if (canReplace) {
      subjectInput.value = autoPrefill;
      subjectInput.dataset.autoFilled = 'true';
      subjectInput.dataset.autoFilledValue = autoPrefill;
      subjectInput.dataset.newsTitle = newsTitle;
    }

    if (typeof setMenu === 'function') setMenu(false);

    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      messageTextarea.focus({ preventScroll: true });
      messageTextarea.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 450);
  }

  function attachNewsCommentActions(root = document) {
    root.querySelectorAll('.news-card').forEach((card) => {
      if (card.querySelector('.news-comment-action')) return;
      const body = card.querySelector('.news-body');
      const title = card.querySelector('h3');
      if (!body || !title) return;
      body.append(createNewsCommentAction(title.textContent.trim()));
    });
  }

  function renderNewsList(container, items) {
    container.replaceChildren(...items.map(createNewsCard));
  }

  function applyNewsCategory(category) {
    activeNewsCategory = category;

    document.querySelectorAll('.news-category-tab').forEach((tab) => {
      const active = tab.dataset.category === activeNewsCategory;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      tab.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    let categoryMatchCount = 0;
    [breakingNewsGrid, archiveNewsGrid].forEach((grid) => {
      Array.from(grid.children).forEach((card) => {
        const matchesCategory = activeNewsCategory === 'ሁሉም ዜናዎች'
          || card.dataset.category === activeNewsCategory;
        card.dataset.categoryMatch = matchesCategory ? 'true' : 'false';
        card.hidden = !matchesCategory;
        if (!card.hidden) card.hidden = true;
        if (matchesCategory) {
          categoryMatchCount += 1;
        }
      });
    });

    filterArchive();

    if (newsCategoryEmpty) {
      newsCategoryEmpty.hidden = activeNewsCategory === 'ሁሉም ዜናዎች' || categoryMatchCount > 0;
    }
  }

  function filterArchive() {
    const query = archiveSearch.value.trim().toLocaleLowerCase();
    const selectedDate = archiveDate.value;
    const cards = Array.from(archiveNewsGrid.children);
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesQuery = !query || card.textContent.toLocaleLowerCase().includes(query);
      const matchesDate = !selectedDate || card.dataset.date === selectedDate;
      const matchesCategory = activeNewsCategory === 'ሁሉም ዜናዎች'
        || card.dataset.category === activeNewsCategory;
      card.hidden = !(matchesQuery && matchesDate && matchesCategory);
      if (!card.hidden) visibleCount += 1;
    });

    archiveCount.textContent = `${visibleCount}/${cards.length}`;
    archiveEmptyState.hidden = visibleCount > 0;
  }

  function updateLiveContent(live) {
    if (!live || typeof live !== 'object') return;
    const isOnAir = live.status !== false;
    const liveDot = document.getElementById('liveDot');
    const liveStatusLabel = document.getElementById('liveStatusLabel');
    const liveHost = document.getElementById('liveHost');
    const liveUpdatedAt = document.getElementById('liveUpdatedAt');
    const streamSource = audio.querySelector('source');

    if (live.title) document.getElementById('currentShowTitle').textContent = getLocalizedLiveValue(live, 'title');
    if (live.host) liveHost.textContent = getLocalizedLiveValue(live, 'host');
    liveDot.hidden = !isOnAir;
    liveStatusLabel.dataset.i18n = isOnAir ? 'onAirNow' : 'liveOff';
    liveStatusLabel.textContent = isOnAir ? currentDict().onAirNow : currentDict().liveOff;
    liveUpdatedAt.textContent = live.updatedAt ? currentDict().updatedAt + live.updatedAt : '';

    if (live.streamUrl && streamSource) {
      streamSource.src = live.streamUrl;
      audio.load();
    }
  }

  async function loadRadioContent() {
    if (window.location.protocol === 'file:') return;

    try {
      const response = await fetch('data/konso-radio.json', { cache: 'no-store' });
      if (!response.ok) return;
      const data = await response.json();
      if (!data || !Array.isArray(data.breakingNews) || !Array.isArray(data.archiveNews)) return;

      radioNewsData = data;
      renderNewsList(breakingNewsGrid, sortNewestFirst(data.breakingNews));
      renderNewsList(archiveNewsGrid, sortNewestFirst(data.archiveNews));
      updateLiveContent(data.live);
      applyNewsCategory(activeNewsCategory);
      filterArchive();
    } catch {
      filterArchive();
    }
  }

  const archiveFallbackCards = Array.from(breakingNewsGrid.querySelectorAll('[data-archive-fallback]'));
  sortNewestFirst(archiveFallbackCards.map((card) => ({ date: card.dataset.date, card }))).forEach(({ card }) => {
    card.removeAttribute('data-archive-fallback');
    archiveNewsGrid.append(card);
  });
  attachNewsCommentActions(document);

  document.querySelectorAll('.news-category-tab').forEach((tab) => {
    tab.addEventListener('click', () => applyNewsCategory(tab.dataset.category));
  });

  if (resetNewsCategory) {
    resetNewsCategory.addEventListener('click', () => applyNewsCategory('ሁሉም ዜናዎች'));
  }

  document.querySelectorAll('a[href="#news-archive"]').forEach((link) => {
    link.addEventListener('click', () => {
      document.getElementById('news-archive').open = true;
    });
  });

  archiveSearch.addEventListener('input', filterArchive);
  archiveDate.addEventListener('input', filterArchive);
  document.getElementById('archiveClear').addEventListener('click', () => {
    archiveSearch.value = '';
    archiveDate.value = '';
    filterArchive();
  });
  filterArchive();
  applyNewsCategory(activeNewsCategory);
  loadRadioContent();

  const contactForm = document.getElementById('contactForm');
  const contactStatus = document.getElementById('contactStatus');
  const subjectInput = document.getElementById('subject');

  if (subjectInput) {
    subjectInput.addEventListener('input', () => {
      subjectInput.dataset.autoFilled = 'false';
      delete subjectInput.dataset.autoFilledValue;
      delete subjectInput.dataset.newsTitle;
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        if (contactStatus) {
          contactStatus.textContent = currentDict().formValidationError;
          contactStatus.dataset.state = 'validation';
        }
        return;
      }

      if (contactStatus) {
        contactStatus.textContent = currentDict().formSending;
        contactStatus.dataset.state = 'sending';
      }
      window.setTimeout(() => {
        if (contactStatus) {
          contactStatus.textContent = currentDict().formSuccess;
          contactStatus.dataset.state = 'success';
        }
        contactForm.reset();
        if (subjectInput) {
          subjectInput.dataset.autoFilled = 'false';
          delete subjectInput.dataset.autoFilledValue;
          delete subjectInput.dataset.newsTitle;
        }
      }, 300);
    });
  }

  function setMenu(open) {
    const isOpen = open && window.matchMedia('(max-width: 768px)').matches;
    mainNav.classList.toggle('open', isOpen);
    document.body.classList.toggle('nav-open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    mobileMenuBtn.setAttribute('aria-label', isOpen ? currentDict().menuClose : currentDict().menuOpen);
    mobileMenuBtn.textContent = isOpen ? '×' : '☰';
  }

  mobileMenuBtn.addEventListener('click', () => {
    setMenu(mobileMenuBtn.getAttribute('aria-expanded') !== 'true');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  document.addEventListener('click', (event) => {
    const clickedOutsideMenu = !mainNav.contains(event.target) && !mobileMenuBtn.contains(event.target);
    if (mobileMenuBtn.getAttribute('aria-expanded') === 'true' && clickedOutsideMenu) setMenu(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) setMenu(false);
  });

  function updateActiveNavLink() {
    const activeHref = window.location.hash || '#home';
    mainNav.querySelectorAll('a').forEach((link) => {
      const isActive = link.getAttribute('href') === activeHref;
      link.classList.toggle('active', isActive);
      if (isActive) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  window.addEventListener('hashchange', updateActiveNavLink);
  updateActiveNavLink();

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  function updateVolumeIcon() {
    const volume = Number(audio.volume);
    if (volume === 0) {
      volumeIcon.className = 'fa-solid fa-volume-xmark';
      muteBtn.setAttribute('aria-label', currentDict().unmuteAria);
    } else if (volume < 0.5) {
      volumeIcon.className = 'fa-solid fa-volume-low';
      muteBtn.setAttribute('aria-label', currentDict().muteAria);
    } else {
      volumeIcon.className = 'fa-solid fa-volume-high';
      muteBtn.setAttribute('aria-label', currentDict().muteAria);
    }
  }

  function updatePlayUI(playing) {
    stickyPlayBtn.querySelector('i').className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    heroPlayBtn.querySelector('i').className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    heroPlayBtn.querySelector('span').textContent = playing ? currentDict().pauseLive : currentDict().listenLive;
    stickyPlayer.classList.toggle('is-playing', playing);
    stickyPlayBtn.setAttribute('aria-label', playing ? currentDict().pauseAria : currentDict().playAria);
  }

  function togglePlay() {
    if (!isPlaying) {
      audio.play()
        .then(() => {
          isPlaying = true;
          updatePlayUI(true);
        })
        .catch(() => {
          isPlaying = true;
          updatePlayUI(true);
          playerSubtitle.textContent = currentDict().demoStreamError;
        });
    } else {
      audio.pause();
      isPlaying = false;
      updatePlayUI(false);
    }
  }

  stickyPlayBtn.addEventListener('click', togglePlay);
  heroPlayBtn.addEventListener('click', togglePlay);

  volumeSlider.addEventListener('input', (event) => {
    audio.volume = Number(event.target.value);
    if (audio.volume > 0) lastVolume = audio.volume;
    updateVolumeIcon();
  });

  muteBtn.addEventListener('click', () => {
    if (audio.volume > 0) {
      lastVolume = audio.volume || lastVolume;
      audio.volume = 0;
      volumeSlider.value = 0;
    } else {
      audio.volume = lastVolume || 0.8;
      volumeSlider.value = audio.volume;
    }
    updateVolumeIcon();
  });

  document.querySelectorAll('.pod-play-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      playerTrackTitle.textContent = btn.getAttribute('data-pod-title');
      playerSubtitle.textContent = currentDict().podcastPlaying;
      isPlaying = true;
      updatePlayUI(true);
    });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setLanguage(btn.dataset.lang);
    });
  });

  function setLanguage(language) {
    const lang = language === 'en' ? 'en' : 'am';
    const dict = translations[lang] || translations.am;

    document.documentElement.lang = lang === 'en' ? 'en' : 'am';
    try {
      localStorage.setItem('konso_lang', lang);
    } catch (_) {}

    document.title = dict.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', dict.pageDescription);

    document.querySelectorAll('.lang-btn').forEach((item) => {
      const active = item.dataset.lang === lang;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', active ? 'true' : 'false');
      item.setAttribute('aria-label', item.dataset.lang === 'en' ? dict.langEnLabel : dict.langAmLabel);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const value = dict[el.dataset.i18nPlaceholder];
      if (value) el.setAttribute('placeholder', value);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const value = dict[el.dataset.i18nAria];
      if (value) el.setAttribute('aria-label', value);
    });

    document.querySelectorAll('[data-i18n-meta]').forEach((el) => {
      const value = dict[el.dataset.i18nMeta];
      if (value) el.setAttribute('content', value);
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const value = dict[el.dataset.i18nAlt];
      if (value) el.setAttribute('alt', value);
    });

    const liveBadge = document.querySelector('.live-badge');
    if (liveBadge) liveBadge.textContent = dict.liveBadge;
    const playerTrack = document.getElementById('playerTrackTitle');
    if (playerTrack && !isPlaying) playerTrack.textContent = dict.playerTrackTitle;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!dict[key]) return;

      const original = el.dataset.originalText || el.textContent.trim();
      if (!el.dataset.originalText) el.dataset.originalText = original;

      el.textContent = dict[key];
    });

    const mainMenu = document.getElementById('mainNav');
    if (mainMenu) mainMenu.setAttribute('aria-label', dict.mainNavigation);

    if (mobileMenuBtn) {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-label', expanded ? dict.menuClose : dict.menuOpen);
    }

    const categoryEmptyText = document.querySelector('#newsCategoryEmpty p');
    if (categoryEmptyText) categoryEmptyText.textContent = dict.categoryEmptyText;
    if (resetNewsCategory) resetNewsCategory.textContent = dict.categoryResetText;

    document.querySelectorAll('.news-comment-action').forEach((action) => {
      const label = action.querySelector('span');
      if (label) label.textContent = dict.newsCommentAction || 'አስተያየት ያጋሩ';
      action.setAttribute('aria-label', `${dict.newsCommentAction}: ${action.dataset.newsTitle || ''}`);
    });

    document.querySelectorAll('.pod-play-btn').forEach((btn, index) => {
      const keys = ['podcast1Title', 'podcast2Title', 'podcast3Title'];
      btn.dataset.podTitle = dict[keys[index]] || btn.dataset.podTitle;
    });

    if (radioNewsData) {
      renderNewsList(breakingNewsGrid, sortNewestFirst(radioNewsData.breakingNews));
      renderNewsList(archiveNewsGrid, sortNewestFirst(radioNewsData.archiveNews));
      updateLiveContent(radioNewsData.live);
      applyNewsCategory(activeNewsCategory);
      filterArchive();
    } else {
      const liveTitle = document.getElementById('currentShowTitle');
      if (liveTitle && dict.liveHeading) liveTitle.textContent = dict.liveHeading;
      const liveHost = document.getElementById('liveHost');
      if (liveHost) liveHost.textContent = lang === 'en' ? 'Amaro Arsaba' : 'አማሮ አርሳባ';
    }

    updateVolumeIcon();
    applyStaticNewsTranslations(lang);
    updatePlayUI(isPlaying);

    if (subjectInput && subjectInput.dataset.autoFilled === 'true' && subjectInput.dataset.newsTitle) {
      subjectInput.value = `${dict.commentPrefix}${subjectInput.dataset.newsTitle}`;
      subjectInput.dataset.autoFilledValue = subjectInput.value;
    }

    if (contactStatus && contactStatus.dataset.state) {
      const statusKeys = {
        validation: 'formValidationError',
        sending: 'formSending',
        success: 'formSuccess',
        fallback: 'formFallbackError'
      };
      contactStatus.textContent = dict[statusKeys[contactStatus.dataset.state]] || '';
    }
  }

  let savedLanguage = 'am';
  try {
    savedLanguage = localStorage.getItem('konso_lang') === 'en' ? 'en' : 'am';
  } catch (_) {}
  window.applyLanguage = setLanguage;
  setLanguage(savedLanguage);

  // Logo motion is handled by the lightweight CSS 24-hour animation.
});
