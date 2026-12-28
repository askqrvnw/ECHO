import './style.css'

import { supabase } from './lib/supabaseClient.js'

const content = [
  { name: 'RUN BTS', type: '111 episodes', category: 'shows', color: 'run' },
  { name: 'BON VOYAGE', type: '4 seasons', category: 'tours', color: 'voyage' },
  { name: 'IN THE SOOP', type: '2 seasons', category: 'shows', color: 'soop' },
  { name: 'ARE YOU SURE?!', type: '2 seasons', category: 'shows', color: 'sure' },
  { name: 'BANGTAN BOMB', type: 'Videos', category: 'behind', color: 'bomb' },
  { name: 'SUCHWITA', type: 'Episodes', category: 'shows', color: 'suchwita' },
  { name: 'G.C.F', type: '8 films', category: 'vlogs', color: 'gcf' },
]

const seasons = [1, 2, 3, 4]

const episodes = seasons.map(season =>
  Array.from({ length: 8 }, (_, index) => ({
    id: `bv-${season}-${index + 1}`,
    season,
    number: index + 1,
    sub: '',
    dub: ''
  }))
).flat()

// ARE YOU SURE?! — 2 сезона, по 8 эпизодов
const sureSeasons = [1, 2]

const sureEpisodes = sureSeasons.map(season =>
  Array.from({ length: 8 }, (_, index) => ({
    id: `ays-${season}-${index + 1}`,
    season,
    number: index + 1,
    sub: '',
    dub: ''
  }))
).flat()

// IN THE SOOP — 2 сезона, 1 сезон: 8 эпизодов, 2 сезон: 5 эпизодов
const soopSeasons = [1, 2]

const soopEpisodes = soopSeasons.map(season =>
  Array.from({ length: season === 1 ? 8 : 5 }, (_, index) => ({
    id: `soop-${season}-${index + 1}`,
    season,
    number: index + 1,
    sub: '',
    dub: ''
  }))
).flat()

// SUCHWITA — 27 основных выпусков
const suchwitaGuests = [
  'RM',
  'Shin Dong-yup',
  'TAEYANG',
  'HOSHI',
  'TABLO',
  'Lee Sung-min',
  'Jimin',
  'YEONJUN & TAEHYUN',
  'RM & Agust D',
  'WOOZI',
  'Lee Na-young',
  'Jin',
  'Jo Se-ho',
  'j-hope',
  'Jung Kook',
  'Hwang Min-hyun',
  'Lee Kang-in',
  'V',
  'Kim Jong-wan',
  'TAEMIN',
  'Jung Kook',
  'Uhm Jung-hwa',
  'Kim Nam-gil',
  'IU',
  'Jung Yong-hwa',
  'Lee Sung-kyung',
  'Jang Yi-jeong (EL CAPITXN)'
]

const suchwitaEpisodes = suchwitaGuests.map((guest, index) => ({
  id: `suchwita-${index + 1}`,
  number: index + 1,
  guest,
  sub: '',
  dub: ''
}))

// GOLDEN CLOSET FILM by JK — 8 films
const gcfFilms = [
  'G.C.F in Tokyo',
  'G.C.F in Osaka',
  'G.C.F in USA',
  'G.C.F in Saipan',
  'G.C.F in Newark',
  'G.C.F 3J @2018 MMA Practice',
  'G.C.F in Helsinki',
  'G.C.F in Budapest'
].map((title, index) => ({
  id: `gcf-${index + 1}`,
  number: index + 1,
  title,
  date: '',
  sub: '',
  dub: ''
}))

// Все эпизоды для общего прогресса и избранного
const allEpisodes = [...episodes, ...sureEpisodes, ...soopEpisodes, ...suchwitaEpisodes, ...gcfFilms]

