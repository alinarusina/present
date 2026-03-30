// generate_harmonization_sport.js
const PptxGenJS = require('pptxgenjs');
const pres = new PptxGenJS();

pres.layout = 'LAYOUT_16x9';
pres.title = 'Концептуальные основы гармонизации в спортивной экосистеме';
pres.author = 'Спортивный менеджмент';

// === ПАСТЕЛЬНАЯ ЦВЕТОВАЯ ПАЛИТРА ===
const colors = {
  bgDark: '2B2D42',      // Глубокий пыльно-синий (фоны, шапки)
  bgLight: 'F7F7F2',     // Теплый молочный (фон слайдов)
  accent1: '5C6B73',     // Стальной серо-синий (Государство, Основа)
  accent2: 'C17F59',     // Пастельная терракота (Бизнес, Акценты)
  accent3: '8BA7C4',     // Мягкий голубой (Технологии, Образование)
  accent4: 'C4A35A',     // Приглушенное золото (KPI, Важное)
  textDark: '2B2D42',    // Тёмный текст
  textLight: 'F7F7F2',   // Светлый текст
  textMuted: '8D99AE',   // Пыльно-серый текст
  cardBg: 'FFFFFF',      // Карточка
  cardBgDark: '3D405B',  // Тёмная карточка
};

// === ФАБРИКА ТЕНИ ===
const mkS = () => ({ type: 'outer', blur: 6, offset: 2, angle: 135, color: '000000', opacity: 0.08 });

// === СЛАЙД 1: ТИТУЛЬНЫЙ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  // Декоративный блок
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 4.5, h: 5.63, fill: { color: colors.bgDark } });
  s.addShape(pres.shapes.RECTANGLE, { x: 4.5, y: 0, w: 0.08, h: 5.63, fill: { color: colors.accent4 } });
  
  s.addText('КОНЦЕПТУАЛЬНЫЕ\nОСНОВЫ', {
    x: 0.5, y: 1.2, w: 3.5, h: 1.5,
    fontSize: 30, bold: true, color: colors.textLight, fontFace: 'Arial', lineSpacingMultiple: 1.1
  });
  
  s.addText('Гармонизации в спортивной\nэкосистеме Российской Федерации', {
    x: 5.0, y: 1.8, w: 4.5, h: 1.2,
    fontSize: 22, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.2
  });
  
  s.addShape(pres.shapes.RECTANGLE, { x: 5.0, y: 3.2, w: 1.5, h: 0.05, fill: { color: colors.accent2 } });
  
  s.addText('Многоуровневое взаимодействие стейкхолдеров,\nмеханизмы координации и современные модели\nпартнерства', {
    x: 5.0, y: 3.5, w: 4.5, h: 1.0,
    fontSize: 14, color: colors.textMuted, fontFace: 'Arial', lineSpacingMultiple: 1.3
  });
}

// === СЛАЙД 2: ТЕОРЕТИЧЕСКИЕ ПОДХОДЫ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('ТЕОРЕТИЧЕСКИЕ ПОДХОДЫ К АНАЛИЗУ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 20, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const approaches = [
    { title: 'СИСТЕМНЫЙ', desc: 'Отрасль как открытая социотехническая система. Взаимосвязанность элементов, обратная связь, целостность механизмов координации.', color: colors.accent1 },
    { title: 'СТЕЙКХОЛДЕРОВ (FREEMAN)', desc: 'Успех требует учета и балансировки интересов всех групп, влияющих на организацию или находящихся под её влиянием.', color: colors.accent2 },
    { title: 'ИНСТИТУЦИОНАЛЬНЫЙ', desc: 'Роль формальных и неформальных правил, норм и практик, структурирующих взаимодействие участников.', color: colors.accent4 },
  ];
  
  approaches.forEach((ap, i) => {
    const bx = 0.3 + i * 3.15;
    // Карточка с левым акцентом
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: 1.2, w: 3.0, h: 3.8, fill: { color: colors.cardBg }, line: { color: 'E2E8F0' }, shadow: mkS(), rectRadius: 0.1 });
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: 1.2, w: 0.08, h: 3.8, fill: { color: ap.color }, rectRadius: 0.1 });
    
    s.addText(ap.title, { x: bx + 0.25, y: 1.4, w: 2.6, h: 0.5, fontSize: 13, bold: true, color: ap.color, fontFace: 'Arial' });
    s.addText(ap.desc, { x: bx + 0.25, y: 2.0, w: 2.6, h: 2.8, fontSize: 11, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.2, valign: 'top' });
  });
}

