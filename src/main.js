import './style.css'

import { supabase } from './lib/supabaseClient.js'

const content = [
  { name: 'RUN BTS', type: 'Episodes', category: 'shows', color: 'run', image: '/bts-content/run-bts.jpeg' },
  { name: 'BON VOYAGE', type: '4 seasons', category: 'tours', color: 'voyage', image: '/bts-content/bon-voyage.jpeg' },
  { name: 'IN THE SOOP', type: '2 seasons', category: 'shows', color: 'soop', image: '/bts-content/in-the-soop.jpeg' },
  { name: 'ARE YOU SURE?!', type: '2 seasons', category: 'tours', color: 'sure', image: '/bts-content/are-you-sure.jpeg' },
  { name: 'SUCHWITA', type: 'Episodes', category: 'shows', color: 'suchwita', image: '/bts-content/suchwita.jpeg' },
  { name: 'G.C.F', type: '8 films', category: 'vlogs', color: 'gcf', image: '/bts-content/gcf.jpeg' },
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

const BV_LINKS = {
  // 1 сезон
  'bv-1-1': { sub: 'https://t.me/mzcshp/219', dub: 'https://t.me/mzcshp/211' },
  'bv-1-2': { sub: 'https://t.me/mzcshp/221', dub: 'https://t.me/mzcshp/212' },
  'bv-1-3': { sub: 'https://t.me/mzcshp/223', dub: 'https://t.me/mzcshp/213' },
  'bv-1-4': { sub: 'https://t.me/mzcshp/225', dub: 'https://t.me/mzcshp/214' },
  'bv-1-5': { sub: 'https://t.me/mzcshp/227', dub: 'https://t.me/mzcshp/215' },
  'bv-1-6': { sub: 'https://t.me/mzcshp/229', dub: 'https://t.me/mzcshp/216' },
  'bv-1-7': { sub: 'https://t.me/mzcshp/231', dub: 'https://t.me/mzcshp/217' },
  'bv-1-8': { sub: 'https://t.me/mzcshp/233', dub: 'https://t.me/mzcshp/218' },

  // 2 сезон
  'bv-2-1': { sub: 'https://t.me/mzcshp/235', dub: 'https://t.me/mzcshp/251' },
  'bv-2-2': { sub: 'https://t.me/mzcshp/236', dub: 'https://t.me/mzcshp/252' },
  'bv-2-3': { sub: 'https://t.me/mzcshp/237', dub: 'https://t.me/mzcshp/253' },
  'bv-2-4': { sub: 'https://t.me/mzcshp/238', dub: 'https://t.me/mzcshp/254' },
  'bv-2-5': { sub: 'https://t.me/mzcshp/239', dub: 'https://t.me/mzcshp/255' },
  'bv-2-6': { sub: 'https://t.me/mzcshp/240', dub: 'https://t.me/mzcshp/256' },
  'bv-2-7': { sub: 'https://t.me/mzcshp/241', dub: 'https://t.me/mzcshp/257' },
  'bv-2-8': { sub: 'https://t.me/mzcshp/242', dub: 'https://t.me/mzcshp/258' },

  // 3 сезон
  'bv-3-1': { sub: 'https://t.me/mzcshp/267', dub: 'https://t.me/mzcshp/259' },
  'bv-3-2': { sub: 'https://t.me/mzcshp/268', dub: 'https://t.me/mzcshp/260' },
  'bv-3-3': { sub: 'https://t.me/mzcshp/269', dub: 'https://t.me/mzcshp/261' },
  'bv-3-4': { sub: 'https://t.me/mzcshp/270', dub: 'https://t.me/mzcshp/262' },
  'bv-3-5': { sub: 'https://t.me/mzcshp/271', dub: 'https://t.me/mzcshp/263' },
  'bv-3-6': { sub: 'https://t.me/mzcshp/272', dub: 'https://t.me/mzcshp/264' },
  'bv-3-7': { sub: 'https://t.me/mzcshp/273', dub: 'https://t.me/mzcshp/265' },
  'bv-3-8': { sub: 'https://t.me/mzcshp/274', dub: 'https://t.me/mzcshp/266' },

  // 4 сезон
  'bv-4-1': { sub: 'https://t.me/mzcshp/308', dub: 'https://t.me/mzcshp/283' },
  'bv-4-2': { sub: 'https://t.me/mzcshp/309', dub: 'https://t.me/mzcshp/285' },
  'bv-4-3': { sub: 'https://t.me/mzcshp/310', dub: 'https://t.me/mzcshp/287' },
  'bv-4-4': { sub: 'https://t.me/mzcshp/311', dub: 'https://t.me/mzcshp/289' },
  'bv-4-5': { sub: 'https://t.me/mzcshp/312', dub: 'https://t.me/mzcshp/291' },
  'bv-4-6': { sub: 'https://t.me/mzcshp/313', dub: 'https://t.me/mzcshp/293' },
  'bv-4-7': { sub: 'https://t.me/mzcshp/314', dub: 'https://t.me/mzcshp/295' },
  'bv-4-8': { sub: 'https://t.me/mzcshp/315', dub: 'https://t.me/mzcshp/297' },
}

const SOOP_LINKS = {
  'soop-1-1': { sub: 'https://t.me/mzcshp/334', dub: 'https://t.me/mzcshp/317' },
  'soop-1-2': { sub: 'https://t.me/mzcshp/336', dub: 'https://t.me/mzcshp/319' },
  'soop-1-3': { sub: 'https://t.me/mzcshp/338', dub: 'https://t.me/mzcshp/321' },
  'soop-1-4': { sub: 'https://t.me/mzcshp/340', dub: 'https://t.me/mzcshp/323' },
  'soop-1-5': { sub: 'https://t.me/mzcshp/342', dub: 'https://t.me/mzcshp/325' },
  'soop-1-6': { sub: 'https://t.me/mzcshp/344', dub: 'https://t.me/mzcshp/327' },
  'soop-1-7': { sub: 'https://t.me/mzcshp/346', dub: 'https://t.me/mzcshp/329' },
  'soop-1-8': { sub: 'https://t.me/mzcshp/348', dub: 'https://t.me/mzcshp/331' },
  'soop-2-1': { sub: 'https://t.me/mzcshp/350', dub: 'https://t.me/mzcshp/359' },
  'soop-2-2': { sub: 'https://t.me/mzcshp/351', dub: 'https://t.me/mzcshp/361' },
  'soop-2-3': { sub: 'https://t.me/mzcshp/352', dub: 'https://t.me/mzcshp/363' },
  'soop-2-4': { sub: 'https://t.me/mzcshp/353', dub: 'https://t.me/mzcshp/367' },
  'soop-2-5': { sub: 'https://t.me/mzcshp/354', dub: 'https://t.me/mzcshp/368' },
}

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
    navigation: 'НАВИГАЦИЯ',
    home: 'Главная',
    profile: 'Профиль',
    favorites: 'Избранное',
    friends: 'Друзья',
    friendsUi: {
      eyebrow: 'ECHO COMMUNITY',
      title: 'ДРУЗЬЯ',
      searchPlaceholder: 'Поиск по ARMY ID (например: ARMY-123456)',
      searchBtn: 'Найти',
      searching: 'Поиск...',
      searchEmpty: 'Введите ARMY ID.',
      searchNotFound: 'Пользователь с таким ARMY ID не найден.',
      searchError: 'Ошибка при поиске.',
      tabFriends: 'Друзья',
      tabIncoming: 'Входящие',
      tabOutgoing: 'Отправленные',
      addFriend: 'Добавить в друзья',
      accept: 'Принять',
      decline: 'Отклонить',
      you: 'Это вы',
      friend: 'Друг',
      sentBadge: 'Отправлено',
      sentRequest: 'Заявка отправлена',
      incomingBadge: 'Входящая заявка',
      loading: 'Загрузка...',
      empty: 'Здесь пока пусто.',
      noClient: 'Клиент Supabase не найден.',
      needAuth: 'Для работы раздела друзей войдите через Telegram.',
      loadError: 'Ошибка при загрузке списка друзей.',
      addError: 'Не удалось отправить заявку (возможно, она уже отправлена).',
      sentNotice: 'Заявка в друзья отправлена.',
      acceptedNotice: 'Заявка принята.',
      declinedNotice: 'Заявка отклонена.',
      myId: 'Мой ID',
      copy: 'Копировать',
      copied: 'Скопировано',
    },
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
    promoPlaceholder: 'Введите промокод',
    promoBtn: 'Активировать',
    promoEmpty: 'Введите код.',
    promoNeedAuth: 'Сначала войдите.',
    promoAlreadyUsed: 'Этот код уже использован.',
    promoNotFound: 'Код не найден.',
    promoExpired: 'Срок действия истёк.',
    promoLimitReached: 'Лимит использований исчерпан.',
    promoError: 'Ошибка активации.',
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
    navigation: 'NAVIGATION',
    home: 'Home',
    profile: 'Profile',
    favorites: 'Favorites',
    friends: 'Friends',
    friendsUi: {
      eyebrow: 'ECHO COMMUNITY',
      title: 'FRIENDS',
      searchPlaceholder: 'Search by ARMY ID (e.g. ARMY-123456)',
      myId: 'My ID',
      copy: 'Copy',
      copied: 'Copied',
      searchBtn: 'Search',
      searching: 'Searching...',
      searchEmpty: 'Enter an ARMY ID.',
      searchNotFound: 'No user found with this ARMY ID.',
      searchError: 'Search error.',
      tabFriends: 'Friends',
      tabIncoming: 'Incoming',
      tabOutgoing: 'Sent',
      addFriend: 'Add friend',
      accept: 'Accept',
      decline: 'Decline',
      you: 'You',
      friend: 'Friend',
      sentBadge: 'Sent',
      sentRequest: 'Request sent',
      incomingBadge: 'Incoming request',
      loading: 'Loading...',
      empty: 'Nothing here yet.',
      noClient: 'Supabase client not found.',
      needAuth: 'Sign in via Telegram to use Friends.',
      loadError: 'Failed to load friends list.',
      addError: 'Could not send request (maybe it was already sent).',
      sentNotice: 'Friend request sent.',
      acceptedNotice: 'Request accepted.',
      declinedNotice: 'Request declined.',
      myId: 'My ID',
      copy: 'Copy',
      copied: 'Copied',
    },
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
    promoPlaceholder: 'Enter promo code',
    promoBtn: 'Redeem',
    promoEmpty: 'Enter a code.',
    promoNeedAuth: 'Sign in first.',
    promoAlreadyUsed: 'Code already used.',
    promoNotFound: 'Code not found.',
    promoExpired: 'Code expired.',
    promoLimitReached: 'Usage limit reached.',
    promoError: 'Redeem error.',
  }
}

