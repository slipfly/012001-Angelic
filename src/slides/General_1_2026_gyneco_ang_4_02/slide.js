const previousSlide = 'General_1_2026_gyneco_ang_4_01'
const nextSlide = 'General_1_2026_gyneco_ang_4_03'

linksContent = [
    'ГУМС - генитоуринарный менопаузальный синдром',
    '1. Nick Panay, Seng Bin Ang, Rebecca Cheshire, Steven R.Goldstein, Pauline Maki, Rossella E.Nappi & on behalf of the International Menopause Society Board(13 Sep 2024): Menopause and MHT in 2024: addressing the key controversies – an International Menopause Society White Paper, Climacteric, DOI: 10.1080 / 13697137.2024.2394950',
    '2. Министерство здравоохранения Российской Федерации.Клинические рекомендации.Менопауза и климактерическое состояние у женщины. 2025. Доступно по: https://cr.minzdrav.gov.ru/recomend/117_3',
    '3. Zouboulis CC, Blume-Peytavi U, Kosmadaki M, Roó E, Vexiau-Robert D, Kerob D, Goldstein SR.Skin, hair and beyond: the impact of menopause.Climacteric. 2022 Oct; 25(5): 434-442',
    '4. Е.Н.Андреева, Е.В.Шереметьева, Григорян О.Р., А.А.Алтаева Влияние менопаузальной гормональной терапии на дерматологический статус женщины в постменопаузе или Междисциплинарный подход в anti-age протоколах комплексного ведения женщин в периоде постменопаузы',
    '5.Мирзоева П.Н., Матушевская Е.В., Зайдиева Я.З., Хоецян С.Р.Перспективы использования ЗГТ для коррекции инволютивных изменений кожи // Вопросы гинекологии, акушерства и перинатологии. – 2008. - Т. 7. - № 3. - С. 56-62.',
    '6. Thornton MJ.Estrogens and aging skin.Dermatoendocrinol. 2013 Apr 1; 5(2): 264-70. doi: 10.4161 / derm.23872.PMID: 24194966; PMCID: PMC3772914.',
    '7. Khunger N, Mehrotra K.Menopausal Acne-Challenges And Solutions.Int J Womens Health. 2019 Oct 29; 11: 555-567. doi: 10.2147 / IJWH.S174292.PMID: 31754313; PMCID: PMC6825478.',
    '8. Андреева Е.Н., Юренева С.В., Ярмолинская М.И.Дополнительные преимущества менопаузальной гормональной терапии с дроспиреноном для сохранения здорового долголетия.Акушерство и гинекология. 2025; 3: 44-5 https://dx.doi.org/10.18565/aig.2025.70',
    '9. Stuenkel CA.Reproductive milestones across the lifespan and cardiovascular disease risk in women.Climacteric. 2023 Sep 28: 1-11. doi: 10.1080 / 13697137.2023.2259793.Epub ahead of print.PMID: 37769699',
    '10. Объединенная позиция российских экспертов по вопросу клинического значения гиперандрогении у женщин в ранней постменопаузе.Акушерство и гинекология. 2025; 5: https://dx.doi.org/10.18565/aig.2025.118',
]

getLinksContent(linksContent);

const rightPanel = document.querySelector('.right-panel');

viewOpenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.add('hidden');
    })
});

viewCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.remove('hidden');
    })
})