const translations = {
  ru: {
    archive: 'АРХИВ КОНТЕНТА BTS',
    welcome: 'Твоё место.<br>Наши воспоминания.',
    discover: 'Открыть каталог',
    categories: ['Всё', 'Шоу', 'Путешествия', 'За кадром', 'Влоги', 'Другое'],
    categoryKeys: ['all', 'shows', 'tours', 'behind', 'vlogs', 'more'],
    explore: 'ИССЛЕДУЙ АРХИВ',
    content: 'Контент BTS',
    seeAll: 'Смотреть всё →',
    recently: 'НОВОЕ В АРХИВЕ',
    recentTitle: 'Каждый момент<br>хранит историю.',
    recentText: 'Сохраняй любимые воспоминания.',
    navigation: 'НАВИГАЦИЯ',
    home: 'Главная',
    profile: 'Профиль',
    favorites: 'Избранное',
    friends: 'Друзья',
    achievements: 'Достижения',
    reviews: 'Отзывы',
    contact: 'Связаться с нами',
    settings: 'Настройки',
    changeLanguage: 'Сменить язык',
    language: 'Язык',
    personal: 'ТВОЁ ЛИЧНОЕ ПРОСТРАНСТВО',
    yourProfile: 'Твой профиль ARMY',
    profileWelcome: 'Добро пожаловать в ECHO.',
    emptyFavorites: 'Здесь пока ничего нет.',
    backHome: 'На главную',
    coming: 'Раздел готовится',
    comingText: 'Этот раздел скоро появится в ECHO.',
    banner1: 'Вместе навсегда',
    banner2: 'За пределами сцены',
    banner3: 'Моменты, которые мы храним',
    bannerSub1: '13.06.2013 — ∞',
    bannerSub2: 'ARIRANG TOUR',
    bannerSub3: 'Наши воспоминания',
    allContent: 'Весь контент',
    seasons: 'СЕЗОНЫ',
    season: 'Сезон',
    episode: 'Эпизод',
    watched: 'Просмотрено',
    notWatched: 'Не просмотрено',
    sub: 'С субтитрами',
    dub: 'С озвучкой',
    watch: 'Смотреть',
    progress: 'Прогресс просмотра',
    totalProgress: 'Общий прогресс',
    back: 'Назад',
    noLink: 'Ссылка пока не добавлена',
    completed: 'Завершено',
    episodes: 'эпизодов',
    favorite: 'Добавить в избранное',
    removeFavorite: 'Убрать из избранного',
    emptySeason: 'Эпизодов пока нет.',
  },
  en: {
    archive: 'BTS CONTENT ARCHIVE',
    welcome: 'Your place.<br>Our memories.',
    discover: 'Explore content',
    categories: ['All', 'Shows', 'Tours', 'Behind', 'Vlogs', 'More'],
    categoryKeys: ['all', 'shows', 'tours', 'behind', 'vlogs', 'more'],
    explore: 'EXPLORE THE ARCHIVE',
    content: 'BTS Content',
    seeAll: 'See all →',
    recently: 'FRESH FROM THE ARCHIVE',
    recentTitle: 'Every moment<br>has a story.',
    recentText: 'Keep your favorite memories close.',
    navigation: 'NAVIGATION',
    home: 'Home',
    profile: 'Profile',
    favorites: 'Favorites',
    friends: 'Friends',
    achievements: 'Achievements',
    reviews: 'Reviews',
    contact: 'Contact',
    settings: 'Settings',
    changeLanguage: 'Change language',
    language: 'Language',
    personal: 'YOUR PERSONAL SPACE',
    yourProfile: 'Your ARMY profile',
    profileWelcome: 'Welcome to ECHO.',
    emptyFavorites: 'Nothing here yet.',
    backHome: 'Back home',
    coming: 'Coming soon',
    comingText: 'This section will be available soon.',
    banner1: 'Together Forever',
    banner2: 'Beyond The Stage',
    banner3: 'Moments We Keep',
    bannerSub1: '13.06.2013 — ∞',
    bannerSub2: 'ARIRANG TOUR',
    bannerSub3: 'Our memories',
    allContent: 'All content',
    seasons: 'SEASONS',
    season: 'Season',
    episode: 'Episode',
    watched: 'Watched',
    notWatched: 'Not watched',
    sub: 'Subtitles',
    dub: 'Dubbed',
    watch: 'Watch',
    progress: 'Viewing progress',
    totalProgress: 'Total progress',
    back: 'Back',
    noLink: 'Link not added yet',
    completed: 'Completed',
    episodes: 'episodes',
    favorite: 'Add to favorites',
    removeFavorite: 'Remove from favorites',
    emptySeason: 'No episodes yet.',
  }
}

const slides = [
  { label: 'BTS', title: 'banner1', subtitle: 'bannerSub1' },
  { label: 'THE JOURNEY', title: 'banner2', subtitle: 'bannerSub2' },
  { label: 'ECHO', title: 'banner3', subtitle: 'bannerSub3' },
]

let lang = localStorage.getItem('echo-language') || 'ru'
let activeSlide = 0
let activeCategory = 'all'
let activePage = 'home'
let selectedSeason = 1
let activeShow = 'bonvoyage'
let darkMode = localStorage.getItem('echo-theme') !== 'light'
let drawerOpen = false

let favorites = JSON.parse(localStorage.getItem('echo-favorites') || '[]')
let watched = JSON.parse(localStorage.getItem('echo-watched') || '[]')

// Данные профиля
function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem('echo-profile')) || {
      nickname: '',
      photo: '',
      armyId: '',
      bias: '',
      biasWrecker: '',
      armySince: ''
    }
  } catch {
    return {
      nickname: '',
      photo: '',
      armyId: '',
      bias: '',
      biasWrecker: '',
      armySince: ''
    }
  }
}

let profile = loadProfile()
let profileEditorOpen = false
let draftProfile = null

const btsMembers = [
  'RM',
  'Jin',
  'SUGA',
  'j-hope',
  'Jimin',
  'V',
  'Jungkook'
]

if (!profile.armyId) {
  profile.armyId = 'ECHO-' + Math.floor(100000 + Math.random() * 900000)
  localStorage.setItem('echo-profile', JSON.stringify(profile))
}

function saveProfile() {
  localStorage.setItem('echo-profile', JSON.stringify(profile))
}

const app = document.querySelector('#app')
const t = () => translations[lang]

function contentType(item) {
  const labels = {
    ru: {
      'RUN BTS': '111 серий',
      'BON VOYAGE': '4 сезона',
      'IN THE SOOP': '2 сезона',
      'ARE YOU SURE?!': '2 сезона',
      'BANGTAN BOMB': 'Видео',
      'SUCHWITA': 'Выпуски',
      'G.C.F': '8 фильмов'
    },
    en: {
      'RUN BTS': '111 episodes',
      'BON VOYAGE': '4 seasons',
      'IN THE SOOP': '2 seasons',
      'ARE YOU SURE?!': '2 seasons',
      'BANGTAN BOMB': 'Videos',
      'SUCHWITA': 'Episodes',
      'G.C.F': '8 films'
    }
  }
  return labels[lang][item.name]
}

function saveData() {
  localStorage.setItem('echo-watched', JSON.stringify(watched))
  localStorage.setItem('echo-favorites', JSON.stringify(favorites))
}