const slides = [
  {
    label: { ru: 'ECHO', en: 'ECHO' },
    title: { ru: 'Моменты, которые мы храним', en: 'Moments we keep' },
    subtitle: { ru: 'Наши воспоминания', en: 'Our memories' },
    image: '/hero/slide-1.jpg'
  },
  {
    label: { ru: 'ARCHIVE', en: 'ARCHIVE' },
    title: { ru: 'Каждый релиз — своя глава', en: 'Every release is a chapter' },
    subtitle: { ru: 'Отмечай просмотренное и копи прогресс', en: 'Track watched episodes and build progress' },
    image: '/hero/slide-2.jpg'
  },
  {
    label: { ru: 'COMMUNITY', en: 'COMMUNITY' },
    title: { ru: 'Друзья рядом в одном архиве', en: 'Friends together in one archive' },
    subtitle: { ru: 'Делись прогрессом по ARMY ID', en: 'Share progress by ARMY ID' },
    image: '/hero/slide-3.jpg'
  },
  {
    label: { ru: 'SYNC', en: 'SYNC' },
    title: { ru: 'Один аккаунт — все устройства', en: 'One account, all devices' },
    subtitle: { ru: 'Синхронизация в Telegram Mini App', en: 'Synced in Telegram Mini App' },
    image: '/hero/slide-4.jpg'
  }
]

const getSlideText = (val) => (typeof val === 'object' ? (val[lang] || val.ru) : val)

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

const ERAS = [
  { id: 'era-1', minPoints: 0, ru: 'Era I · Debut', en: 'Era I · Debut' },
  { id: 'era-2', minPoints: 150, ru: 'Era II · Growth', en: 'Era II · Growth' },
  { id: 'era-3', minPoints: 400, ru: 'Era III · Peak', en: 'Era III · Peak' },
  { id: 'era-4', minPoints: 800, ru: 'Era IV · Encore', en: 'Era IV · Encore' }
]

