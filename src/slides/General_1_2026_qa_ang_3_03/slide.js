const previousSlide = 'General_1_2026_qa_ang_3_02'

linksOpenBtn.classList.add('hidden')

linksContent = {
    0: [
        '1. Frederiksen H, Johannsen TH, Andersen SE, Petersen JH, Busch AS, Ljubicic ML, Fischer MB, Upners EN, Hagen CP, Main KM, Aksglaede L, Jørgensen N, Lund Kårhus L, Linneberg A, Andersson AM, Flück CE, Juul A. Sex- and age-specific reference intervals of 16 steroid metabolites quantified simultaneously by LC-MS/MS in sera from 2458 healthy subjects aged 0 to 77 years. Clin Chim Acta. 2024 Aug 15;562:119852. doi: 10.1016/j.cca.2024.119852. Epub 2024 Jul 6. PMID: 38977173'
    ],
    1: [
        'МГТ-менопаузальная гормональная терапия',
        '1. Palacios S, Foidart JM, Genazzani AR. Advances in hormone replacement therapy with drospirenone, a unique progestogen with aldosterone receptor antagonism. Maturitas. 2006 Nov 20;55(4):297-307. doi: 10.1016/j.maturitas.2006.07.009. Epub 2006 Sep 1. PMID: 16949774.',
        '2. Rizzo MR, Leo S, De Franciscis P, Colacurci N, Paolisso G. Short-term effects of low-dose estrogen/drospirenone vs low-dose estrogen/dydrogesterone on glycemic fluctuations in postmenopausal women with metabolic syndrome. Age (Dordr). 2014 Feb;36(1):265-74. doi: 10.1007/s11357-013-9554-7. Epub 2013 Jul 7. PMID: 23832170; PMCID: PMC3889904.'
    ],
    2: [
        '1. Объединенная позиция российских экспертов по вопросу клинического значения гиперандрогении у женщин в ранней постменопаузе.Акушерство и гинекология. 2025; 5:https://dx.doi.org/10.18565/aig.2025.118'
    ],
    3: [
        '1. Объединенная позиция российских экспертов по вопросу клинического значения гиперандрогении у женщин в ранней постменопаузе.Акушерство и гинекология. 2025; 5:https://dx.doi.org/10.18565/aig.2025.118',
        '2. Андреева Е.Н., Юренева С.В., Ярмолинская М.И. Дополнительные преимущества менопаузальной гормональной терапии с дроспиреноном для сохранения здорового долголетия.Акушерство и гинекология. 2025; 3: 44-5 https://dx.doi.org/10.18565/aig.2025.70',
        '3. Андреева Е.Н., Шереметьева Е.В., Григорян О.Р., Алтаева А.А. Влияние менопаузальной гормональной терапии на дерматологический статус женщины в постменопаузе или междисциплинарный подход в anti-age протоколах комплексного ведения женщин в периоде постменопаузы. Проблемы репродукции. 2023;29(2):70‑80.',
        '4. Потекаев Н.Н., Корсунская И.М., Моргулис Ю.В. Терапевтическая коррекция состояния кожи у женщин после хирургической менопаузы. Русский медицинский журнал. 2008, 19, 1257-1261',
        '5. Hirschberg AL. Approach to Investigation of Hyperandrogenism in a Postmenopausal Woman. J Clin Endocrinol Metab. 2023 Apr 13;108(5):1243-1253. doi: 10.1210/clinem/dgac673. PMID: 36409990; PMCID: PMC10099172',
        '6. Khunger N, Mehrotra K. Menopausal Acne - Challenges And Solutions. Int J Womens Health. 2019 Oct 29;11:555-567. doi: 10.2147/IJWH.S174292. PMID: 31754313; PMCID: PMC6825478.'
    ]
}

const rightPanel = document.querySelector('.right-panel');
const closeBtn = document.querySelector('.btn-close');

viewOpenBtns.forEach(btn => {
    btn.addEventListener('click', (evt) => {
        const viewNum = evt.target.dataset.viewId.split('-').pop();
        rightPanel.classList.add('hidden');

        getLinksContent(linksContent[viewNum]);
        linksOpenBtn.classList.remove('hidden')

        closeBtn.style.pointerEvents = 'none'
    })
});

viewCloseBtns.forEach(btn => {
    btn.addEventListener('click', (evt) => {
        rightPanel.classList.remove('hidden');
        linksOpenBtn.classList.add('hidden')
        closeBtn.style.pointerEvents = 'auto'
    })
});