// === СЛАЙД 3: ПОНЯТИЕ ГАРМОНИЗАЦИИ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('ПОНЯТИЕ И ПРИНЦИПЫ ГАРМОНИЗАЦИИ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 20, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  s.addText('Гармонизация — процесс согласования целей, интересов, ресурсов и действий для достижения синергетического эффекта.', {
    x: 0.3, y: 1.0, w: 9.4, h: 0.5, fontSize: 12, italic: true, color: colors.accent1, fontFace: 'Arial'
  });
  
  const principles = [
    { title: 'Легитимность', desc: 'Признание прав и разграничение компетенций' },
    { title: 'Прозрачность', desc: 'Открытость решений, публикация отчетов' },
    { title: 'Взаимная выгода', desc: 'Создание ценности для всех сторон' },
    { title: 'Гибкость', desc: 'Адаптация к изменениям внешней среды' },
    { title: 'Инклюзивность', desc: 'Учет интересов уязвимых групп' },
  ];
  
  principles.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const bx = 0.3 + col * 3.15;
    const by = 1.7 + row * 1.6;
    
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by, w: 3.0, h: 1.3, fill: { color: colors.cardBg }, line: { color: colors.accent3, width: 1 }, shadow: mkS(), rectRadius: 0.1 });
    s.addText(p.title, { x: bx + 0.2, y: by + 0.15, w: 2.6, h: 0.35, fontSize: 12, bold: true, color: colors.accent1, fontFace: 'Arial' });
    s.addText(p.desc, { x: bx + 0.2, y: by + 0.55, w: 2.6, h: 0.6, fontSize: 10, color: colors.textMuted, fontFace: 'Arial' });
  });
}

// === СЛАЙД 4: ЦЕЛИ ГАРМОНИЗАЦИИ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('ЦЕЛИ ГАРМОНИЗАЦИИ ВЗАИМОДЕЙСТВИЯ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 20, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  // Стратегические
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.1, w: 4.6, h: 3.8, fill: { color: colors.cardBg }, line: { color: colors.accent2, width: 2 }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('СТРАТЕГИЧЕСКИЕ', { x: 0.5, y: 1.25, w: 4.2, h: 0.4, fontSize: 14, bold: true, color: colors.accent2, fontFace: 'Arial' });
  
  const stratGoals = ['Повышение системной эффективности отрасли', 'Достижение нац. целей (спорт — норма жизни)', 'Укрепление человеческого капитала', 'Повышение международного престижа'];
  stratGoals.forEach((g, i) => {
    s.addText('▸ ' + g, { x: 0.6, y: 1.8 + i * 0.55, w: 4.1, h: 0.5, fontSize: 11, color: colors.textDark, fontFace: 'Arial' });
  });
  
  // Тактические
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 1.1, w: 4.6, h: 3.8, fill: { color: colors.cardBg }, line: { color: colors.accent3, width: 2 }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('ТАКТИЧЕСКИЕ', { x: 5.3, y: 1.25, w: 4.2, h: 0.4, fontSize: 14, bold: true, color: colors.accent3, fontFace: 'Arial' });
  
  const tactGoals = ['Оптимизация использования ресурсов', 'Снижение транзакционных издержек', 'Предотвращение межведомственных конфликтов', 'Создание условий для инноваций'];
  tactGoals.forEach((g, i) => {
    s.addText('▸ ' + g, { x: 5.4, y: 1.8 + i * 0.55, w: 4.1, h: 0.5, fontSize: 11, color: colors.textDark, fontFace: 'Arial' });
  });
}