const ACHIEVEMENTS = [
  { key: 'first_watch', ru: 'Первый кадр', en: 'First watch', check: () => watched.length >= 1 },
  { key: 'collector_10', ru: '10 эпизодов', en: '10 episodes', check: () => watched.length >= 10 },
  { key: 'fav_5', ru: 'Избранное (5)', en: 'Favorites (5)', check: () => favorites.length >= 5 },
  { key: 'first_code', ru: 'Секретный код', en: 'Secret code', check: () => unlockedAchievements.includes('first_code') }
]

let promoPoints = Number(localStorage.getItem('echo-promo-points') || 0)
let promoStatus = ''
let unlockedAchievements = JSON.parse(localStorage.getItem('echo-achievements') || '[]')

function getTotalPoints() {
  const watchedCount = watched.filter(id => allEpisodes.some(ep => ep.id === id)).length
  return watchedCount * 10 + promoPoints
}

function getCurrentEra(points = getTotalPoints()) {
  let current = ERAS[0]
  let next = null
  for (let i = 0; i < ERAS.length; i++) {
    if (points >= ERAS[i].minPoints) {
      current = ERAS[i]
      next = ERAS[i + 1] || null
    }
  }
  const progress = next
    ? Math.min(100, Math.max(0, Math.round(((points - current.minPoints) / (next.minPoints - current.minPoints)) * 100)))
    : 100
  return { current, next, progress }
}

function syncAchievementsLocal() {
  const nextSet = new Set(unlockedAchievements)
  for (const a of ACHIEVEMENTS) {
    if (a.check()) nextSet.add(a.key)
  }
  unlockedAchievements = [...nextSet]
  localStorage.setItem('echo-achievements', JSON.stringify(unlockedAchievements))
}

async function redeemPromoCode(rawCode) {
  const code = (rawCode || '').trim()
  if (!code) {
    promoStatus = t().promoEmpty
    render()
    return
  }

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    promoStatus = t().promoNeedAuth
    render()
    return
  }

  const { data, error } = await supabase.rpc('redeem_promo_code', { p_code: code })
  if (error || !data?.ok) {
    const reason = data?.reason || 'error'
    const map = {
      already_used: t().promoAlreadyUsed,
      not_found: t().promoNotFound,
      expired: t().promoExpired,
      limit_reached: t().promoLimitReached,
      error: t().promoError
    }
    promoStatus = map[reason] || map.error
    render()
    return
  }

  if (typeof data.points === 'number') {
    const watchedCount = watched.filter(id => allEpisodes.some(ep => ep.id === id)).length
    promoPoints = Math.max(0, data.points - watchedCount * 10)
  } else {
    promoPoints += Number(data.added_points || 0)
  }

  localStorage.setItem('echo-promo-points', String(promoPoints))
  syncAchievementsLocal()
  promoStatus = `+${data.added_points} pts`
  render()
}

const app = document.querySelector('#app')
const t = () => translations[lang]