async function syncProgressToSupabase() {
  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const points = Array.isArray(watched) ? watched.length * 10 : 0

    const { error } = await supabase
      .from('profiles')
      .update({
        watched,
        favorites,
        points
      })
      .eq('id', user.id)

    if (error) {
      console.error('ECHO: ошибка сохранения прогресса:', error)
    }
  } catch (e) {
    console.error('ECHO: syncProgressToSupabase:', e)
  }
}

const originalSaveData = saveData
saveData = function () {
  originalSaveData()
  syncProgressToSupabase()
}

function getSeasonEpisodes(season) {
  const list = activeShow === 'areyousure'
    ? sureEpisodes
    : activeShow === 'inthesoop'
      ? soopEpisodes
      : episodes

  return list.filter(item => item.season === season)
}

function getShowEpisodes() {
  return activeShow === 'areyousure'
    ? sureEpisodes
    : activeShow === 'inthesoop'
      ? soopEpisodes
      : activeShow === 'suchwita'
        ? suchwitaEpisodes
        : activeShow === 'gcf'
          ? gcfFilms
          : episodes
}

function getShowTitle() {
  return activeShow === 'areyousure'
    ? 'ARE YOU SURE?!'
    : activeShow === 'inthesoop'
      ? 'IN THE SOOP'
      : activeShow === 'bonvoyage'
        ? 'BON VOYAGE'
        : activeShow === 'suchwita'
          ? 'SUCHWITA'
          : activeShow === 'gcf'
            ? 'GOLDEN CLOSET FILM'
            : 'UNKNOWN'
}

function getShowSeasons() {
  return activeShow === 'areyousure'
    ? sureSeasons
    : activeShow === 'inthesoop'
      ? soopSeasons
      : seasons
}

function getProgress(list) {
  if (!list.length) return 0
  const count = list.filter(item => watched.includes(item.id)).length
  return Math.round(count / list.length * 100)
}

function progressBar(value) {
  return `
    <div class="progress-track">
      <div class="progress-fill" style="width:${value}%"></div>
    </div>
  `
}

function episodeCard(ep, showType = 'season') {
  const done = watched.includes(ep.id)
  const liked = favorites.includes(ep.id)

  return `
    <article class="episode-card">
      <div class="episode-top">
        <div>
          <p class="eyebrow">
            ${showType === 'suchwita'
              ? `EPISODE ${String(ep.number).padStart(2, '0')}`
              : showType === 'gcf'
                ? `G.C.F FILM ${String(ep.number).padStart(2, '0')}`
                : `${t().season} ${ep.season}`}
          </p>
          <h3>
            ${showType === 'suchwita'
              ? ep.guest
              : showType === 'gcf'
                ? ep.title
                : `${t().episode} ${ep.number}`}
          </h3>
        </div>

        <button class="episode-heart ${liked ? 'liked' : ''}"
          data-favorite="${ep.id}"
          aria-label="${liked ? t().removeFavorite : t().favorite}">
          ${liked ? '♥' : '♡'}
        </button>
      </div>

      <div class="episode-links">
        <button class="video-link" data-video="sub" data-id="${ep.id}">
          <span>SUB</span>${t().sub} <b>→</b>
        </button>
        <button class="video-link" data-video="dub" data-id="${ep.id}">
          <span>DUB</span>${t().dub} <b>→</b>
        </button>
      </div>

      <label class="watched-control">
        <input type="checkbox" data-watched="${ep.id}" ${done ? 'checked' : ''}>
        <span class="custom-check"></span>
        <span>${done ? t().watched : t().notWatched}</span>
      </label>
    </article>
  `
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(item => item !== id)
    : [...favorites, id]
  saveData()
  render()
}

function toggleWatched(id) {
  watched = watched.includes(id)
    ? watched.filter(item => item !== id)
    : [...watched, id]
  saveData()
  render()
}

function render() {
  document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'

  app.innerHTML = `
    <div class="app-shell">
      <header class="topbar">
        <button class="icon-btn menu-btn" id="menuBtn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>

        <a class="wordmark" href="#" data-page="home">ECHO</a>

        <div class="header-actions">
          <button class="icon-btn" id="themeBtn">
            ${darkMode ? '☼' : '☾'}
          </button>
          <button class="profile-avatar" data-page="profile">
            ${profile?.photo
              ? `<img src="${profile.photo}" alt="Profile">`
              : (profile?.nickname?.trim()?.[0]?.toUpperCase() || 'A')}
          </button>
        </div>
      </header>

      <main>
        ${activePage === 'home' ? homePage()
          : activePage === 'profile' ? profilePage()
          : activePage === 'favorites' ? favoritesPage()
          : activePage === 'content' ? contentPage()
          : activePage === 'bonvoyage' ? bonVoyagePage()
          : activePage === 'areyousure' ? areYouSurePage()
          : activePage === 'inthesoop' ? inTheSoopPage()
          : activePage === 'suchwita' ? suchwitaPage()
          : activePage === 'gcf' ? gcfPage()
          : activePage === 'season' ? seasonPage()
          : placeholderPage()}
      </main>

      <nav class="bottom-nav">
        <button class="${activePage === 'home' ? 'active' : ''}" data-page="home">
          <span>⌂</span>${t().home}
        </button>
        <button class="${activePage === 'profile' ? 'active' : ''}" data-page="profile">
          <span>♙</span>${t().profile}
        </button>
      </nav>

      ${drawerOpen ? drawer() : ''}
    </div>
  `

  bindEvents()
}

