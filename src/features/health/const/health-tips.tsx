import type { HealthTip } from '../types';

export const HEALTH_TIPS: HealthTip[] = [
  {
    title: 'Пейте больше воды!',
    description: ['Сегодня Вы выпили:'],
    imgSrc: '/public/images/tips/Tips_1.svg',
    titleCn: 'text-[#65AEFF]',
  },
  {
    title: 'Кушайте зелень',
    description: [
      'Она очень полезна для\u00A0вашего организма и\u00A0способствует обмену веществ.',
    ],
    imgSrc: '/public/images/tips/Tips_2.svg',
    titleCn: 'text-primary',
  },
  {
    title: 'Ешьте белок на\u00A0завтрак',
    description: [
      'Он дает энергию и\u00A0сытость на\u00A0весь день.',
      'Добавьте в\u00A0рацион яйца или йогурт.',
    ],
    imgSrc: '/public/images/tips/Tips_3.svg',
    titleCn: 'text-[#EBE043]',
  },
  {
    title: 'Снижайте сахар',
    description: [
      'Вы часто употребляете продукты, содержащие сахар.',
      'Лучше замените их на\u00A0фрукты!',
    ],
    imgSrc: '/public/images/tips/Tips_4.svg',
    titleCn: 'text-[#D955C3]',
  },
  {
    title: 'Дышите глубоко',
    description: [
      'Сделайте 5\u00A0медленных вдохов животом.',
      'Это снижает стресс.',
    ],
    imgSrc: '/public/images/tips/Tips_5.svg',
    titleCn: 'text-[#37B5A9]',
  },
  {
    title: 'Пейте травяной чай',
    description: [
      'Он успокаивает и\u00A0улучшает пищеварение.',
      'Выпейте чашку через час после еды.',
    ],
    imgSrc: '/public/images/tips/Tips_6.svg',
    titleCn: 'text-primary',
  },
  {
    title: 'Ешьте разноцветные овощи',
    description: [
      <>
        <span className="text-destructive">Красные</span>,{' '}
        <span className="text-[#EBE043]">желтые</span>,{' '}
        <span className="text-primary">зеленые</span>&nbsp;- каждый цвет дает
        свои витамины.
      </>,
      'Добавьте в\u00A0рацион сладкий перец.',
    ],
    imgSrc: '/public/images/tips/Tips_7.svg',
    titleCn: 'text-destructive',
  },
  {
    title: 'Делайте перерывы в\u00A0работе',
    description: [
      'Каждый час вставайте и\u00A0потягивайтесь 2\u00A0минуты.',
      'Это разгружает спину.',
    ],
    imgSrc: '/public/images/tips/Tips_8.svg',
    titleCn: 'text-[#EBE043]',
  },
  {
    title: 'Не\u00A0ешьте за 2\u00A0часа до\u00A0сна',
    description: [
      'Это улучшает качество сна и\u00A0не\u00A0нагружает организм перед сном.',
    ],
    imgSrc: '/public/images/tips/Tips_9.svg',
    titleCn: 'text-[#65AEFF]',
  },
  {
    title: 'Улыбайтесь!',
    description: [
      'Позитивные мысли укрепляют иммунитет.',
      'Улыбнитесь миру и\u00A0он улыбнется вам:)',
    ],
    imgSrc: '/public/images/tips/Tips_10.svg',
    titleCn: 'text-[#D955C3]',
  },
];