function contentType(item) {
  const labels = {
    ru: {
      'RUN BTS': 'Выпуски',
      'BON VOYAGE': '4 сезона',
      'IN THE SOOP': '2 сезона',
      'ARE YOU SURE?!': '2 сезона',
      'SUCHWITA': 'Выпуски',
      'G.C.F': '8 фильмов'
    },
    en: {
      'RUN BTS': 'Episodes',
      'BON VOYAGE': '4 seasons',
      'IN THE SOOP': '2 seasons',
      'ARE YOU SURE?!': '2 seasons',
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

    const points = getTotalPoints()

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

  const linksHtml = lang === 'en'
      ? ''
      : showType === 'gcf'
        ? `
          <div class="episode-links">
            <button class="video-link" data-video="watch" data-id="${ep.id}">
              <span>${t().watch}</span> <b>→</b>
            </button>
          </div>
        `
        : `
          <div class="episode-links">
            <button class="video-link" data-video="sub" data-id="${ep.id}">
              <span>SUB</span>${t().sub} <b>→</b>
            </button>
            <button class="video-link" data-video="dub" data-id="${ep.id}">
              <span>DUB</span>${t().dub} <b>→</b>
            </button>
          </div>
        `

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

      ${linksHtml}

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
          : activePage === 'reviews' ? reviewsPage()
          : placeholderPage(activePage)}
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
      <div class="hero-banner slide-${activeSlide}" style="background-image: url('${slides[activeSlide].image}')">
        <div class="hero-content">
          <span class="eyebrow">${getSlideText(slides[activeSlide].label)}</span>
          <h2>${getSlideText(slides[activeSlide].title)}</h2>
          <p>${getSlideText(slides[activeSlide].subtitle)}</p>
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
            <div class="poster ${item.color}" style="background-image: url('${item.image}'); background-size: cover; background-position: center;">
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
        <div class="poster ${item.color}" style="background-image: url('${item.image}'); background-size: cover; background-position: center;">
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
            <strong>${getTotalPoints()}</strong>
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

// ECHO Friends System (тексты на русском, старый код не ломает)
const friendsState = {
  tab: 'friends', // 'friends' | 'incoming' | 'outgoing'
  searchQuery: '',
  searchResult: null,
  searchError: '',
  searching: false,
  friends: [],
  incoming: [],
  outgoing: [],
  loading: false,
  notice: '',
  loadedForUser: null
}

function normalizeArmyId(value) {
  return String(value || '').trim().toUpperCase()
}

function getFriendsClient() {
  if (typeof supabase !== 'undefined' && supabase) return supabase
  if (window.supabaseClient) return window.supabaseClient
  return null
}

async function getCurrentProfileId() {
  const client = getFriendsClient()
  if (!client?.auth) return null
  const { data } = await client.auth.getUser()
  return data?.user?.id || null
}

async function attachLiveProfiles(client, items, getOtherId) {
  const ids = [...new Set((items || []).map(getOtherId).filter(Boolean))]
  if (!ids.length) return items || []

  const { data, error } = await client
    .from('profiles')
    .select('id, nickname, army_id, photo_url')
    .in('id', ids)

  if (error || !Array.isArray(data)) return items || []
  const map = new Map(data.map((p) => [p.id, p]))

  return (items || []).map((item) => {
    const otherId = getOtherId(item)
    const p = map.get(otherId) || {}
    return {
      ...item,
      profile: {
        id: otherId,
        nickname: p.nickname || item.profile?.nickname || 'ARMY',
        army_id: p.army_id || item.profile?.army_id || '',
        photo_url: p.photo_url || item.profile?.photo_url || ''
      }
    }
  })
}

async function loadFriendsData(force = false) {
  const client = getFriendsClient()
  if (!client) {
    friendsState.notice = 'Клиент Supabase не найден.'
    return
  }

  const myId = await getCurrentProfileId()
  if (!myId) {
    friendsState.notice = 'Для работы раздела друзей войдите через Telegram.'
    return
  }

  if (friendsState.loading && !force) return
  friendsState.loading = true
  friendsState.notice = ''

  try {
    const { data: rows, error } = await client
      .from('friend_requests')
      .select('id, requester_id, addressee_id, status, created_at')
      .or(`requester_id.eq.${myId},addressee_id.eq.${myId}`)
      .order('created_at', { ascending: false })

    if (error) throw error

    const list = Array.isArray(rows) ? rows : []
    const otherIds = [...new Set(list.map(r => r.requester_id === myId ? r.addressee_id : r.requester_id))]

    let profilesMap = new Map()
    if (otherIds.length > 0) {
      const { data: profs } = await client
        .from('profiles')
        .select('id, army_id, nickname, photo_url')
        .in('id', otherIds)

      if (Array.isArray(profs)) {
        profilesMap = new Map(profs.map(p => [p.id, p]))
      }
    }

    friendsState.friends = []
    friendsState.incoming = []
    friendsState.outgoing = []

    for (const r of list) {
      const isRequester = r.requester_id === myId
      const otherId = isRequester ? r.addressee_id : r.requester_id
      const other = profilesMap.get(otherId) || { id: otherId, army_id: 'ARMY-000000', nickname: 'ARMY', photo_url: '' }

      if (r.status === 'accepted') {
        friendsState.friends.push({ requestId: r.id, profile: other })
      } else if (r.status === 'pending' && !isRequester) {
        friendsState.incoming.push({ requestId: r.id, profile: other })
      } else if (r.status === 'pending' && isRequester) {
        friendsState.outgoing.push({ requestId: r.id, profile: other })
      }
    }
    friendsState.friends = await attachLiveProfiles(client, friendsState.friends, (x) => x.profile?.id)
    friendsState.incoming = await attachLiveProfiles(client, friendsState.incoming, (x) => x.profile?.id)
    friendsState.outgoing = await attachLiveProfiles(client, friendsState.outgoing, (x) => x.profile?.id)

    friendsState.loadedForUser = myId
  } catch (err) {
    console.error('ECHO friends load error:', err)
    friendsState.notice = 'Ошибка при загрузке списка друзей.'
  } finally {
    friendsState.loading = false
  }
}

function getRelationWithUser(targetId) {
  const myId = friendsState.loadedForUser
  if (!myId) return 'none'
  if (myId === targetId) return 'self'
  if (friendsState.friends.some(x => x.profile.id === targetId)) return 'friend'
  if (friendsState.outgoing.some(x => x.profile.id === targetId)) return 'outgoing'
  if (friendsState.incoming.some(x => x.profile.id === targetId)) return 'incoming'
  return 'none'
}

function getFriendsUi() {
  const dict = typeof t === 'function' ? t() : {}
  return dict.friendsUi || {
    eyebrow: 'ECHO COMMUNITY',
    title: 'ДРУЗЬЯ',
    searchPlaceholder: 'Поиск по ARMY ID (например: ARMY-123456)',
    searchBtn: 'Найти',
    searching: 'Поиск...',
    searchEmpty: 'Введите ARMY ID.',
    searchNotFound: 'Пользователь с таким ARMY ID не найден.',
    searchError: 'Ошибка при поиске.',
    tabFriends: 'Друзья',
    tabIncoming: 'Входящие',
    tabOutgoing: 'Отправленные',
    addFriend: 'Добавить в друзья',
    accept: 'Принять',
    decline: 'Отклонить',
    you: 'Это вы',
    friend: 'Друг',
    sentBadge: 'Отправлено',
    sentRequest: 'Заявка отправлена',
    incomingBadge: 'Входящая заявка',
    loading: 'Загрузка...',
    empty: 'Здесь пока пусто.',
    noClient: 'Клиент Supabase не найден.',
    needAuth: 'Для работы раздела друзей войдите через Telegram.',
    loadError: 'Ошибка при загрузке списка друзей.',
    addError: 'Не удалось отправить заявку (возможно, она уже отправлена).',
    sentNotice: 'Заявка в друзья отправлена.',
    acceptedNotice: 'Заявка принята.',
    declinedNotice: 'Заявка отклонена.',
    myId: 'Мой ID',
    copy: 'Копировать',
    copied: 'Скопировано',
  }
}

function friendsPage() {
  const tr = getFriendsUi()
  const client = getFriendsClient()
  const myId = friendsState.loadedForUser
  const currentArmyId =
    friendsState.currentUserArmyId ||
    profile?.armyId ||
    myId ||
    ''
  if (client && !friendsState.loading && myId === null) {
    loadFriendsData().then(() => {
      if (typeof render === 'function' && activePage === 'friends') render()
    })
  }

  const activeList =
    friendsState.tab === 'friends'
      ? friendsState.friends
      : friendsState.tab === 'incoming'
        ? friendsState.incoming
        : friendsState.outgoing

  const searchCardHtml = (() => {
    if (friendsState.searching) {
      return `<div class="echo-friend-card"><p class="echo-friend-sub">${tr.searching}</p></div>`
    }
    if (friendsState.searchError) {
      return `<div class="echo-friend-card"><p class="echo-friend-sub">${friendsState.searchError}</p></div>`
    }
    if (!friendsState.searchResult) return ''

    const u = friendsState.searchResult
    const rel = getRelationWithUser(u.id)
    let actionBtn = `<button type="button" class="echo-btn-primary" data-friend-add="${u.id}">${tr.addFriend}</button>`

    if (rel === 'self') actionBtn = `<span class="echo-badge">${tr.you}</span>`
    if (rel === 'friend') actionBtn = `<span class="echo-badge echo-badge-ok">${tr.friend}</span>`
    if (rel === 'outgoing') actionBtn = `<span class="echo-badge">${tr.sentRequest}</span>`
    if (rel === 'incoming') {
      const req = friendsState.incoming.find(x => x.profile.id === u.id)
      actionBtn = req
        ? `<button type="button" class="echo-btn-primary" data-friend-accept="${req.requestId}">${tr.accept}</button>`
        : `<span class="echo-badge">${tr.incomingBadge}</span>`
    }

    const avatar = u.photo_url
      ? `<img src="${u.photo_url}" alt="" class="echo-friend-avatar">`
      : `<div class="echo-friend-avatar-fallback">${(u.nickname || 'A')[0].toUpperCase()}</div>`
    return `
      <div class="echo-friend-card">
        <div class="echo-friend-left">
          ${avatar}
          <div>
            <div class="echo-friend-name">${u.nickname || 'ARMY'}</div>
            <div class="echo-friend-sub">${u.army_id || ''}</div>
          </div>
        </div>
        <div>${actionBtn}</div>
      </div>
    `
  })()

  const listHtml = friendsState.loading
    ? `<div class="echo-friend-card"><p class="echo-friend-sub">${tr.loading}</p></div>`
    : activeList.length === 0
      ? `<div class="echo-friend-card"><p class="echo-friend-sub">${tr.empty}</p></div>`
      : activeList.map(item => {
          const u = item.profile
          const avatar = u.photo_url
            ? `<img src="${u.photo_url}" alt="" class="echo-friend-avatar">`
            : `<div class="echo-friend-avatar-fallback">${(u.nickname || 'A')[0].toUpperCase()}</div>`

         const removeText = (typeof lang !== 'undefined' && lang === 'en') ? 'Remove' : 'Удалить'
         let rightHtml = `<span class="echo-badge echo-badge-ok">${tr.friend}</span> <button type="button" class="echo-btn-ghost" data-friend-remove="${item.requestId}">${tr.remove || removeText}</button>`
         if (friendsState.tab === 'incoming') {
           rightHtml = `
             <div class="echo-friend-actions">
               <button type="button" class="echo-btn-primary" data-friend-accept="${item.requestId}">${tr.accept}</button>
               <button type="button" class="echo-btn-ghost" data-friend-decline="${item.requestId}">${tr.decline}</button>
             </div>
           `
         } else if (friendsState.tab === 'outgoing') {
           rightHtml = `<span class="echo-badge">${tr.sentBadge}</span>`
         }

          return `
            <div class="echo-friend-card">
              <div class="echo-friend-left">
                ${avatar}
                <div>
                  <div class="echo-friend-name">${u.nickname || 'ARMY'}</div>
                  <div class="echo-friend-sub">${u.army_id || ''}</div>
                </div>
              </div>
              <div>${rightHtml}</div>
            </div>
          `
        }).join('')

  return `
    <section class="profile-page echo-friends-wrap">
      <style>
        .echo-friends-wrap {
          max-width: 680px;
          margin: 0 auto;
          color: var(--text, #141417);
        }
        .echo-friends-wrap h1,
        .echo-friends-title {
          color: var(--text, #141417) !important;
          opacity: 1 !important;
        }
        .echo-friends-panel { background: #141417; border: 1px solid rgba(255,255,255,.1); border-radius: 18px; padding: 18px; margin-top: 12px; }
        .echo-friends-search-row { display: flex; gap: 8px; margin-bottom: 14px; }
        .echo-friends-input { flex: 1; background: #0d0d10; color: #fff; border: 1px solid rgba(255,255,255,.16); border-radius: 12px; padding: 11px 14px; font-size: 14px; }
        .echo-friends-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-bottom: 14px; }
        .echo-friends-tab { background: #1b1b20; color: #d4d4d8; border: 1px solid rgba(255,255,255,.1); border-radius: 12px; padding: 10px; font-size: 13px; cursor: pointer; }
        .echo-friends-tab.active { background: #fff; color: #111; font-weight: 600; }
        .echo-friend-card { display: flex; align-items: center; justify-content: space-between; gap: 12px; background: #19191e; border: 1px solid rgba(255,255,255,.08); border-radius: 14px; padding: 12px 14px; margin-bottom: 10px; }
        .echo-friend-left { display: flex; align-items: center; gap: 12px; }
        .echo-friend-avatar, .echo-friend-avatar-fallback { width: 42px; height: 42px; border-radius: 50%; object-fit: cover; display: flex; align-items: center; justify-content: center; background: #2a2a33; color: #fff; font-weight: 600; }
        .echo-friend-name { font-size: 15px; font-weight: 600; color: #fff; }
        .echo-friend-sub { font-size: 12px; color: #a1a1aa; }
        .echo-btn-primary { background: #fff; color: #111; border: none; border-radius: 10px; padding: 8px 12px; font-size: 13px; font-weight: 600; cursor: pointer; }
        .echo-btn-ghost { background: transparent; color: #e4e4e7; border: 1px solid rgba(255,255,255,.2); border-radius: 10px; padding: 8px 12px; font-size: 13px; cursor: pointer; }
        .echo-badge { font-size: 12px; padding: 5px 10px; border-radius: 999px; background: rgba(255,255,255,.1); color: #e4e4e7; }
        .echo-badge-ok { background: rgba(34,197,94,.18); color: #86efac; }
        .echo-friend-actions { display: flex; gap: 6px; }
      </style>

      <p class="eyebrow">${tr.eyebrow}</p>
      <h1 class="echo-friends-title">${tr.title}</h1>

      <div class="echo-friend-sub" style="display:flex;align-items:center;gap:8px;margin-top:8px;margin-bottom:6px;flex-wrap:wrap;">
        <span>${tr.myId || (document.documentElement.lang === 'en' ? 'My ID' : 'Мой ID')}: <strong style="color:var(--text,#141417);">${currentArmyId}</strong></span>
        <button type="button" class="echo-btn-ghost" data-copy-army-id="${String(currentArmyId).replace(/"/g, '&quot;')}" style="padding:5px 10px;font-size:12px;">${tr.copy || (document.documentElement.lang === 'en' ? 'Copy' : 'Копировать')}</button>
      </div>

      <div class="echo-friends-panel">
        <div class="echo-friends-search-row">
          <input
            id="echo-friend-search-input"
            class="echo-friends-input"
            type="text"
            placeholder="${tr.searchPlaceholder}"
            value="${friendsState.searchQuery.replace(/"/g, '&quot;')}"
          />
          <button type="button" class="echo-btn-primary" id="echo-friend-search-btn">${tr.searchBtn}</button>
        </div>

        ${friendsState.notice ? `<p class="echo-friend-sub" style="margin-bottom:10px;">${friendsState.notice}</p>` : ''}
        ${searchCardHtml}

        <div class="echo-friends-tabs">
          <button type="button" class="echo-friends-tab ${friendsState.tab === 'friends' ? 'active' : ''}" data-friend-tab="friends">
            ${tr.tabFriends} (${friendsState.friends.length})
          </button>
          <button type="button" class="echo-friends-tab ${friendsState.tab === 'incoming' ? 'active' : ''}" data-friend-tab="incoming">
            ${tr.tabIncoming} (${friendsState.incoming.length})
          </button>
          <button type="button" class="echo-friends-tab ${friendsState.tab === 'outgoing' ? 'active' : ''}" data-friend-tab="outgoing">
            ${tr.tabOutgoing} (${friendsState.outgoing.length})
          </button>
        </div>

        ${listHtml}
      </div>
    </section>
  `
}

// Делегированные обработчики (не трогают старый bindEvents)
if (!window.__echoFriendsBound) {
  window.__echoFriendsBound = true

  document.addEventListener('click', async (e) => {
    const tabBtn = e.target.closest('[data-friend-tab]')
    if (tabBtn) {
      friendsState.tab = tabBtn.getAttribute('data-friend-tab')
      if (typeof render === 'function') render()
      return
    }
    const removeBtn = e.target.closest('[data-friend-remove]')
    if (removeBtn) {
      const requestId = removeBtn.dataset.friendRemove
      const client = typeof getFriendsClient === 'function'
        ? getFriendsClient()
        : (typeof supabase !== 'undefined' ? supabase : null)
      if (!requestId || !client) return
      const { error } = await client
        .from('friend_requests')
        .delete()
        .eq('id', requestId)
      if (error) {
        console.error('ECHO: ошибка удаления друга:', error)
        return
      }
      if (typeof loadFriendsData === 'function') await loadFriendsData(true)
      if (typeof render === 'function') render()
      return
    }
    if (e.target.closest('#echo-friend-search-btn')) {
      const input = document.getElementById('echo-friend-search-input')
      const query = normalizeArmyId(input?.value || friendsState.searchQuery)
      friendsState.searchQuery = query
      friendsState.searchResult = null
      friendsState.searchError = ''

      if (!query) {
        friendsState.searchError = 'Введите ARMY ID.'
        if (typeof render === 'function') render()
        return
      }

      const client = getFriendsClient()
      if (!client) return

      friendsState.searching = true
      if (typeof render === 'function') render()

      try {
        const { data, error } = await client.rpc('search_profile_by_army_id', { p_army_id: query })
        if (error) throw error
        const row = Array.isArray(data) ? data[0] : data
        if (!row) {
          friendsState.searchError = 'Пользователь с таким ARMY ID не найден.'
        } else {
          friendsState.searchResult = row
        }
      } catch (err) {
        console.error('ECHO friend search error:', err)
        friendsState.searchError = 'Ошибка при поиске.'
      } finally {
        friendsState.searching = false
        if (typeof render === 'function') render()
      }
      return
    }

    const addId = e.target.closest('[data-friend-add]')?.getAttribute('data-friend-add')
    if (addId) {
      const client = getFriendsClient()
      const myId = await getCurrentProfileId()
      if (!client || !myId) return

      const { error } = await client.from('friend_requests').insert({
        requester_id: myId,
        addressee_id: addId,
        status: 'pending'
      })

      friendsState.notice = error ? 'Не удалось отправить заявку (возможно, она уже отправлена).' : 'Заявка в друзья отправлена.'
      await loadFriendsData(true)
      if (typeof render === 'function') render()
      return
    }

    const acceptId = e.target.closest('[data-friend-accept]')?.getAttribute('data-friend-accept')
    if (acceptId) {
      const client = getFriendsClient()
      if (!client) return
      await client.from('friend_requests').update({ status: 'accepted', updated_at: new Date().toISOString() }).eq('id', acceptId)
      friendsState.notice = 'Заявка принята.'
      await loadFriendsData(true)
      if (typeof render === 'function') render()
      return
    }

    const declineId = e.target.closest('[data-friend-decline]')?.getAttribute('data-friend-decline')
    if (declineId) {
      const client = getFriendsClient()
      if (!client) return
      await client.from('friend_requests').update({ status: 'declined', updated_at: new Date().toISOString() }).eq('id', declineId)
      friendsState.notice = 'Заявка отклонена.'
      await loadFriendsData(true)
      if (typeof render === 'function') render()
    }
  const copyBtn = e.target.closest('[data-copy-army-id]')
  if (copyBtn) {
    const value = (copyBtn.getAttribute('data-copy-army-id') || '').trim()
    if (value) {
      let copiedOk = false
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value)
          copiedOk = true
        }
      } catch (_) {}

      if (!copiedOk) {
        try {
          const ta = document.createElement('textarea')
          ta.value = value
          ta.setAttribute('readonly', '')
          ta.style.position = 'fixed'
          ta.style.opacity = '0'
          document.body.appendChild(ta)
          ta.select()
          copiedOk = document.execCommand('copy')
          ta.remove()
        } catch (_) {}
      }

      if (copiedOk) {
        const tr = typeof getFriendsUi === 'function' ? getFriendsUi() : {}
        const oldText = copyBtn.textContent
        copyBtn.textContent = tr.copied || 'Copied'
        setTimeout(() => {
          copyBtn.textContent = oldText
        }, 1500)
      }
    }
    return
  }
  })
}