function homePage() {
  const filtered = activeCategory === 'all'
    ? content
    : content.filter(item => item.category === activeCategory)

  const totalProgress = getProgress(allEpisodes)

  return `
    <section class="welcome">
      <p class="eyebrow">${t().archive}</p>
      <h1>${t().welcome}</h1>
    </section>

    <section class="hero-section">
      <div class="hero-banner slide-${activeSlide}">
        <div class="hero-content">
          <span class="eyebrow">${slides[activeSlide].label}</span>
          <h2>${t()[slides[activeSlide].title]}</h2>
          <p>${t()[slides[activeSlide].subtitle]}</p>
          <button class="outline-btn" data-page="content">
            ${t().discover} <span>→</span>
          </button>
        </div>
        <div class="slide-controls">
          ${slides.map((_, i) => `
            <button class="slide-dot ${i === activeSlide ? 'selected' : ''}"
              data-slide="${i}"></button>
          `).join('')}
        </div>
      </div>
    </section>

    <section class="total-progress-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${t().totalProgress}</p>
          <h2>ECHO ARCHIVE</h2>
        </div>
        <strong>${totalProgress}%</strong>
      </div>
      ${progressBar(totalProgress)}
      <p class="progress-caption">
        ${watched.filter(id => allEpisodes.some(ep => ep.id === id)).length} / ${allEpisodes.length}
        ${t().episodes}
      </p>
    </section>

    <section class="category-section">
      <div class="category-list">
        ${t().categories.map((name, i) => `
          <button class="category-chip ${activeCategory === t().categoryKeys[i] ? 'selected' : ''}"
            data-category="${t().categoryKeys[i]}">${name}</button>
        `).join('')}
      </div>
    </section>

    <section class="content-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${t().explore}</p>
          <h2>${t().content}</h2>
        </div>
        <button class="text-link" data-page="content">${t().seeAll}</button>
      </div>

      <div class="content-grid">
        ${filtered.map(item => `
          <article class="content-card">
            <div class="poster ${item.color}">
              <span class="poster-title">${item.name}</span>
              <button class="favorite-btn ${favorites.includes(item.name) ? 'liked' : ''}"
                data-favorite="${item.name}">${favorites.includes(item.name) ? '♥' : '♡'}</button>
            </div>
            <div class="card-info">
              <div>
                <h3>${item.name}</h3>
                <p>${contentType(item)}</p>
              </div>
              <button class="arrow-btn" data-content="${item.name}">→</button>
            </div>
          </article>
        `).join('')}
      </div>
    </section>

    <section class="recent-section">
      <div class="section-heading">
        <div>
          <p class="eyebrow">${t().recently}</p>
          <h2>${t().allContent}</h2>
        </div>
      </div>
      <div class="recent-card">
        <span class="eyebrow">ECHO</span>
        <h3>${t().recentTitle}</h3>
        <p>${t().recentText}</p>
      </div>
    </section>
  `
}

function contentPage() {
  return `
    <section class="profile-page">
      <button class="back-btn" data-page="home">← ${t().back}</button>
      <p class="eyebrow">${t().explore}</p>
      <h1>${t().content}</h1>

      <div class="content-grid catalog-grid">
        ${content.map(item => `
          <article class="content-card">
            <div class="poster ${item.color}">
              <span class="poster-title">${item.name}</span>
              <button class="favorite-btn ${favorites.includes(item.name) ? 'liked' : ''}"
                data-favorite="${item.name}">${favorites.includes(item.name) ? '♥' : '♡'}</button>
            </div>
            <div class="card-info">
              <div><h3>${item.name}</h3><p>${contentType(item)}</p></div>
              <button class="arrow-btn" data-content="${item.name}">→</button>
            </div>
          </article>
        `).join('')}
      </div>
    </section>
  `
}

function bonVoyagePage() {
  const allProgress = getProgress(episodes)

  return `
    <section class="profile-page">
      <button class="back-btn" data-page="content">← ${t().back}</button>
      <p class="eyebrow">BTS TRAVEL SERIES</p>
      <h1>BON VOYAGE</h1>

      <div class="show-progress">
        <div class="section-heading">
          <span>${t().totalProgress}</span>
          <strong>${allProgress}%</strong>
        </div>
        ${progressBar(allProgress)}
        <p class="progress-caption">
          ${watched.filter(id => episodes.some(ep => ep.id === id)).length} / 32
          ${t().episodes}
        </p>
      </div>

      <p class="eyebrow season-label">${t().seasons}</p>

      <div class="season-grid">
        ${seasons.map(season => {
          const list = getSeasonEpisodes(season)
          const progress = getProgress(list)

          return `
            <button class="season-card" data-season="${season}">
              <span class="season-number">0${season}</span>
              <span class="season-name">${t().season} ${season}</span>
              <span class="season-count">8 ${t().episodes}</span>
              ${progressBar(progress)}
              <span class="season-percent">${progress}%</span>
              <span class="season-arrow">→</span>
            </button>
          `
        }).join('')}
      </div>
    </section>
  `
}

function inTheSoopPage() {
  const allProgress = getProgress(soopEpisodes)

  return `
    <section class="profile-page">
      <button class="back-btn" data-page="content">← ${t().back}</button>
      <p class="eyebrow">BTS HEALING & REALITY SHOW</p>
      <h1>IN THE SOOP</h1>

      <div class="show-progress">
        <div class="section-heading">
          <span>${t().totalProgress}</span>
          <strong>${allProgress}%</strong>
        </div>
        ${progressBar(allProgress)}
        <p class="progress-caption">
          ${soopEpisodes.filter(ep => watched.includes(ep.id)).length} / 13
          ${t().episodes}
        </p>
      </div>

      <p class="eyebrow season-label">${t().seasons}</p>

      <div class="season-grid">
        ${soopSeasons.map(season => {
          const list = soopEpisodes.filter(ep => ep.season === season)
          const progress = getProgress(list)

          return `
            <button class="season-card" data-season="${season}">
              <span class="season-number">0${season}</span>
              <span class="season-name">${t().season} ${season}</span>
              <span class="season-count">${list.length} ${t().episodes}</span>
              ${progressBar(progress)}
              <span class="season-percent">${progress}%</span>
              <span class="season-arrow">→</span>
            </button>
          `
        }).join('')}
      </div>
    </section>
  `
}

