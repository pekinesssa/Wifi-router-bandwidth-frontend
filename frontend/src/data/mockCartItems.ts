import type { Service } from '../types/Service';

export interface CartItem extends Service {
  quantity: number;
}

export const mockCartItems: CartItem[] = [
  {
    id: 1,
    title: "Базовый интернет-пакет",
    shortDescription: "Идеально для малых офисов",
    description: "Надежное интернет-соединение для малых предприятий с численностью до 10 сотрудников. Безлимитный трафик, круглосуточная техническая поддержка и статический IP-адрес.",
    status: "active",
    price: 1500.00,
    imageUrl: "/static/img/image.jpg",
    quantity: 1
  },
  {
    id: 2,
    title: "Бизнес-пакет",
    shortDescription: "Для средних предприятий",
    description: "Высокоскоростной интернет для растущих компаний с численностью до 50 сотрудников. Приоритетная поддержка и выделенная пропускная способность.",
    status: "active",
    price: 3500.00,
    imageUrl: "/static/img/image.jpg",
    quantity: 2
  },
  {
    id: 9,
    title: "Облачный пакет",
    shortDescription: "Для облачных сервисов",
    description: "Специализированное решение для компаний, активно использующих облачные технологии. Оптимизированная маршрутизация к популярным облачным провайдерам и гарантированная низкая задержка.",
    status: "active",
    price: 4500.00,
    imageUrl: "/static/img/image.jpg",
    quantity: 1
  }
];
