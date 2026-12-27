export const VIDEO_CATEGORIES = [
  'all',
  'motion-ads',
  'instagram',
  'youtube',
  'blender',
]

const VIDEO_BASE = 'https://mmdo-media.s3.ir-central1.arvanstorage.ir/web_ready/videos'
const THUMB_BASE = `${import.meta.env.BASE_URL}thumbnails`

const videos = [
  {
    id: 1,
    title: {
      fa: 'تیزر تبلیغاتی صرافی LBank',
      en: 'LBank Exchange Promo Teaser',
    },
    thumbnail: `${THUMB_BASE}/fixed.jpg`,
    videoUrl: `${VIDEO_BASE}/Fixed_Everything.mp4`,
    description: {
      fa: 'یک تیزر کوتاه با موشن‌گرافیک و افکت‌های نرم.',
      en: 'A short promotional teaser with motion graphics and smooth visual effects.',
    },
    category: 'motion-ads',
  },
  {
    id: 2,
    title: {
      fa: 'موشن گرافی مسابقات بازی Pes',
      en: 'PES Tournament Motion Graphics',
    },
    thumbnail: `${THUMB_BASE}/football.jpg`,
    videoUrl: `${VIDEO_BASE}/Zarbdar_Tournament_FC25.mp4`,
    description: {
      fa: 'مسابقات گیم نت ضربدر همدان',
      en: 'Zarbdaar Gaming Lounge Tournament — Hamedan',
    },
    category: 'motion-ads',
  },
  {
    id: 3,
    title: {
      fa: 'ارز همستر',
      en: 'Hamster Coin',
    },
    thumbnail: `${THUMB_BASE}/HM.jpg`,
    videoUrl: `${VIDEO_BASE}/HM.mp4`,
    description: {
      fa: 'همستر پول میده؟',
      en: 'Does Hamster Coin actually pay?',
    },
    category: 'instagram',
  },
  {
    id: 4,
    title: {
      fa: 'تاثیر اخبار در ترید',
      en: 'Impact of News on Trading',
    },
    thumbnail: `${THUMB_BASE}/Hm2.jpg`,
    videoUrl: `${VIDEO_BASE}/News_Exp.mp4`,
    description: {
      fa: '',
      en: '',
    },
    category: 'instagram',
  },
  {
    id: 5,
    title: {
      fa: 'نمونه ویدیو یوتیوب + (همکاری با آقای قاضی)',
      en: 'YouTube Video Sample (Collaboration with Mr. Ghazi)',
    },
    thumbnail: `${THUMB_BASE}/yt1.jpg`,
    videoUrl: `${VIDEO_BASE}/yt1.mp4`,
    description: {
      fa: 'هتل ریونیونگ کره شمالی',
      en: 'Ryugyong Hotel, North Korea',
    },
    category: 'youtube',
  },
  {
    id: 6,
    title: {
      fa: 'نمونه ویدیو یوتیوب دوم + (همکاری با آقای قاضی)',
      en: 'YouTube Video Sample #2 (Collaboration with Mr. Ghazi)',
    },
    thumbnail: `${THUMB_BASE}/yt2.jpg`,
    videoUrl: `${VIDEO_BASE}/yt2.mp4`,
    description: {
      fa: 'قطار نازی ها',
      en: 'The Nazi Gold Train',
    },
    category: 'youtube',
  },
  {
    id: 7,
    title: {
      fa: 'انیمیشن سه‌بعدی',
      en: '3D Car Animation',
    },
    thumbnail: `${THUMB_BASE}/car.jpg`,
    videoUrl: `${VIDEO_BASE}/Car_side_animation.mp4`,
    description: {
      fa: 'یک انیمیشن کوتاه ساخته‌شده در بلندر.',
      en: 'A short 3D animation created in Blender.',
    },
    category: 'blender',
  },
  {
    id: 8,
    title: {
      fa: 'موشن گرافی هنرستان بور بور',
      en: 'Boorboor Technical School Motion Graphics',
    },
    thumbnail: `${THUMB_BASE}/boor.jpg`,
    videoUrl: `${VIDEO_BASE}/BoorBoor_MotionGraphic~1.mp4`,
    description: {
      fa: '',
      en: '',
    },
    category: 'motion-ads',
  },
]

export default videos