// === СЛАЙД 5: УЧАСТНИКИ (ГОСУДАРСТВО И ФЕДЕРАЦИИ) ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('КЛЮЧЕВЫЕ ГРУППЫ: ВЛАСТЬ И ФЕДЕРАЦИИ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 20, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  // Государство
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 4.6, h: 3.8, fill: { color: colors.cardBg }, line: { color: 'E2E8F0' }, shadow: mkS(), rectRadius: 0.1 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 4.6, h: 0.5, fill: { color: colors.accent1 }, rectRadius: 0.1 });
  s.addText('ГОСУДАРСТВЕННЫЕ ОРГАНЫ', { x: 0.5, y: 1.05, w: 4.2, h: 0.4, fontSize: 12, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  s.addText('Федеральный уровень:\n• Минспорт (политика, субсидии)\n• Минобрнауки, Минпросвещения\n• Минздрав, Минтруд\n\nРегиональный и местный:\n• Адаптация программ, инфраструктура\n• Массовые мероприятия', { x: 0.5, y: 1.6, w: 4.2, h: 3.0, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.2, valign: 'top' });

  // Федерации
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 1.0, w: 4.6, h: 3.8, fill: { color: colors.cardBg }, line: { color: 'E2E8F0' }, shadow: mkS(), rectRadius: 0.1 });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 1.0, w: 4.6, h: 0.5, fill: { color: colors.accent4 }, rectRadius: 0.1 });
  s.addText('ФЕДЕРАЦИИ И НКО', { x: 5.3, y: 1.05, w: 4.2, h: 0.4, fontSize: 12, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  s.addText('Общероссийские (ОСФ):\n• Правила, регламенты, сборные\n• Аттестация судей и тренеров\n\nРегиональные и НКО:\n• Популяризация, календарные планы\n• Социальные проекты, волонтеры', { x: 5.3, y: 1.6, w: 4.2, h: 3.0, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.2, valign: 'top' });
}

// === СЛАЙД 6: УЧАСТНИКИ (БИЗНЕС И НАУКА) ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('КЛЮЧЕВЫЕ ГРУППЫ: БИЗНЕС И ОБРАЗОВАНИЕ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 20, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  // Бизнес
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 4.6, h: 3.8, fill: { color: colors.cardBg }, line: { color: 'E2E8F0' }, shadow: mkS(), rectRadius: 0.1 });
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 4.6, h: 0.5, fill: { color: colors.accent2 }, rectRadius: 0.1 });
  s.addText('КЛУБЫ И БИЗНЕС', { x: 0.5, y: 1.05, w: 4.2, h: 0.4, fontSize: 12, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  s.addText('Профессиональные клубы:\n• Спортивный результат, бренд\n• Коммерциализация, медиаправа\n\nФитнес и спонсоры:\n• Платные услуги, инновации\n• Доступ к аудитории, CSR\n\nИнтерес: Рентабельность, предсказуемость.', { x: 0.5, y: 1.6, w: 4.2, h: 3.0, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.2, valign: 'top' });

  // Наука
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 1.0, w: 4.6, h: 3.8, fill: { color: colors.cardBg }, line: { color: 'E2E8F0' }, shadow: mkS(), rectRadius: 0.1 });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 1.0, w: 4.6, h: 0.5, fill: { color: colors.accent3 }, rectRadius: 0.1 });
  s.addText('ОБРАЗОВАНИЕ И НАУКА', { x: 5.3, y: 1.05, w: 4.2, h: 0.4, fontSize: 12, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  s.addText('Вузы и колледжи:\n• Подготовка кадров (тренеры, менеджеры)\n• Студенческий спорт\n\nНИИ:\n• Фундаментальные исследования\n• Экспертиза, стандарты\n\nИнтерес: Трудоустройство, гранты, база.', { x: 5.3, y: 1.6, w: 4.2, h: 3.0, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.2, valign: 'top' });
}

// === СЛАЙД 7: СПОРТСМЕНЫ, БОЛЕЛЬЩИКИ И КАРТА СВЯЗЕЙ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('БЕНЕФИЦИАРЫ И ВЗАИМОЗАВИСИМОСТИ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 20, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  // Карта связей (Текстовая схема)
  s.addShape(pres.shapes.RECTANGLE, { x: 3.5, y: 1.1, w: 3.0, h: 0.6, fill: { color: colors.bgDark }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('ГОСУДАРСТВО', { x: 3.5, y: 1.1, w: 3.0, h: 0.6, fontSize: 11, bold: true, color: colors.textLight, align: 'center', valign: 'middle', fontFace: 'Arial' });
  
  const lvl2 = ['ФЕДЕРАЦИИ', 'КЛУБЫ/БИЗНЕС', 'ОБРАЗОВАНИЕ'];
  lvl2.forEach((t, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 0.8 + i * 3.1, y: 2.1, w: 2.5, h: 0.6, fill: { color: colors.accent1 }, shadow: mkS(), rectRadius: 0.1 });
    s.addText(t, { x: 0.8 + i * 3.1, y: 2.1, w: 2.5, h: 0.6, fontSize: 9, bold: true, color: colors.textLight, align: 'center', valign: 'middle', fontFace: 'Arial' });
  });
  
  const lvl3 = ['СПОРТСМЕНЫ', 'БОЛЕЛЬЩИКИ'];
  lvl3.forEach((t, i) => {
    s.addShape(pres.shapes.RECTANGLE, { x: 2.5 + i * 3.1, y: 3.1, w: 2.5, h: 0.6, fill: { color: colors.accent2 }, shadow: mkS(), rectRadius: 0.1 });
    s.addText(t, { x: 2.5 + i * 3.1, y: 3.1, w: 2.5, h: 0.6, fontSize: 9, bold: true, color: colors.textLight, align: 'center', valign: 'middle', fontFace: 'Arial' });
  });
  
  s.addShape(pres.shapes.RECTANGLE, { x: 3.5, y: 4.1, w: 3.0, h: 0.5, fill: { color: colors.accent4 }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('ОБЩЕСТВЕННЫЙ ЗАПРОС → ОБРАТНАЯ СВЯЗЬ', { x: 3.5, y: 4.1, w: 3.0, h: 0.5, fontSize: 8, bold: true, color: colors.textLight, align: 'center', valign: 'middle', fontFace: 'Arial' });
}

// === СЛАЙД 8: МЕХАНИЗМЫ КООРДИНАЦИИ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('МЕХАНИЗМЫ МЕЖВЕДОМСТВЕННОЙ КООРДИНАЦИИ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 18, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const mechs = [
    { title: 'НОРМАТИВНО-ПРАВОВЫЕ', items: ['Единый календарный план (ЕКП)', 'Соглашения о сотрудничестве', 'Методические рекомендации'], color: colors.accent1 },
    { title: 'ИНСТИТУЦИОНАЛЬНЫЕ', items: ['Межведомственные советы', 'Проектные офисы', 'Система кураторства'], color: colors.accent2 },
    { title: 'ИНФОРМАЦИОННЫЕ', items: ['ГИС «Спорт»', 'Стандартизированная отчетность', 'Трансляция лучших практик'], color: colors.accent3 },
  ];
  
  mechs.forEach((m, i) => {
    const bx = 0.3 + i * 3.15;
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: 1.1, w: 3.0, h: 3.2, fill: { color: colors.cardBg }, line: { color: m.color, width: 2 }, shadow: mkS(), rectRadius: 0.1 });
    s.addText(m.title, { x: bx + 0.15, y: 1.25, w: 2.7, h: 0.5, fontSize: 11, bold: true, color: m.color, align: 'center', fontFace: 'Arial' });
    
    m.items.forEach((item, j) => {
      s.addText('• ' + item, { x: bx + 0.2, y: 1.9 + j * 0.6, w: 2.6, h: 0.5, fontSize: 10, color: colors.textDark, fontFace: 'Arial' });
    });
  });
  
  // Горизонтальная
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 4.5, w: 9.4, h: 0.8, fill: { color: colors.cardBgDark }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('Преодоление «ведомственной разобщенности»: Межведомственные приказы, сквозные проекты (Health+Sport+Edu), единые информ. системы.', {
    x: 0.5, y: 4.55, w: 9.0, h: 0.7, fontSize: 10, color: colors.textLight, valign: 'middle', fontFace: 'Arial'
  });
}