function suchwitaPage() {
  const progress = getProgress(suchwitaEpisodes)

  return `
    <section class="profile-page">
      <button class="back-btn" data-page="content">← ${t().back}</button>

      <p class="eyebrow">SUGA'S TALK SHOW</p>
      <h1>SUCHWITA</h1>
      <p class="progress-caption">
        SUGA's drinking show with special guests.
      </p>

      <div class="show-progress">
        <div class="section-heading">
          <span>${t().totalProgress}</span>
          <strong>${progress}%</strong>
        </div>
        ${progressBar(progress)}
        <p class="progress-caption">
          ${suchwitaEpisodes.filter(ep => watched.includes(ep.id)).length}
          / ${suchwitaEpisodes.length} ${t().episodes}
        </p>
      </div>

      <p class="eyebrow season-label">EPISODES</p>

      <div class="episode-list">
        ${suchwitaEpisodes.map(ep => episodeCard(ep, 'suchwita')).join('')}
      </div>
    </section>
  `
}

function gcfPage() {
  const progress = getProgress(gcfFilms)

  return `
    <section class="profile-page">
      <button class="back-btn" data-page="content">← ${t().back}</button>

      <p class="eyebrow">JUNG KOOK'S GOLDEN CLOSET FILM</p>
      <h1>GOLDEN CLOSET FILM</h1>

      <div class="show-progress">
        <div class="section-heading">
          <span>${t().totalProgress}</span>
          <strong>${progress}%</strong>
        </div>
        ${progressBar(progress)}
        <p class="progress-caption">
          ${gcfFilms.filter(ep => watched.includes(ep.id)).length} / ${gcfFilms.length}
          films
        </p>
      </div>

      <p class="eyebrow season-label">FILMS</p>

      <div class="episode-list">
        ${gcfFilms.map(ep => episodeCard(ep, 'gcf')).join('')}
      </div>
    </section>
  `
}

function areYouSurePage() {
  const allProgress = getProgress(sureEpisodes)

  return `
    <section class="profile-page">
      <button class="back-btn" data-page="content">← ${t().back}</button>
      <p class="eyebrow">BTS TRAVEL & REALITY SHOW</p>
      <h1>ARE YOU SURE?!</h1>

      <div class="show-progress">
        <div class="section-heading">
          <span>${t().totalProgress}</span>
          <strong>${allProgress}%</strong>
        </div>
        ${progressBar(allProgress)}
        <p class="progress-caption">
          ${sureEpisodes.filter(ep => watched.includes(ep.id)).length} / 16
          ${t().episodes}
        </p>
      </div>

      <p class="eyebrow season-label">${t().seasons}</p>

      <div class="season-grid">
        ${sureSeasons.map(season => {
          const list = sureEpisodes.filter(ep => ep.season === season)
          const progress = getProgress(list)

          return `
            <button class="season-card" data-season="${season}">
              <span class="season-number">0${season}</span>
              <span class="season-name">${t().season} ${season}</span>
              <span class="season-count">8 ${t().episodes}</span>
              ${progressBar(progress)}
              <span class="season-percent">${progress}%</span>
              <span class="season-arrow">→</span>
            </button>
          `
        }).join('')}
      </div>
    </section>
  `
}

function seasonPage() {
  const list = getSeasonEpisodes(selectedSeason)
  const progress = getProgress(list)
  const showTitle = getShowTitle()
  const backPage = activeShow === 'areyousure'
    ? 'areyousure'
    : activeShow === 'inthesoop'
      ? 'inthesoop'
      : 'bonvoyage'
  return `
    <section class="profile-page">
      <button class="back-btn" data-page="${backPage}">← ${showTitle}</button>

      <p class="eyebrow">${t().seasons}</p>
      <h1>${showTitle}</h1>
      <h2 class="season-page-title">${t().season} ${selectedSeason}</h2>

      <div class="show-progress">
        <div class="section-heading">
          <span>${t().progress}</span>
          <strong>${progress}%</strong>
        </div>
        ${progressBar(progress)}
        <p class="progress-caption">
          ${list.filter(ep => watched.includes(ep.id)).length} / ${list.length}
          ${t().episodes}
        </p>
      </div>

      <div class="episode-list">
  ${list.map(ep => episodeCard(ep, 'season')).join('')}
</div>
      </div>
    </section>
  `
}

