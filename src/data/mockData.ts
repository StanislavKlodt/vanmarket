export type Category = {
  id: string
  name: string
  subtitle: string
  description: string
  image: string
  applications: string[]
}

export type Product = {
  id: string
  categoryId: string
  name: string
  brief: string
  features: string[]
  properties: Record<string, string>
  application: string[]
  docs: Array<{ name: string; url: string }>
}

export type Region = {
  id: string
  name: string
  dealers: Array<{ name: string; address: string; phone: string }>
}

export type PartnerOffer = {
  id: string
  title: string
  description: string
}

export const categories: Category[] = [
  {
    id: 'diffusion',
    name: 'Диффузионные мембраны',
    subtitle: 'Контроль пара и влаги в кровле и стенах',
    description: 'Легкие и прочные мембраны для защиты конструкции от влаги, сохраняя диффузионное дыхание.',
    image: '/placeholder.svg',
    applications: ['Кровля', 'Стены', 'Перекрытия'],
  },
  {
    id: 'hydro-vapor',
    name: 'Гидро- и пароизоляция',
    subtitle: 'Защита от конденсата и влаги',
    description: 'Системные решения для гидроизоляции фундаментов, перекрытий и кровли.',
    image: '/placeholder.svg',
    applications: ['Фундамент', 'Кровля', 'Пола'],
  },
  {
    id: 'polyethylene',
    name: 'Полиэтиленовая плёнка',
    subtitle: 'Экономичный барьер для строительных слоев',
    description: 'Универсальная пленка для грузовой защиты, ветрозащиты и временного покрытия.',
    image: '/placeholder.svg',
    applications: ['Утепление', 'Склад', 'Сад'],
  },
  {
    id: 'geotextile',
    name: 'Геотекстиль',
    subtitle: 'Фильтрация, армирование, дренаж',
    description: 'Надежное основание для дорог, лотков и береговых защит.',
    image: '/placeholder.svg',
    applications: ['Дренаж', 'Ландшафт', 'ПУТЬ'],
  },
  {
    id: 'tapes',
    name: 'Соединительные ленты',
    subtitle: 'Уплотнение узлов и стыков',
    description: 'Устойчивые к УФ, способствуют герметизации паро- и гидроизоляции.',
    image: '/placeholder.svg',
    applications: ['Стены', 'Кровля', 'Проходки'],
  },
  {
    id: 'covering',
    name: 'Укрывные материалы',
    subtitle: 'Защита поверхностей на стройплощадке и в саду',
    description: 'Пленки и укрытия для теплиц, почвы и стройзащиты.',
    image: '/placeholder.svg',
    applications: ['Сад', 'Хозпостройки', 'Покрытие'],
  },
]

export const products: Product[] = [
  {
    id: 'memb-01',
    categoryId: 'diffusion',
    name: 'Мембрана D-3 PRO',
    brief: 'Дышащая мембрана для скатных кровель и фасадов.',
    features: ['Пропускает пар', 'Гидроизоляция до 2 кг/м²', 'Сопротивление разрыву > 400 Н/50 мм'],
    properties: {
      Толщина: '180 мкм',
      Ширина: '1,5 м',
      Длина: '50 м',
      Страна: 'Россия',
    },
    application: ['Кровля', 'Стены'],
    docs: [
      { name: 'Технический паспорт', url: '#' },
      { name: 'Сертификат', url: '#' },
    ],
  },
  {
    id: 'hydro-01',
    categoryId: 'hydro-vapor',
    name: 'Паро- и гидроизол-лента H-12',
    brief: 'Надежная пленка для защиты фундамента и пола.',
    features: ['Паробарьер', 'Толщина 120 мкм', 'Морозостойкость'],
    properties: {
      Толщина: '120 мкм',
      Ширина: '3 м',
      Длина: '50 м',
      Цвет: 'Чёрный',
    },
    application: ['Фундамент', 'Пола'],
    docs: [
      { name: 'Состав и давление', url: '#' },
      { name: 'Сертификат СПб', url: '#' },
    ],
  },
  {
    id: 'poly-01',
    categoryId: 'polyethylene',
    name: 'Плёнка R-150',
    brief: 'Универсальная защита для стройучастка и сада.',
    features: ['УФ-стабилизатор', 'стойкость к проколам', 'экономичная упаковка'],
    properties: {
      Толщина: '150 мкм',
      Ширина: '6 м',
      Длина: '100 м',
    },
    application: ['Сад', 'Утепление', 'Склад'],
    docs: [
      { name: 'Рекомендации по монтажу', url: '#' },
    ],
  },
]

export const regions: Region[] = [
  {
    id: 'moscow',
    name: 'Москва и область',
    dealers: [
      { name: 'ТехноИзол', address: 'г. Москва, ул. Производственная, 38', phone: '+7 495 123-45-67' },
      { name: 'Снабкомплект', address: 'г. Химки, ул. Складская, 11', phone: '+7 495 234-56-78' },
    ],
  },
  {
    id: 'ural',
    name: 'Урал',
    dealers: [
      { name: 'УралИзол', address: 'г. Екатеринбург, ул. Пушкина, 19', phone: '+7 343 345-76-12' },
    ],
  },
]

export const partners: PartnerOffer[] = [
  {
    id: 'terms',
    title: 'Стабильные условия',
    description: 'Индивидуальные цены и гибкие сроки для дилеров.',
  },
  {
    id: 'delivery',
    title: 'Логистика',
    description: 'Собственные склады и ремонтный автопарк по России.',
  },
  {
    id: 'support',
    title: 'Техническая поддержка',
    description: 'Сертифицированные специалисты на связи для проекта.',
  },
]

export const docs = [
  { id: 'cert', name: 'Сертификаты соответствия', url: '#' },
  { id: 'manual', name: 'Техническая документация', url: '#' },
  { id: 'faq', name: 'Частые вопросы по монтажу', url: '#' },
]

export const taskSelectors = [
  { id: 'roof', label: 'Скатная кровля', tags: ['diffusion', 'hydro-vapor'] },
  { id: 'walls', label: 'Стены', tags: ['diffusion', 'tapes'] },
  { id: 'floor', label: 'Полы и перекрытия', tags: ['hydro-vapor'] },
  { id: 'garden', label: 'Сад и участок', tags: ['covering', 'geotextile'] },
]