// === СЛАЙД 9: СЕТЕВЫЕ ФОРМЫ И КЛАСТЕРЫ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('КЛАСТЕРЫ И СЕТЕВЫЕ ФОРМЫ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 20, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const clusters = [
    { title: 'СПОРТИВНО-ОБРАЗОВАТЕЛЬНЫЕ', desc: 'Интеграция вуза, спортшколы, НИИ и базы. Непрерывная подготовка кадров.', ex: 'Пример: Университет им. Лесгафта' },
    { title: 'ТУРИСТСКО-РЕКРЕАЦИОННЫЕ', desc: 'Спорт + гостиницы + экскурсии. Диверсификация доходов, круглогодичная загрузка.', ex: 'Пример: Курорты Сев. Кавказа' },
    { title: 'ИННОВАЦИОННЫЕ', desc: 'Стартапы, венчурные фонды, лаборатории в сфере спортивных технологий.', ex: 'Пример: Технопарки, акселераторы' },
  ];
  
  clusters.forEach((c, i) => {
    const by = 1.1 + i * 1.35;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: by, w: 9.4, h: 1.2, fill: { color: colors.cardBg }, line: { color: 'E2E8F0' }, shadow: mkS(), rectRadius: 0.1 });
    
    s.addText(c.title, { x: 0.5, y: by + 0.1, w: 3.0, h: 0.35, fontSize: 12, bold: true, color: colors.accent1, fontFace: 'Arial' });
    s.addText(c.desc, { x: 0.5, y: by + 0.45, w: 5.5, h: 0.6, fontSize: 10, color: colors.textDark, fontFace: 'Arial' });
    
    s.addText(c.ex, { x: 6.5, y: by + 0.2, w: 3.0, h: 0.8, fontSize: 9, italic: true, color: colors.textMuted, align: 'right', valign: 'middle', fontFace: 'Arial' });
  });
}