function profilePage() {
  const isRu = lang === 'ru'

  const currentProfile = profileEditorOpen && draftProfile
    ? draftProfile
    : profile

  const watchedCount = watched.filter(id =>
    allEpisodes.some(ep => ep.id === id)
  ).length

  const avatar = currentProfile.photo
    ? `<img src="${currentProfile.photo}" alt="Profile photo">`
    : (currentProfile.nickname
        ? currentProfile.nickname.charAt(0).toUpperCase()
        : 'A')

  return `
    <section class="profile-page">
      <div class="profile-card">
        <button class="profile-edit-btn"
          data-edit-profile title="Edit profile">✎</button>

        <div class="profile-header">
          <div class="large-avatar">${avatar}</div>
          <div class="profile-heading">
            <h2>${currentProfile.nickname || 'Nickname'}</h2>
            <p>ARMY ID: ${profile.armyId}</p>
          </div>
        </div>

        <div class="profile-stats">
          <div>
            <strong>${watchedCount}</strong>
            <span>${isRu ? 'Просмотрено' : 'Watched'}</span>
          </div>
          <div>
            <strong>${favorites.length}</strong>
            <span>${isRu ? 'Избранное' : 'Favorites'}</span>
          </div>
          <div>
            <strong>${watchedCount * 10}</strong>
            <span>Points</span>
          </div>
        </div>

        <div class="personal-info">
          <h3>${isRu ? 'Личная информация' : 'Personal information'}</h3>

          <div>
            <span>Bias</span>
            <strong>${currentProfile.bias || '—'}</strong>
          </div>

          <div>
            <span>Bias wrecker</span>
            <strong>${currentProfile.biasWrecker || '—'}</strong>
          </div>

          <div>
            <span>ARMY since</span>
            <strong>${currentProfile.armySince || '—'}</strong>
          </div>
        </div>
      </div>

      ${profileEditorOpen ? `
        <div class="profile-modal-overlay">
          <div class="profile-modal">
            <h2>${isRu ? 'Редактировать профиль' : 'Edit Profile'}</h2>

            <label>${isRu ? 'Фото профиля' : 'Profile photo'}</label>

            <div class="photo-edit-area">
              <div class="photo-preview large-avatar">
                ${avatar}
              </div>

              <label class="photo-upload-btn">
                ${isRu ? 'Выбрать фото' : 'Choose photo'}
                <input type="file" id="profilePhotoInput"
                  accept="image/*" hidden>
              </label>
            </div>

            <label>${isRu ? 'Имя пользователя' : 'Nickname'}</label>
            <input data-profile-input="nickname"
              value="${currentProfile.nickname}" maxlength="30">

            <label>ARMY ID</label>
            <input value="${profile.armyId}" readonly>

            <label>Bias</label>
            <select data-profile-input="bias">
              <option value="None">None</option>
              ${btsMembers.map(member => `
                <option value="${member}"
                  ${currentProfile.bias === member ? 'selected' : ''}>
                  ${member}
                </option>
              `).join('')}
            </select>

            <label>Bias wrecker</label>
            <select data-profile-input="biasWrecker">
              <option value="None">None</option>
              ${btsMembers.map(member => `
                <option value="${member}"
                  ${currentProfile.biasWrecker === member ? 'selected' : ''}>
                  ${member}
                </option>
              `).join('')}
            </select>

            <label>ARMY since</label>
            <select data-profile-input="armySince">
              <option value="">—</option>
              ${Array.from({length: 14}, (_, i) => 2026 - i).map(year => `
                <option value="${year}"
                  ${String(currentProfile.armySince) === String(year) ? 'selected' : ''}>
                  ${year}
                </option>
              `).join('')}
            </select>

            <div class="profile-modal-actions">
              <button data-cancel-profile>
                ${isRu ? 'Отмена' : 'Cancel'}
              </button>
              <button data-save-profile>
                ${isRu ? 'Сохранить' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      ` : ''}
    </section>
  `
}

function favoritesPage() {
  const savedShows = content.filter(item => favorites.includes(item.name))
  const savedEpisodes = allEpisodes.filter(ep => favorites.includes(ep.id))

  return `
    <section class="profile-page">
      <p class="eyebrow">ECHO</p>
      <h1>${t().favorites}</h1>

      ${savedShows.length ? `
        <p class="eyebrow favorite-heading">SHOWS</p>
        <div class="content-grid">
          ${savedShows.map(item => `
            <article class="content-card">
              <div class="poster ${item.color}">
                <span class="poster-title">${item.name}</span>
                <button class="favorite-btn liked" data-favorite="${item.name}">♥</button>
              </div>
              <div class="card-info">
                <h3>${item.name}</h3>
                <button class="arrow-btn" data-content="${item.name}">→</button>
              </div>
            </article>
          `).join('')}
        </div>
      ` : ''}

      ${savedEpisodes.length ? `
        <p class="eyebrow favorite-heading">EPISODES</p>
        <div class="episode-list">
          ${savedEpisodes.map(ep => `
  <article class="episode-card">
    <div class="episode-top">
      <div>
        <h3>${ep.id.startsWith('suchwita-')
          ? 'SUCHWITA'
          : ep.id.startsWith('gcf-')
            ? 'GOLDEN CLOSET FILM'
            : ep.id.startsWith('ays-')
              ? 'ARE YOU SURE?!'
              : ep.id.startsWith('soop-')
                ? 'IN THE SOOP'
                : 'BON VOYAGE'}</h3>

        ${ep.id.startsWith('suchwita-')
          ? `<p>Episode ${String(ep.number).padStart(2, '0')} · ${ep.guest}</p>`
          : ep.id.startsWith('gcf-')
            ? `<p>${ep.title}</p>`
            : `<p>${t().season} ${ep.season} · ${t().episode} ${ep.number}</p>`}
      </div>
    </div>

    ${ep.id.startsWith('suchwita-')
      ? `<button class="text-link" data-open-suchwita="true">SUCHWITA →</button>`
      : ep.id.startsWith('gcf-')
        ? `<button class="text-link" data-open-gcf="true">GOLDEN CLOSET FILM →</button>`
        : `<button class="text-link"
            data-open-season="${ep.season}"
            data-show="${ep.id.startsWith('ays-')
              ? 'areyousure'
              : ep.id.startsWith('soop-')
                ? 'inthesoop'
                : 'bonvoyage'}">
            ${t().back} →
          </button>`}
  </article>
`).join('')}
        </div>
      ` : ''}

      ${!savedShows.length && !savedEpisodes.length
        ? `<p>${t().emptyFavorites}</p>` : ''}
    </section>
  `
}

