const projects = [
  {
    id: 2,
    title: {
      fa: 'ALPR Studio — تشخیص هوشمند پلاک',
      en: 'ALPR Studio — Smart License Plate Recognition',
    },
    description: {
      fa: 'سامانه ۱۰۰٪ تحت مرورگر برای تشخیص منطقه پلاک (ایران، آمریکا، اروپا) و استخراج کاراکترهای پلاک ایرانی با بازسازی گرافیکی، دوربین زنده و خروجی اکسل.',
      en: 'A 100% browser-based system for detecting license plate regions (Iran, US, Europe) and extracting Iranian plate characters with graphic reconstruction, live camera, and Excel export.',
    },
    tech: ['YOLOv8 (ONNX)', 'TensorFlow.js', 'Tesseract.js', 'JavaScript'],
    liveUrl: 'https://mmdo0.github.io/alpr-studio/',
    isGame: false,
  },
  {
    id: 3,
    title: {
      fa: 'Bone Fracture AI — تشخیص شکستگی استخوان',
      en: 'Bone Fracture AI — X-Ray Fracture Detection',
    },
    description: {
      fa: 'پلتفرم هوشمند تحلیل تصاویر رادیولوژی (X-Ray) دست و مچ برای تشخیص خودکار شکستگی استخوان با شبکه عصبی کانولوشنی (CNN) مستقیماً در مرورگر.',
      en: 'An intelligent platform analyzing hand and wrist X-ray images to automatically detect bone fractures using a Convolutional Neural Network (CNN) directly in the browser.',
    },
    tech: ['TensorFlow.js', 'CNN', 'JavaScript', 'HTML/CSS'],
    liveUrl: 'https://mmdo0.github.io/medical-ai-diagnostics/',
    isGame: false,
  },
  {
    id: 1,
    title: {
      fa: 'Monopoly Game',
      en: 'Monopoly Game',
    },
    description: {
      fa: 'بازی مونوپولی کامل با طراحی اختصاصی و منطق بازی.',
      en: 'A complete Monopoly game featuring custom UI design and full game logic.',
    },
    tech: ['React', 'Tailwind CSS', 'JavaScript'],
    liveUrl: '#',
    isGame: true,
  },
]

export default projects