// === СЛАЙД 10: ГЧП МОДЕЛИ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('ГОСУДАРСТВЕННО-ЧАСТНОЕ ПАРТНЕРСТВО (ГЧП)', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 18, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const ppp = [
    { title: 'КОНЦЕССИЯ', desc: 'Государство — землю/объект. Бизнес — инвестиции и эксплуатация. Доход: пользователи + субсидии.' },
    { title: 'MANAGEMENT CONTRACT', desc: 'Собственность — государству. Управление — частной компании. Оплата: фикс + KPI.' },
    { title: 'ПРОЕКТНОЕ ФИНАНСИРОВАНИЕ', desc: 'Создание SPV. Финансирование за счет заемных средств под денежные потоки проекта.' },
  ];
  
  ppp.forEach((p, i) => {
    const bx = 0.3 + i * 3.15;
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: 1.1, w: 3.0, h: 2.5, fill: { color: colors.cardBg }, line: { color: colors.accent2, width: 2 }, shadow: mkS(), rectRadius: 0.1 });
    s.addText(p.title, { x: bx + 0.15, y: 1.25, w: 2.7, h: 0.4, fontSize: 11, bold: true, color: colors.accent2, fontFace: 'Arial' });
    s.addText(p.desc, { x: bx + 0.15, y: 1.75, w: 2.7, h: 1.7, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.2, valign: 'top' });
  });
  
  // Факторы успеха
  s.addText('Факторы успеха ГЧП: Распределение рисков • Прозрачная тарификация • Регуляторная стабильность • Квалифицированные кадры', {
    x: 0.3, y: 4.2, w: 9.4, h: 0.4, fontSize: 10, color: colors.textMuted, align: 'center', fontFace: 'Arial'
  });
}

// === СЛАЙД 11: ПРАВОВЫЕ АСПЕКТЫ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('ПРАВОВЫЕ АСПЕКТЫ И ОТВЕТСТВЕННОСТЬ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 18, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  // Таблица договоров
  const rows = [
    { type: 'Соглашение о сотрудничестве', desc: 'Рамочный характер, без фин. обязательств' },
    { type: 'Концессия', desc: 'Долгосрочный (10-49 лет), детальное распределение рисков' },
    { type: 'Спонсорский контракт', desc: 'Четкая метрика, защита IP' },
    { type: 'Субсидии (для НКО)', desc: 'Строгая отчетность, возврат при нецелевом использовании' },
  ];
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 9.4, h: 0.45, fill: { color: colors.accent1 }, rectRadius: 0.1 });
  s.addText('Тип договора', { x: 0.4, y: 1.0, w: 3.0, h: 0.45, fontSize: 10, bold: true, color: colors.textLight, valign: 'middle', fontFace: 'Arial' });
  s.addText('Особенности регулирования', { x: 3.5, y: 1.0, w: 6.0, h: 0.45, fontSize: 10, bold: true, color: colors.textLight, valign: 'middle', fontFace: 'Arial' });
  
  rows.forEach((r, i) => {
    const by = 1.5 + i * 0.55;
    const bgC = i % 2 === 0 ? colors.cardBg : 'F0F0EA';
    s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: by, w: 9.4, h: 0.5, fill: { color: bgC } });
    s.addText(r.type, { x: 0.4, y: by, w: 3.0, h: 0.5, fontSize: 9, bold: true, color: colors.textDark, valign: 'middle', fontFace: 'Arial' });
    s.addText(r.desc, { x: 3.5, y: by, w: 6.0, h: 0.5, fontSize: 9, color: colors.textMuted, valign: 'middle', fontFace: 'Arial' });
  });
  
  // RACI
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 3.8, w: 4.6, h: 1.5, fill: { color: colors.cardBgDark }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('МОДЕЛЬ RACI', { x: 0.5, y: 3.9, w: 4.2, h: 0.35, fontSize: 12, bold: true, color: colors.accent4, fontFace: 'Arial' });
  s.addText('R — Исполнитель\nA — Ответственный\nC — Консультант\nI — Информированный', { x: 0.5, y: 4.3, w: 4.2, h: 0.9, fontSize: 10, color: colors.textLight, fontFace: 'Arial', lineSpacingMultiple: 1.2 });
  
  // Споры
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 3.8, w: 4.6, h: 1.5, fill: { color: colors.cardBgDark }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('РАЗРЕШЕНИЕ СПОРОВ', { x: 5.3, y: 3.9, w: 4.2, h: 0.35, fontSize: 12, bold: true, color: colors.accent4, fontFace: 'Arial' });
  s.addText('Внутренние: Комиссии, медиация\nГосударственные: Суды, Росспортнадзор\nМеждународные: CAS (Лозанна)', { x: 5.3, y: 4.3, w: 4.2, h: 0.9, fontSize: 10, color: colors.textLight, fontFace: 'Arial', lineSpacingMultiple: 1.2 });
}