function placeholderPage() {
  return `
    <section class="profile-page">
      <p class="eyebrow">ECHO</p>
      <h1>${t().coming}</h1>
      <p>${t().comingText}</p>
      <button class="outline-btn" data-page="home">${t().backHome}</button>
    </section>
  `
}

function drawer() {
  const links = [
    ['⌂', 'home', t().home],
    ['▤', 'content', t().content],
    ['♡', 'favorites', t().favorites],
    ['♧', 'friends', t().friends],
    ['✧', 'achievements', t().achievements],
    ['✉', 'reviews', t().reviews],
    ['↗', 'contact', t().contact],
    ['⚙', 'settings', t().settings],
  ]

  return `
    <div class="drawer-overlay" id="drawerOverlay">
      <aside class="drawer">
        <div class="drawer-header">
          <span class="wordmark">ECHO</span>
          <button class="icon-btn" id="closeDrawer">×</button>
        </div>
        <p class="eyebrow">${t().navigation}</p>
        ${links.map(([icon, page, name]) => `
          <button class="drawer-link" data-page="${page}">
            <span>${icon}</span>${name}
          </button>
        `).join('')}
        <div class="language-area">
          <p class="eyebrow">${t().language}</p>
          <button class="language-btn" id="languageBtn">
            <span>◎</span>${t().changeLanguage}
            <b>${lang.toUpperCase()} ↓</b>
          </button>
        </div>
        <div class="drawer-footer">13.06.2013 — ∞</div>
      </aside>
    </div>
  `
}

function bindEvents() {
  document.querySelector('#menuBtn')?.addEventListener('click', () => {
    drawerOpen = true
    render()
  })

  document.querySelector('#closeDrawer')?.addEventListener('click', () => {
    drawerOpen = false
    render()
  })

  document.querySelector('#drawerOverlay')?.addEventListener('click', e => {
    if (e.target.id === 'drawerOverlay') {
      drawerOpen = false
      render()
    }
  })

  document.querySelector('#themeBtn')?.addEventListener('click', () => {
    darkMode = !darkMode
    localStorage.setItem('echo-theme', darkMode ? 'dark' : 'light')
    render()
  })

  document.querySelector('#languageBtn')?.addEventListener('click', () => {
    lang = lang === 'ru' ? 'en' : 'ru'
    localStorage.setItem('echo-language', lang)
    render()
  })

  document.querySelectorAll('[data-page]').forEach(button => {
    button.addEventListener('click', () => {
      activePage = button.dataset.page
      drawerOpen = false
      render()
    })
  })

  document.querySelectorAll('[data-slide]').forEach(button => {
    button.addEventListener('click', () => {
      activeSlide = Number(button.dataset.slide)
      render()
    })
  })

  document.querySelectorAll('[data-category]').forEach(button => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category
      render()
    })
  })

  document.querySelectorAll('[data-favorite]').forEach(button => {
    button.addEventListener('click', () => {
      toggleFavorite(button.dataset.favorite)
    })
  })

  document.querySelectorAll('[data-content]').forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.content

    if (name === 'BON VOYAGE') {
      activeShow = 'bonvoyage'
      activePage = 'bonvoyage'
    } else if (name === 'ARE YOU SURE?!') {
      activeShow = 'areyousure'
      activePage = 'areyousure'
    } else if (name === 'IN THE SOOP') {
      activeShow = 'inthesoop'
      activePage = 'inthesoop'
    } else if (name === 'SUCHWITA') {
      activePage = 'suchwita'
    } else if (name === 'G.C.F') {
      activeShow = 'gcf'
      activePage = 'gcf'
    } else {
      activePage = 'placeholder'
    }

    render()
  })
})

  document.querySelectorAll('[data-season]').forEach(button => {
    button.addEventListener('click', () => {
      selectedSeason = Number(button.dataset.season)
      activePage = 'season'
      render()
    })
  })

  document.querySelectorAll('[data-watched]').forEach(input => {
    input.addEventListener('change', () => {
      toggleWatched(input.dataset.watched)
    })
  })

  document.querySelectorAll('[data-open-season]').forEach(button => {
  button.addEventListener('click', () => {
    selectedSeason = Number(button.dataset.openSeason)
    activeShow = button.dataset.show || 'bonvoyage'
    activePage = 'season'
    render()
  })
})
  document.querySelectorAll('[data-open-suchwita]').forEach(button => {
  button.addEventListener('click', () => {
    activePage = 'suchwita'
    render()
  })
})
document.querySelectorAll('[data-open-gcf]').forEach(button => {
  button.addEventListener('click', () => {
    activeShow = 'gcf'
    activePage = 'gcf'
    render()
  })
})
  document.querySelectorAll('[data-video]').forEach(button => {
  button.addEventListener('click', () => {
    const ep = button.dataset.id.startsWith('suchwita-')
      ? suchwitaEpisodes.find(item => item.id === button.dataset.id)
      : getShowEpisodes().find(item => item.id === button.dataset.id)

    const url = ep?.[button.dataset.video]

    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      alert(t().noLink)
    }
  })
})
// Редактирование профиля
document.querySelector('[data-edit-profile]')?.addEventListener('click', () => {
  draftProfile = { ...profile }
  profileEditorOpen = true
  render()
})

