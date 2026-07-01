import type { Item, User, ExchangeIntent, Favorite } from '../types';

export const mockUsers: User[] = [
  { id: 'user-publisher', name: '张小明', role: 'publisher', avatar: '' },
  { id: 'user-buyer', name: '李花花', role: 'buyer', avatar: '' },
  { id: 'user-operator', name: '平台运营', role: 'operator', avatar: '' },
  { id: 'user-other-1', name: '王大锤', role: 'publisher', avatar: '' },
  { id: 'user-other-2', name: '赵小美', role: 'publisher', avatar: '' },
  { id: 'user-other-3', name: '刘建国', role: 'publisher', avatar: '' },
  { id: 'user-other-4', name: '周思思', role: 'buyer', avatar: '' },
];

export const mockItems: Item[] = [
  {
    id: 'item-1',
    title: 'iPhone 13 Pro 256GB 远峰蓝色',
    description: '自用一年半，外观成色很好，无磕碰，屏幕完好，电池健康度86%。配件齐全，原装充电器和耳机都在。因为换新机所以出掉，可小刀。',
    city: '北京',
    condition: '9成新',
    expectedCategory: '数码产品',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=iPhone%2013%20Pro%20smartphone%20product%20photo%20on%20white%20background&image_size=square_hd',
    publisherId: 'user-publisher',
    status: 'active',
    createdAt: '2026-06-15',
    category: '数码',
  },
  {
    id: 'item-2',
    title: '索尼 WH-1000XM4 降噪耳机',
    description: '头戴式蓝牙降噪耳机，音质非常棒，降噪效果一流。用了半年，现在想换新款。耳机包和充电线都在。',
    city: '上海',
    condition: '95成新',
    expectedCategory: '',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sony%20WH-1000XM4%20headphones%20black%20product%20photo&image_size=square_hd',
    publisherId: 'user-publisher',
    status: 'active',
    createdAt: '2026-06-20',
    category: '数码',
  },
  {
    id: 'item-3',
    title: '山地自行车 捷安特ATX830',
    description: '车架27.5寸，铝合金车架，油压碟刹，避震前叉可锁死。买来骑了几次就闲置了，轮胎纹路还很深。',
    city: '',
    condition: '全新',
    expectedCategory: '运动装备',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Giant%20ATX830%20mountain%20bike%20outdoor%20photo&image_size=square_hd',
    publisherId: 'user-other-1',
    status: 'active',
    createdAt: '2026-06-10',
    category: '运动',
  },
  {
    id: 'item-4',
    title: 'MacBook Pro 14寸 M2 Pro',
    description: '2023款，16G内存+512G SSD，深空灰色。屏幕完美，键盘很新，电池循环次数只有42次。有官方AC+保修到明年。',
    city: '广州',
    condition: '',
    expectedCategory: '数码产品',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=MacBook%20Pro%2014%20inch%20space%20gray%20product%20photo&image_size=square_hd',
    publisherId: 'user-other-1',
    status: 'offline',
    createdAt: '2026-05-28',
    category: '数码',
  },
  {
    id: 'item-5',
    title: 'Kindle Oasis 3代 8G',
    description: '7英寸电子书阅读器，金属机身，支持防水。阅读体验非常好，待机时间长。附带原装皮套。',
    city: '深圳',
    condition: '8成新',
    expectedCategory: '图书文具',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Kindle%20Oasis%20ereader%20product%20photo%20on%20desk&image_size=square_hd',
    publisherId: 'user-other-2',
    status: 'active',
    createdAt: '2026-06-01',
    category: '图书',
  },
  {
    id: 'item-6',
    title: 'Dyson V10 无线吸尘器',
    description: '使用两年多，吸力依然强劲。配件有电动吸头、除螨头、缝隙吸头等。电池续航正常，已深度清洁。',
    city: '杭州',
    condition: '7成新',
    expectedCategory: '家用电器',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Dyson%20V10%20cordless%20vacuum%20cleaner%20product%20photo&image_size=square_hd',
    publisherId: 'user-other-2',
    status: 'violation',
    violationReason: '价格虚高，疑似黄牛倒卖',
    createdAt: '2026-05-20',
    category: '家电',
  },
  {
    id: 'item-7',
    title: 'Switch OLED 主机 + 3款游戏',
    description: '白色OLED版本，去年双十一入手，玩了不到50小时。附带塞尔达传说、马里奥赛车8、动物森友会三张卡带。',
    city: '成都',
    condition: '95成新',
    expectedCategory: '',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Nintendo%20Switch%20OLED%20white%20console%20product%20photo&image_size=square_hd',
    publisherId: 'user-other-3',
    status: 'active',
    createdAt: '2026-06-25',
    category: '数码',
  },
  {
    id: 'item-8',
    title: '宜家 PAX 衣柜 白色',
    description: '宽100cm x 深58cm x 高236cm，内部有挂衣杆和多层隔板。9成新，搬家出掉。需自提。',
    city: '',
    condition: '',
    expectedCategory: '',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=IKEA%20PAX%20wardrobe%20white%20modern%20interior%20photo&image_size=square_hd',
    publisherId: 'user-other-3',
    status: 'active',
    createdAt: '2026-06-05',
    category: '家居',
  },
  {
    id: 'item-9',
    title: '富士 X-T4 微单相机 + 18-55镜头',
    description: '黑色机身，快门次数约8000。附带两块电池、充电器、相机包。滤镜色彩直出很棒，适合拍vlog和人像。',
    city: '南京',
    condition: '9成新',
    expectedCategory: '数码产品',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fujifilm%20XT4%20mirrorless%20camera%20black%20product%20photo&image_size=square_hd',
    publisherId: 'user-publisher',
    status: 'active',
    createdAt: '2026-06-18',
    category: '数码',
  },
];

export const mockIntents: ExchangeIntent[] = [
  {
    id: 'intent-1',
    itemId: 'item-1',
    buyerId: 'user-buyer',
    message: '我有一台iPad Air 5想置换，可以补差价',
    status: 'pending',
    createdAt: '2026-06-28',
  },
  {
    id: 'intent-2',
    itemId: 'item-9',
    buyerId: 'user-buyer',
    message: '想用我的索尼A7C加钱置换，请问可以吗？',
    status: 'pending',
    createdAt: '2026-06-29',
  },
  {
    id: 'intent-3',
    itemId: 'item-5',
    buyerId: 'user-other-4',
    message: '有意向，请问最低多少钱出？',
    status: 'cancelled',
    createdAt: '2026-06-10',
  },
];

export const mockFavorites: Favorite[] = [
  { id: 'fav-1', itemId: 'item-1', userId: 'user-buyer' },
  { id: 'fav-2', itemId: 'item-5', userId: 'user-buyer' },
  { id: 'fav-3', itemId: 'item-7', userId: 'user-buyer' },
];

export const cities = ['全部', '北京', '上海', '广州', '深圳', '杭州', '成都', '南京'];
export const categories = ['全部', '数码', '运动', '图书', '家电', '家居'];
export const conditions = ['全部', '全新', '95成新', '9成新', '8成新', '7成新及以下'];

export const conditionMatchMap: Record<string, string[]> = {
  '全部': [],
  '全新': ['全新'],
  '95成新': ['95成新'],
  '9成新': ['9成新'],
  '8成新': ['8成新'],
  '7成新及以下': ['7成新', '6成新', '5成新', '4成新', '3成新', '2成新', '1成新'],
};

export function getPublisherName(publisherId: string): string {
  const user = mockUsers.find((u) => u.id === publisherId);
  return user ? user.name : '未知用户';
}
