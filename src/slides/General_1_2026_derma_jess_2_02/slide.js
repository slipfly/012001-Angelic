const previousSlide = 'General_1_2026_derma_jess_2_01'
const nextSlide = 'General_1_2026_derma_jess_2_03'

linksContent = [
    'КОК – комбинированный оральный контрацептив',
    '1. Краснопольский В.И. и др, Фармакологические и клинические аспекты менопаузальной гормонотерапии, Москва, 2016 г.',
    '2. В.В. ЯГЛОВ, Эволюция гормональной контрацепции, https://medvestnik.ru/content/news/evolyuciya_gormonalnoy_kontracepcii.html',
    '3. Speroff, Leon, and Philip D. Darney. A clinical guide for contraception. Lippincott Williams & Wilkins, 2010',
    '4. Общая характеристика лекарственного препарата Акнекутан от 10.06.2024'
]

getLinksContent(linksContent);

const logoJess = document.querySelector('.logo-jess');
logoJess.classList.add('dark');

interfaceBtns.forEach(btn => {
    btn.classList.add('dark');
});