const previousSlide = 'General_1_2026_gyneco_kly-endo_1_11'

linksContent = [
    'КГК – комбинированные гормональные контрацептивы; ЛНГ - левоноргестрел',
    '1. НАЦИОНАЛЬНЫЕ МЕДИЦИНСКИЕ КРИТЕРИИ ПРИЕМЛЕМОСТИ МЕТОДОВ КОНТРАЦЕПЦИИ. Адаптированный документ «Медицинские критерии приемлемости использования методов контрацепции ВОЗ», 5 издание, 2015. Москва, 2023.',
    '2. Общая характеристика лекарственного препарата Кайлина® ЛНГ ЛП-№(005196)-(РГ-RU) от 19.08.2025.',
    '3. Gemzell-Danielsson K. et al. Evaluation of a new, low-dose levonorgestrel intrauterine contraceptive system over 5 years of use // European Journal of Obstetrics & Gynecology and Reproductive Biology. 2017;210:22-28.'
]

getLinksContent(linksContent);

document.querySelector('.logo-klyra').classList.add('logo-kly-endo')
changeInterfaceColor([
    InterfaceElements.bottomPanel,
    InterfaceElements.rightPanel,
    InterfaceElements.brandLogo
], InterfaceColor.purple);
