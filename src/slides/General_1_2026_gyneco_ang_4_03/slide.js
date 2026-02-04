const previousSlide = 'General_1_2026_gyneco_ang_4_02'
const nextSlide = 'General_1_2026_gyneco_ang_4_04'

linksContent = {
    1: [
        '1. Министерство здравоохранения Российской Федерации. Клинические рекомендации. Менопауза и климактерическое состояние у женщины. 2025. Доступно по: https://cr.minzdrav.gov.ru/recomend/117_3',
        '2. Шляхто Е.В., Сухих Г.Т., Серов В.Н., Дедов И.И., Арутюнов Г.П., Сучков И.А. .,Орлова Я.А., Андреева Е.Н., Юренева С.В. Российские критерии приемлемости назначения менопаузальной гормональной терапии пациенткам с сердечно-сосудистыми и метаболическими заболеваниями. Согласительный документ Российского кардиологического общества, Российского общества акушеров-гинекологов, Российской ассоциации эндокринологов, Евразийской ассоциации терапевтов, Ассоциации флебологов России. Акушерство и гинекология. 2023; 11: 211-232 https://dx.doi.org/10.18565/aig.2023.267 ',
        '3. Schindler, A. E., Campagnoli, C., Druckmann, R., Huber, J., Pasqualini, J. R., Schweppe, K. W., & Thijssen, J. H. (2008). Reprint of classification and pharmacology of progestins. Maturatis, 61(1-2), 171-180.',
        '4. Grigoryan O.R., Andreeva E.N. Obesity and menopause// Troshina E.N., Pokusayeva V.N., Andreeva E.N. et al. Obesity among women/pub. by Melnichenko G.A., Nikiforovskiy N.K. – M.: Medical information agency, 2017.- p. 233-268. [Russian: Григорян О.Р., Андреева Е.Н. Ожирение и менопауза // Е.А.Трошина, В.Н.Покусаева, Е.Н.Андреева и др. Ожирение у женщин / под ред. Г.А. Мельниченко, Н.К. Никифоровского. ― М.: Медицинское информационное агентство, 2017. ― С.233-268.]',
        '5. Краснопольский В.И. и др, Фармакологические и клинические аспекты менопаузальной гормонотерапии, Москва, 2016 г.',
        '6. В.В. Яглов, Эволюция гормональной контрацепции, https://medvestnik.ru/content/news/evolyuciya_gormonalnoy_kontracepcii.html',
    ],
    2: [
        '*Препарат Анжелик зарегистрирован только по показаниям «менопаузальная гормональная терапия расстройств, обусловленных дефицитом эстрогенов у взрослых женщин в постменопаузе с интактной маткой, не ранее чем через 12 месяц после последней менструации» и «профилактика остеопороза у женщин в постменопаузе с высоким риском переломов, при непереносимости или противопоказании к применению других лекарственных препаратов для профилактики остеопороза»',
        '1. Nick Panay, Seng Bin Ang, Rebecca Cheshire, Steven R. Goldstein, Pauline Maki, Rossella E. Nappi & on behalf of the International Menopause Society Board (13 Sep 2024): Menopause and MHT in 2024: addressing the key controversies – an International Menopause Society White Paper, Climacteric, DOI: 10.1080/13697137.2024.2394950',
        '2. Министерство здравоохранения Российской Федерации. Клинические рекомендации. Менопауза и климактерическое состояние у женщины. 2025. Доступно по: https://cr.minzdrav.gov.ru/recomend/117_3',
        '3. Sator PG, et al. The influence of hormone replacement therapy on skin ageing: a pilot study.Maturitas. 2001 Jul 25;39(1):43-55.',
        '4. Мирзоева П.Н., Матушевская Е.В., Зайдиева Я.З., Хоецян С.Р. Перспективы использования ЗГТ для коррекции инволютивных изменений кожи // Вопросы гинекологии, акушерства и перинатологии. – 2008. - Т. 7. - № 3. - С. 56-62.',
        '5. Доброхотова Ю.Э., Корсунская Е.М., Бигвава Е.Г., Кузьмина Т.В. Анжелик: клиническая эффективность и влияние на некоторые лабораторные показатели. Гинекология, 2006, 8 (3).',
        'Общая характеристика лекарственного препарата Анжелик® от 21.03.2025г.<br>Общая характеристика лекарственного препарата Анжелик® Микро от 08.04.2025г.'
    ]
}

getLinksContent(linksContent[1]);

const rightPanel = document.querySelector('.right-panel');

viewOpenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.add('hidden');
        getLinksContent(linksContent[2]);
    })
});

viewCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.remove('hidden');
        getLinksContent(linksContent[1]);
    })
})