// === СЛАЙД 12: КОММУНИКАЦИОННЫЕ СТРАТЕГИИ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('КОММУНИКАЦИИ И УПРАВЛЕНИЕ РЕПУТАЦИЕЙ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 18, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const comms = [
    { ch: 'Официальные (приказы)', aud: 'Госорганы', pros: 'Юр. сила', cons: 'Формализм' },
    { ch: 'Рабочие встречи, советы', aud: 'Руководители', pros: 'Дискуссия', cons: 'Затраты времени' },
    { ch: 'Цифровые (ГИС, порталы)', aud: 'Широкий круг', pros: 'Масштаб', cons: 'Цифр. неравенство' },
    { ch: 'Соцсети, медиа', aud: 'Общественность', pros: 'Охват', cons: 'Дезинформация' },
    { ch: 'Фокус-группы, опросы', aud: 'Спортсмены, НКО', pros: 'Глубина фидбека', cons: 'Ресурсоемкость' },
  ];
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 9.4, h: 0.4, fill: { color: colors.accent3 }, rectRadius: 0.1 });
  s.addText('Канал', { x: 0.4, y: 1.0, w: 2.5, h: 0.4, fontSize: 9, bold: true, color: colors.textLight, valign: 'middle', fontFace: 'Arial' });
  s.addText('Аудитория', { x: 2.9, y: 1.0, w: 1.8, h: 0.4, fontSize: 9, bold: true, color: colors.textLight, valign: 'middle', fontFace: 'Arial' });
  s.addText('Плюсы / Минусы', { x: 4.8, y: 1.0, w: 4.8, h: 0.4, fontSize: 9, bold: true, color: colors.textLight, valign: 'middle', fontFace: 'Arial' });
  
  comms.forEach((c, i) => {
    const by = 1.45 + i * 0.5;
    const bgC = i % 2 === 0 ? colors.cardBg : 'F0F0EA';
    s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: by, w: 9.4, h: 0.45, fill: { color: bgC } });
    s.addText(c.ch, { x: 0.4, y: by, w: 2.5, h: 0.45, fontSize: 9, color: colors.textDark, valign: 'middle', fontFace: 'Arial' });
    s.addText(c.aud, { x: 2.9, y: by, w: 1.8, h: 0.45, fontSize: 9, color: colors.textDark, valign: 'middle', fontFace: 'Arial' });
    s.addText(`+ ${c.pros} / − ${c.cons}`, { x: 4.8, y: by, w: 4.8, h: 0.45, fontSize: 9, color: colors.textMuted, valign: 'middle', fontFace: 'Arial' });
  });
  
  s.addText('Принципы репутации: Единство сообщения • Проактивность • Аутентичность • Инклюзивность тона', {
    x: 0.3, y: 4.2, w: 9.4, h: 0.4, fontSize: 10, italic: true, color: colors.accent1, align: 'center', fontFace: 'Arial'
  });
}