function placeholderPage(currentPage = '') {
  if (currentPage === 'friends' && typeof friendsPage === 'function') {
    return friendsPage()
  }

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
        <div class="drawer-header drawer-header-stack">
          <div class="drawer-top-row">
            <span class="wordmark">ECHO</span>
            <button class="icon-btn" id="closeDrawer">×</button>
          </div>

          <div class="drawer-promo-compact">
            <input
              id="drawerPromoInput"
              type="text"
              placeholder="${lang === 'ru' ? 'Введите промокод' : 'Enter promo code'}"
              autocomplete="off"
              autocapitalize="off"
              spellcheck="false"
            />
            <button type="button" id="drawerPromoBtn">
              ${lang === 'ru' ? 'ОК' : 'Apply'}
            </button>
          </div>
          ${promoStatus ? `<p class="drawer-promo-status">${promoStatus}</p>` : ''}
        </div>

        <p class="eyebrow">${t().navigation}</p>
       ${links.map(([icon, page, name]) => {
         const badgeCount = page === 'friends' && typeof friendsState !== 'undefined' && Array.isArray(friendsState.incoming)
           ? friendsState.incoming.length
           : 0
         const badgeHtml = badgeCount > 0 ? `<span class="echo-nav-badge">+${badgeCount}</span>` : ''
         return `
           <button class="drawer-link" ${page === 'contact' ? 'data-drawer-action="contact"' : `data-page="${page}"`}>
             <span>${icon}</span>${name}${badgeHtml}
           </button>
         `
       }).join('')}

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

const CONTACT_DIRECT_URL = 'https://t.me/mzcshp?direct'

function openContactDirect() {
  if (window.Telegram?.WebApp?.openTelegramLink) {
    window.Telegram.WebApp.openTelegramLink(CONTACT_DIRECT_URL)
  } else {
    window.open(CONTACT_DIRECT_URL, '_blank', 'noopener,noreferrer')
  }
}

let reviewsList = []
let reviewLikeCounts = {}
let likedReviewIds = new Set()
let reviewsLoading = false
let reviewStatus = ''
let reviewSubmitting = false

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function formatReviewDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleString(lang === 'en' ? 'en-GB' : 'ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

async function getCurrentProfileForReview() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { user: null, profileRow: null }

  const { data: profileRow } = await supabase
    .from('profiles')
    .select('nickname, army_id')
    .eq('id', user.id)
    .maybeSingle()

  return { user, profileRow }
}

async function loadReviews() {
  reviewsLoading = true
  render()
  try {
    const { data: { user } } = await supabase.auth.getUser()

    const { data: reviewsData, error: revErr } = await supabase
      .from('reviews')
      .select('id, user_id, author_name, army_id, text, created_at')
      .order('created_at', { ascending: false })
      .limit(100)

    if (!revErr && Array.isArray(reviewsData)) {
      reviewsList = reviewsData
    }

    const { data: likesData, error: likeErr } = await supabase
      .from('review_likes')
      .select('review_id, user_id')

    const counts = {}
    const mine = new Set()
    if (!likeErr && Array.isArray(likesData)) {
      for (const row of likesData) {
        counts[row.review_id] = (counts[row.review_id] || 0) + 1
        if (user && row.user_id === user.id) {
          mine.add(row.review_id)
        }
      }
    }
    reviewLikeCounts = counts
    likedReviewIds = mine
  } finally {
    reviewsLoading = false
    render()
  }
}

async function submitReview(textRaw) {
  const text = (textRaw || '').trim()
  if (!text) {
    reviewStatus = lang === 'en' ? 'Please write a review.' : 'Напиши текст отзыва.'
    render()
    return
  }

  const { user, profileRow } = await getCurrentProfileForReview()
  const armyId = (profileRow?.army_id || profile?.armyId || '').trim()

  if (!user || !armyId) {
    reviewStatus = lang === 'en'
      ? 'Only users with a profile and ARMY ID can post.'
      : 'Оставлять отзывы могут только пользователи с профилем и ARMY ID.'
    render()
    return
  }

  const authorName =
    (profileRow?.nickname || profile?.nickname || '').trim() || 'ARMY'

  reviewSubmitting = true
  render()

  try {
    const { error } = await supabase.from('reviews').insert({
      user_id: user.id,
      author_name: authorName,
      army_id: armyId,
      text
    })

    if (error) {
      reviewStatus = lang === 'en' ? 'Failed to post review.' : 'Не удалось отправить отзыв.'
      render()
      return
    }

    reviewStatus = lang === 'en' ? 'Review posted!' : 'Отзыв опубликован!'
    await loadReviews()
  } finally {
    reviewSubmitting = false
    render()
  }
}

async function toggleReviewLike(reviewId) {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    reviewStatus = lang === 'en'
      ? 'Sign in to like reviews.'
      : 'Войдите, чтобы ставить лайки.'
    render()
    return
  }

  if (likedReviewIds.has(reviewId)) {
    await supabase
      .from('review_likes')
      .delete()
      .eq('review_id', reviewId)
      .eq('user_id', user.id)
  } else {
    await supabase
      .from('review_likes')
      .insert({ review_id: reviewId, user_id: user.id })
  }

  await loadReviews()
}

