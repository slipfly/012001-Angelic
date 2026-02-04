const previousSlide = 'General_1_2026_qa_jess_6_01'
const nextSlide = 'General_1_2026_qa_jess_6_03'

linksContent = [
    'ВТЭ = венозные тромбоэмболии;  КОК = комбинированные оральные контрацептивы; ДРСП = дроспиренон ОК = оральные контрацептивы; ЛНГ = левоноргестрел. ',
    '*Когорты сформированы из участниц, которые прекратили прием ОК и перешли на другие формы  гормональной контрацепции.  **95% доверительный интервал не был обозначены из-за неоднородности подгруппы.',
    '1.  Dinger J, et al. Contraception 2014; 89: 253–63'
]

getLinksContent(linksContent);

interfaceBtns.forEach(btn => btn.classList.add('dark'));