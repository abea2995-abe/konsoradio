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
      navSchedule: 'ፕሮግራሞች',
      navPodcast: 'ፖድካስት',
      navAbout: 'ስለ እኛ',
      badgeBreaking: 'ዋና ዜና',
      onAirNow: 'አሁን በስርጭት ላይ',
      listenLive: 'ቀጥታ ስርጭት ያዳምጡ',
      pauseLive: 'ስርጭቱን ያቁሙ',
      upNext: 'ቀጥሎ የሚመጣው፦',
      latestNewsTitle: 'ትኩስ ዜናዎች',
      viewAll: 'ሁሉንም ይመልከቱ',
      todaySchedule: 'የዛሬ የፕሮግራም መርሐ-ግብር',
      fullSchedule: 'ሙሉ ሳምንታዊ መርሐ-ግብር',
      podcastsTitle: 'ያለፉ ፕሮግራሞች (ፖድካስት)',
      communityTitle: 'አስተያየት፣ ጥቆማ ወይም የማስታወቂያ አገልግሎት ይፈልጋሉ?',
      communityDesc: 'በTelegram እና በFacebook ቻናሎቻችን በቀጥታ ያግኙን።',
      readMore: 'ሙሉውን ያንብቡ '
    },
    en: {
      siteTitle: 'Konso Radio',
      siteSubtitle: 'Broadcasting',
      navHome: 'Home',
      navLive: 'Live',
      navNews: 'News',
      navSchedule: 'Schedule',
      navPodcast: 'Podcasts',
      navAbout: 'About',
      badgeBreaking: 'BREAKING NEWS',
      onAirNow: 'ON AIR NOW',
      listenLive: 'Listen Live',
      pauseLive: 'Stop',
      upNext: 'Up Next:',
      latestNewsTitle: 'Latest News',
      viewAll: 'View All',
      todaySchedule: "Today's Schedule",
      fullSchedule: 'Full Weekly Schedule',
      podcastsTitle: 'Featured Podcasts & Replays',
      communityTitle: 'Have a news tip, feedback, or ad inquiry?',
      communityDesc: 'Reach us directly on our Telegram and Facebook channels.',
      readMore: 'Read more '
    },
    kxc: {
      siteTitle: 'Konso Radio',
      siteSubtitle: 'Broadcasting',
      navHome: 'Ooda',
      navLive: 'Kallatti',
      navNews: 'Oduu',
      navSchedule: 'Sagantaa',
      navPodcast: 'Podcast',
      navAbout: 'Waaʼee Keenya',
      badgeBreaking: 'ODUU GUDDAA',
      onAirNow: 'AMMA QILLEENSA IRRAA',
      listenLive: 'Kallattiin Dhaggeeffadhaa',
      pauseLive: 'Dhaabi',
      upNext: 'Itti Aanee:',
      latestNewsTitle: 'Oduu Haaraa',
      viewAll: 'Hunda Ilaalaa',
      todaySchedule: 'Sagantaa Harʼaa',
      fullSchedule: 'Sagantaa Torbanii',
      podcastsTitle: 'Sagantaalee Darban',
      communityTitle: 'Yaada yookiin beeksisa qabduu?',
      communityDesc: 'Telegram fi Facebook irratti nu quunnamaa.',
      readMore: 'Dubbisaa '
    }
  };

  function currentDict() {
    const lang = document.querySelector('.lang-btn.active')?.getAttribute('data-lang') || 'am';
    return translations[lang];
  }

  function setMenu(open) {
    mainNav.classList.toggle('open', open);
    document.body.classList.toggle('nav-open', open);
    mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileMenuBtn.setAttribute('aria-label', open ? 'ሜኑ ዝጋ' : 'ሜኑ ክፈት');
    mobileMenuBtn.textContent = open ? '×' : '☰';
  }

  mobileMenuBtn.addEventListener('click', () => {
    setMenu(!mainNav.classList.contains('open'));
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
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
      muteBtn.setAttribute('aria-label', 'Unmute');
    } else if (volume < 0.5) {
      volumeIcon.className = 'fa-solid fa-volume-low';
      muteBtn.setAttribute('aria-label', 'Mute');
    } else {
      volumeIcon.className = 'fa-solid fa-volume-high';
      muteBtn.setAttribute('aria-label', 'Mute');
    }
  }

  function updatePlayUI(playing) {
    stickyPlayBtn.querySelector('i').className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    heroPlayBtn.querySelector('i').className = playing ? 'fa-solid fa-pause' : 'fa-solid fa-play';
    heroPlayBtn.querySelector('span').textContent = playing ? currentDict().pauseLive : currentDict().listenLive;
    stickyPlayer.classList.toggle('is-playing', playing);
    stickyPlayBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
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
          playerSubtitle.textContent = 'Stream URL ያስገቡ (Demo Mode)';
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
      playerSubtitle.textContent = 'ፖድካስት በመጫወት ላይ...';
      isPlaying = true;
      updatePlayUI(true);
    });
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.lang-btn').forEach((item) => item.classList.remove('active'));
      btn.classList.add('active');
      const dict = translations[btn.getAttribute('data-lang')];

      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!dict[key]) return;
        const textNode = Array.from(el.childNodes).find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
        if (textNode) textNode.textContent = dict[key];
        else el.textContent = dict[key];
      });

      updatePlayUI(isPlaying);
    });
  });
});