const ADMIN_ARMY_ID = 'ECHO-000001'

async function deleteReview(reviewId) {
  const { error } = await supabase.rpc('admin_delete_review', {
    p_review_id: reviewId
  })

  if (error) {
    reviewStatus = lang === 'en' ? 'Failed to delete review.' : 'Не удалось удалить отзыв.'
    render()
    return
  }

  reviewStatus = lang === 'en' ? 'Review deleted.' : 'Отзыв удалён.'
  await loadReviews()
}

function reviewsPage() {
  const isEn = lang === 'en'
  const hasLocalId = Boolean((profile?.armyId || '').trim())

  return `
    <section class="profile-page">
      <button class="back-btn" data-page="home">← ${t().back}</button>
      <p class="eyebrow">ECHO COMMUNITY</p>
      <h1>${t().reviews}</h1>
      <p class="progress-caption">
        ${isEn ? 'Visible to everyone · ARMY ID shown for friends' : 'Видно всем · ARMY ID отображается для добавления в друзья'}
      </p>

      ${hasLocalId ? `
        <form class="review-form" id="reviewForm">
          <textarea
            id="reviewText"
            rows="3"
            maxlength="600"
            placeholder="${isEn ? 'Write your review...' : 'Напиши свой отзыв...'}"
          ></textarea>
          <button type="submit" class="outline-btn" ${reviewSubmitting ? 'disabled' : ''}>
            ${isEn ? 'Post review' : 'Отправить отзыв'}
          </button>
          ${reviewStatus ? `<p class="progress-caption">${escapeHtml(reviewStatus)}</p>` : ''}
        </form>
      ` : `
        <p class="progress-caption">
          ${isEn
            ? 'Only users with a profile and ARMY ID can post reviews.'
            : 'Оставлять отзывы могут только пользователи с профилем и ARMY ID.'}
        </p>
      `}

      <div class="reviews-list">
        ${reviewsLoading
          ? `<p class="progress-caption">${t().friendsUi.loading}</p>`
          : reviewsList.length === 0
            ? `<p class="progress-caption">${isEn ? 'No reviews yet.' : 'Отзывов пока нет.'}</p>`
            : reviewsList.map(r => {
                const liked = likedReviewIds.has(r.id)
                const count = reviewLikeCounts[r.id] || 0
                return `
                  <article class="episode-card">
                    <div class="episode-top">
                      <div>
                        <p class="eyebrow">
                          ${escapeHtml(r.army_id)} · ${escapeHtml(formatReviewDate(r.created_at))}
                        </p>
                        <h3>${escapeHtml(r.author_name || 'ARMY')}</h3>
                      </div>
                      <button
                        type="button"
                        class="episode-heart ${liked ? 'liked' : ''}"
                        data-review-like="${escapeHtml(r.id)}"
                        aria-label="Like"
                      >
                        ${liked ? '♥' : '♡'} <span>${count}</span>
                      </button>
                      ${(profile?.armyId || '').trim().toUpperCase() === ADMIN_ARMY_ID ? `
                        <button
                          type="button"
                          class="icon-btn"
                          data-review-delete="${escapeHtml(r.id)}"
                          title="${isEn ? 'Delete' : 'Удалить'}"
                        >
                          ✕
                        </button>
                      ` : ''}
                    </div>
                    <p>${escapeHtml(r.text)}</p>
                  </article>
                `
              }).join('')}
      </div>
    </section>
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
    const isGcf = button.dataset.id.startsWith('gcf-')
    const ep = isGcf
      ? gcfFilms.find(item => item.id === button.dataset.id)
      : button.dataset.id.startsWith('suchwita-')
        ? suchwitaEpisodes.find(item => item.id === button.dataset.id)
        : getShowEpisodes().find(item => item.id === button.dataset.id)

    const epId = button.dataset.id
    const bvUrl = epId?.startsWith('bv-') ? BV_LINKS[epId]?.[button.dataset.video] : ''
    const soopUrl = epId?.startsWith('soop-') ? SOOP_LINKS[epId]?.[button.dataset.video] : ''
    const url = isGcf
      ? (ep?.url || ep?.sub || ep?.dub)
      : (bvUrl || soopUrl || ep?.[button.dataset.video])
    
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
const promoBtn = document.querySelector('#promoSubmitBtn')
  const promoInput = document.querySelector('#promoInput')

  if (promoBtn && promoInput) {
    promoBtn.addEventListener('click', () => {
      redeemPromoCode(promoInput.value)
    })

    promoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        redeemPromoCode(promoInput.value)
      }
    })
  }
  const drawerPromoBtn = document.querySelector('#drawerPromoBtn')
  const drawerPromoInput = document.querySelector('#drawerPromoInput')

  if (drawerPromoBtn && drawerPromoInput) {
    drawerPromoBtn.addEventListener('click', () => {
      redeemPromoCode(drawerPromoInput.value)
    })

    drawerPromoInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        redeemPromoCode(drawerPromoInput.value)
      }
    })
  }
  document.querySelectorAll('[data-drawer-action="contact"]').forEach(btn => {
    btn.addEventListener('click', () => {
      drawerOpen = false
      openContactDirect()
      render()
    })
  })
  document.querySelectorAll('[data-page="reviews"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      drawerOpen = false
      activePage = 'reviews'
      reviewStatus = ''
      render()
      loadReviews()
    })
  })

  const reviewForm = document.querySelector('#reviewForm')
  if (reviewForm) {
    reviewForm.addEventListener('submit', async (e) => {
      e.preventDefault()
      const textarea = document.querySelector('#reviewText')
      const text = textarea?.value || ''
      await submitReview(text)
      if (textarea && (reviewStatus.includes('!') || reviewStatus.includes('опубликован'))) {
        textarea.value = ''
      }
    })
  }

  document.querySelectorAll('[data-review-like]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.reviewLike
      if (id) await toggleReviewLike(id)
    })
  })
  document.querySelectorAll('[data-review-delete]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.reviewDelete
      if (id) await deleteReview(id)
    })
  })
  if (!document.body.dataset.drawerSwipeBound) {
    document.body.dataset.drawerSwipeBound = 'true'
    let startX = 0
    let startY = 0
    let tracking = false

    document.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
      tracking = true
    }, { passive: true })

    document.addEventListener('touchend', (e) => {
      if (!tracking || e.changedTouches.length !== 1) return
      tracking = false

      const endX = e.changedTouches[0].clientX
      const endY = e.changedTouches[0].clientY
      const dx = endX - startX
      const dy = Math.abs(endY - startY)

      if (dy > 50 || Math.abs(dx) < 55) return

      // Сол жақ шеттен оңға сырғытса -> ашу
      if (!drawerOpen && startX <= 40 && dx > 55) {
        drawerOpen = true
        render()
        return
      }

      // Меню ашық тұрғанда солға сырғытса -> жабу
      if (drawerOpen && dx < -55) {
        drawerOpen = false
        render()
      }
    }, { passive: true })
  }
}

document.addEventListener('click', (e) => {
const appShell = document.querySelector('.app-shell')
  if (appShell && !appShell.dataset.swipeBound) {
    appShell.dataset.swipeBound = 'true'
    let startX = 0
    let startY = 0
    let tracking = false

    appShell.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
      tracking = true
    }, { passive: true })

    appShell.addEventListener('touchend', (e) => {
      if (!tracking || e.changedTouches.length !== 1) return
      tracking = false

      const endX = e.changedTouches[0].clientX
      const endY = e.changedTouches[0].clientY
      const dx = endX - startX
      const dy = Math.abs(endY - startY)

      if (dy > 45 || Math.abs(dx) < 60) return

      if (!drawerOpen && startX <= 36 && dx > 60) {
        drawerOpen = true
        render()
        return
      }

      if (drawerOpen && dx < -60) {
        drawerOpen = false
        render()
      }
    }, { passive: true })
  }
})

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
      if (typeof dbProfile.points === 'number') {
        const watchedCount = watched.filter(id => allEpisodes.some(ep => ep.id === id)).length
        promoPoints = Math.max(0, dbProfile.points - watchedCount * 10)
        localStorage.setItem('echo-promo-points', String(promoPoints))
      }
      console.log('ECHO: профиль синхронизирован с Supabase')
    }

    console.log('ECHO: профиль загружен')
    if (typeof loadFriendsData === 'function') {
      await loadFriendsData()
    }
  } catch (error) {
    console.error('ECHO авторизация:', error)
  }

  slides.forEach((s) => {
    const img = new Image()
    img.src = s.image
  })

  render()
}

initializeApp()

setInterval(() => {
  if (activePage === 'home' && !drawerOpen) {
    activeSlide = (activeSlide + 1) % slides.length
    const banner = document.querySelector('.hero-banner')
    if (!banner) return

    banner.className = `hero-banner slide-${activeSlide}`
    banner.style.backgroundImage = `url('${slides[activeSlide].image}')`

    const hero = document.querySelector('.hero-content')
    if (hero) {
      hero.innerHTML = `
        <span class="eyebrow">${getSlideText(slides[activeSlide].label)}</span>
        <h2>${getSlideText(slides[activeSlide].title)}</h2>
        <p>${getSlideText(slides[activeSlide].subtitle)}</p>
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