document.querySelector('[data-cancel-profile]')?.addEventListener('click', () => {
  profileEditorOpen = false
  draftProfile = null
  render()
})

document.querySelectorAll('[data-profile-input]').forEach(input => {
  input.addEventListener('change', () => {
    draftProfile[input.dataset.profileInput] = input.value
  })
})

document.querySelector('[data-save-profile]')?.addEventListener('click', async () => {
  profile = { ...draftProfile }
  saveProfile()

  profileEditorOpen = false
  draftProfile = null
  render()

  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser()

    if (userError) throw userError
    if (!user) throw new Error('Пользователь не авторизован')

    const { error } = await supabase
      .from('profiles')
      .update({
        nickname: profile.nickname,
        photo_url: profile.photo,
        bias: profile.bias,
        bias_wrecker: profile.biasWrecker,
        army_since: profile.armySince
      })
      .eq('id', user.id)

    if (error) throw error

    console.log('ECHO: профиль сохранён в Supabase')
  } catch (error) {
    console.error('ECHO: ошибка синхронизации профиля:', error)
    alert('Не удалось синхронизировать профиль с сервером. Данные сохранены на этом устройстве.')
  }
})

// Загрузка фотографии
document.querySelector('#profilePhotoInput')?.addEventListener('change', event => {
  const file = event.target.files[0]
  if (!file) return

  if (file.size > 5 * 1024 * 1024) {
    alert(lang === 'ru'
      ? 'Фото должно быть меньше 5 МБ'
      : 'Photo must be smaller than 5 MB')
    return
  }

  const reader = new FileReader()

  reader.onload = () => {
    const img = new Image()

    img.onload = () => {
      const canvas = document.createElement('canvas')
      const maxSize = 400
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height))

      canvas.width = img.width * scale
      canvas.height = img.height * scale

      const ctx = canvas.getContext('2d')
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

      draftProfile.photo = canvas.toDataURL('image/jpeg', 0.8)
      render()
    }

    img.src = reader.result
  }

  reader.readAsDataURL(file)
})
}

// Telegram авторизациясы
async function initializeApp() {
  const tg = window.Telegram?.WebApp

  tg?.ready()

  const initData = tg?.initData

  if (!initData) {
    console.log('Telegram initData отсутствует')
    render()
    return
  }

  try {
    console.log('Авторизация ECHO...')

    const { data, error } = await supabase.functions.invoke(
      'telegram_auth',
      {
        body: { initData }
      }
    )

    if (error) throw error

    if (!data?.success || !data?.session) {
      throw new Error(data?.error || 'Ошибка авторизации')
    }

    const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
      access_token: data.session.access_token,
      refresh_token: data.session.refresh_token
    })

    if (sessionError) throw sessionError

    console.log('ECHO: авторизация успешна')

    let dbProfile = data.profile

    if (!dbProfile) {
      const userId = sessionData?.user?.id || data.session.user?.id

      if (userId) {
        const { data: fetchedProfile, error: profileError } = await supabase
          .from('profiles')
          .select('army_id, nickname, photo_url, bias, bias_wrecker, army_since, watched, favorites, points')
          .eq('id', userId)
          .maybeSingle()

        if (profileError) {
          console.error('ECHO: ошибка загрузки профиля из Supabase:', profileError)
        } else {
          dbProfile = fetchedProfile
        }
      }
    }

    if (dbProfile) {
      profile = {
        armyId: dbProfile.army_id ?? profile.armyId,
        nickname: dbProfile.nickname ?? profile.nickname,
        photo: dbProfile.photo_url ?? profile.photo,
        bias: dbProfile.bias ?? profile.bias,
        biasWrecker: dbProfile.bias_wrecker ?? profile.biasWrecker,
        armySince: dbProfile.army_since ?? profile.armySince
      }

      saveProfile()
      if (Array.isArray(dbProfile.watched) && dbProfile.watched.length > 0) {
        watched = dbProfile.watched
        localStorage.setItem('echo-watched', JSON.stringify(watched))
      } else if (Array.isArray(watched) && watched.length > 0) {
        syncProgressToSupabase()
      }

      if (Array.isArray(dbProfile.favorites) && dbProfile.favorites.length > 0) {
        favorites = dbProfile.favorites
        localStorage.setItem('echo-favorites', JSON.stringify(favorites))
      } else if (Array.isArray(favorites) && favorites.length > 0) {
        syncProgressToSupabase()
      }
      
      console.log('ECHO: профиль синхронизирован с Supabase')
    }

    console.log('ECHO: профиль загружен')

  } catch (error) {
    console.error('ECHO авторизация:', error)
  }

  render()
}

initializeApp()

setInterval(() => {
  if (activePage === 'home' && !drawerOpen) {
    activeSlide = (activeSlide + 1) % slides.length
    const banner = document.querySelector('.hero-banner')
    if (!banner) return

    banner.className = `hero-banner slide-${activeSlide}`

    const hero = document.querySelector('.hero-content')
    if (hero) {
      hero.innerHTML = `
        <span class="eyebrow">${slides[activeSlide].label}</span>
        <h2>${t()[slides[activeSlide].title]}</h2>
        <p>${t()[slides[activeSlide].subtitle]}</p>
        <button class="outline-btn" data-page="content">
          ${t().discover} <span>→</span>
        </button>
      `
      hero.querySelector('[data-page]')?.addEventListener('click', () => {
        activePage = 'content'
        render()
      })
    }

    document.querySelectorAll('.slide-dot').forEach((dot, i) => {
      dot.classList.toggle('selected', i === activeSlide)
    })
  }
}, 6000)