// === СЛАЙД 13: ПСИХОЛОГИЯ И БАРЬЕРЫ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('ПСИХОЛОГИЧЕСКИЕ АСПЕКТЫ ВЗАИМОДЕЙСТВИЯ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 18, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const barriers = [
    { barrier: '«Ведомственное мышление»', method: 'Тренинги, ротация, поощрения за кросс-функционал' },
    { barrier: 'Недоверие к партнерам', method: 'Пилотные проекты (быстрые победы), независимый арбитраж' },
    { barrier: 'Коммуникационный шум', method: 'Глоссарии, фасилитация, визуальные карты процессов' },
    { barrier: 'Эмоциональное выгорание', method: 'Поддержка персонала, делегирование, четкие границы' },
  ];
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 4.0, h: 0.4, fill: { color: colors.accent4 }, rectRadius: 0.1 });
  s.addText('БАРЬЕР', { x: 0.3, y: 1.0, w: 4.0, h: 0.4, fontSize: 10, bold: true, color: colors.textLight, align: 'center', valign: 'middle', fontFace: 'Arial' });
  s.addShape(pres.shapes.RECTANGLE, { x: 5.7, y: 1.0, w: 4.0, h: 0.4, fill: { color: colors.accent3 }, rectRadius: 0.1 });
  s.addText('ИНСТРУМЕНТ ПРЕОДОЛЕНИЯ', { x: 5.7, y: 1.0, w: 4.0, h: 0.4, fontSize: 10, bold: true, color: colors.textLight, align: 'center', valign: 'middle', fontFace: 'Arial' });
  
  barriers.forEach((b, i) => {
    const by = 1.5 + i * 0.75;
    s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: by, w: 4.0, h: 0.65, fill: { color: colors.cardBg }, line: { color: colors.accent4, width: 1 }, rectRadius: 0.1 });
    s.addText(b.barrier, { x: 0.4, y: by, w: 3.8, h: 0.65, fontSize: 10, color: colors.textDark, valign: 'middle', fontFace: 'Arial' });
    
    s.addText('→', { x: 4.5, y: by, w: 1.0, h: 0.65, fontSize: 18, color: colors.textMuted, align: 'center', valign: 'middle', fontFace: 'Arial' });
    
    s.addShape(pres.shapes.RECTANGLE, { x: 5.7, y: by, w: 4.0, h: 0.65, fill: { color: colors.cardBg }, line: { color: colors.accent3, width: 1 }, rectRadius: 0.1 });
    s.addText(b.method, { x: 5.8, y: by, w: 3.8, h: 0.65, fontSize: 9, color: colors.textDark, valign: 'middle', fontFace: 'Arial' });
  });
  
  // Культурная компетентность
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 4.5, w: 9.4, h: 0.7, fill: { color: colors.cardBgDark }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('Культурная компетентность: Уважение разнообразия (190+ этносов) • Адаптация коммун. • Тренинги по межкультурному диалогу', {
    x: 0.5, y: 4.55, w: 9.0, h: 0.6, fontSize: 10, color: colors.textLight, valign: 'middle', fontFace: 'Arial'
  });
}

// === СЛАЙД 14: ИНСТРУМЕНТЫ ГАРМОНИЗАЦИИ И КОНФЛИКТЫ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('БАЛАНСИРОВКА ИНТЕРЕСОВ И РАЗРЕШЕНИЕ КОНФЛИКТОВ', { x: 0.3, y: 0.15, w: 9, h: 0.5, fontSize: 17, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  // Баланс коммерции и соц. целей
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 1.0, w: 4.6, h: 3.2, fill: { color: colors.cardBg }, line: { color: colors.accent2, width: 2 }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('КОММЕРЦИЯ vs СОЦ. ЭФФЕКТ', { x: 0.5, y: 1.1, w: 4.2, h: 0.35, fontSize: 11, bold: true, color: colors.accent2, fontFace: 'Arial' });
  s.addText('• Социально-ориентиров. госзакупки\n• Смешанное финансирование (Blended)\n• Impact-метрики (SROI)\n• Гибкие тарифные модели', {
    x: 0.5, y: 1.5, w: 4.2, h: 2.5, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.4
  });

  // Альтернативные методы (ADR)
  s.addShape(pres.shapes.RECTANGLE, { x: 5.1, y: 1.0, w: 4.6, h: 3.2, fill: { color: colors.cardBg }, line: { color: colors.accent1, width: 2 }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('МЕТОДЫ ADR', { x: 5.3, y: 1.1, w: 4.2, h: 0.35, fontSize: 11, bold: true, color: colors.accent1, fontFace: 'Arial' });
  s.addText('• Медиация (нейтральный посредник)\n• Спортивный арбитраж\n• Переговорные площадки\n• Институализация фидбека (омбудсмены)', {
    x: 5.3, y: 1.5, w: 4.2, h: 2.5, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.4
  });
  
  // Этика
  s.addText('Этика: Кодексы • Этические комитеты • Whistleblowing • Публичные декларации ценностей', {
    x: 0.3, y: 4.5, w: 9.4, h: 0.4, fontSize: 10, italic: true, color: colors.textMuted, align: 'center', fontFace: 'Arial'
  });
}

// === СЛАЙД 15: ЦИФРОВИЗАЦИЯ И ВЫЗОВЫ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgLight };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: 10, h: 0.85, fill: { color: colors.bgDark }, line: { color: colors.bgDark } });
  s.addText('ПЕРСПЕКТИВЫ: ЦИФРА И ГЛОБАЛЬНЫЕ ВЫЗОВЫ', { x: 0.3, y: 0.2, w: 9, h: 0.5, fontSize: 18, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const blocks = [
    { title: 'ЦИФРОВАЯ ТРАНСФОРМАЦИЯ', desc: 'Единые экосистемы (ГИС «Спорт»). Маркетплейсы услуг. Цифровые двойники. Геймификация и Big Data.', color: colors.accent3 },
    { title: 'ГЕОПОЛИТИКА И УСТОЙЧИВОСТЬ', desc: 'Развитие внутреннего туризма. Импортозамещение оборудования. Гибридные форматы (офлайн + онлайн).', color: colors.accent1 },
    { title: 'ЭКОЛОГИЯ (ESG)', desc: '«Зеленые» стандарты строительства. Гармонизация с экологами. Просвещение в сфере устойчивого развития.', color: colors.accent4 },
  ];
  
  blocks.forEach((b, i) => {
    const bx = 0.3 + i * 3.15;
    s.addShape(pres.shapes.RECTANGLE, { x: bx, y: 1.1, w: 3.0, h: 2.5, fill: { color: colors.cardBg }, line: { color: b.color, width: 2 }, shadow: mkS(), rectRadius: 0.1 });
    s.addText(b.title, { x: bx + 0.15, y: 1.25, w: 2.7, h: 0.5, fontSize: 11, bold: true, color: b.color, align: 'center', fontFace: 'Arial' });
    s.addText(b.desc, { x: bx + 0.15, y: 1.8, w: 2.7, h: 1.6, fontSize: 10, color: colors.textDark, fontFace: 'Arial', lineSpacingMultiple: 1.3, valign: 'top' });
  });
  
  // Компетенции
  s.addShape(pres.shapes.RECTANGLE, { x: 0.3, y: 3.9, w: 9.4, h: 1.3, fill: { color: colors.cardBgDark }, shadow: mkS(), rectRadius: 0.1 });
  s.addText('КОМПЕТЕНЦИИ БУДУЩЕГО', { x: 0.5, y: 4.0, w: 9, h: 0.35, fontSize: 12, bold: true, color: colors.accent2, fontFace: 'Arial' });
  s.addText('Для власти: Фасилитация, ГЧП, Data-грамотность  •  Для лидеров: Системное мышление, EQ, кросс-культура  •  Для всех: Непрерывное обучение, ориентация на общую ценность', {
    x: 0.5, y: 4.35, w: 9, h: 0.7, fontSize: 10, color: colors.textLight, fontFace: 'Arial'
  });
}

// === СЛАЙД 16: ЗАКЛЮЧЕНИЕ ===
{
  const s = pres.addSlide();
  s.background = { color: colors.bgDark };
  
  s.addShape(pres.shapes.RECTANGLE, { x: 0.5, y: 0.4, w: 1.5, h: 0.05, fill: { color: colors.accent4 } });
  s.addText('ЗАКЛЮЧЕНИЕ', { x: 0.5, y: 0.6, w: 9, h: 0.6, fontSize: 24, bold: true, color: colors.textLight, fontFace: 'Arial' });
  
  const conclusions = [
    'Гармонизация — стратегический императив для устойчивого развития отрасли.',
    'Многообразие стейкхолдеров требует дифференцированного подхода и учета уникальных функций.',
    'Эффективность зависит от сочетания четкого регулирования и гибких сетевых механизмов.',
    'Партнерские модели (ГЧП, кластеры) требуют зрелости институтов и культуры доверия.',
    'Инструменты должны балансировать коммерческую эффективность с социальной ответственностью.',
    'Будущее — в цифровой экосистеме на базе данных, прозрачности и вовлеченности.'
  ];
  
  conclusions.forEach((conc, i) => {
    s.addText([
      { text: `0${i + 1}  `, options: { color: colors.accent4, bold: true, fontSize: 14 } },
      { text: conc, options: { color: colors.textLight, fontSize: 12 } }
    ], { x: 0.5, y: 1.3 + i * 0.6, w: 9, h: 0.55, fontFace: 'Arial' });
  });
  
  s.addShape(pres.shapes.RECTANGLE, { x: 1.0, y: 4.9, w: 8.0, h: 0.04, fill: { color: colors.textMuted } });
  s.addText('Успешное управление зависит от способности превращать разнообразие интересов в источник инноваций.', {
    x: 0.5, y: 5.0, w: 9, h: 0.4, fontSize: 11, italic: true, color: colors.accent3, align: 'center', fontFace: 'Arial'
  });
}

// === СОХРАНЕНИЕ ФАЙЛА ===
pres.writeFile({ fileName: '/Users/alexeysafronov/Documents/Coding/SportsPsychology_Presentation/Гармонизация_спортивной_экосистемы.pptx' })
  .then(() => console.log('Презентация "Гармонизация в спортивной экосистеме" успешно создана!'))
  .catch(err => console.error('Ошибка:', err));