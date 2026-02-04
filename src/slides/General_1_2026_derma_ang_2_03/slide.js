const previousSlide = 'General_1_2026_derma_ang_2_01'
const nextSlide = 'General_1_2026_derma_ang_2_04'

linksOpenBtn.classList.add('hidden')

const rightPanel = document.querySelector('.right-panel');

linksContent = [
    '1. Biglia N, Cagnacci A, Gambacciani M, et al. Vasomotor symptoms in menopause: a biomarker of cardiovascular disease risk and other chronic diseases? Climacteric. 2017;20(4):306–312. doi: https://doi.org/10.1080/13697137.2017.1315089',
    '2. Liu Y. et al. Relative androgen excess and increased risk after a hypothesized relation. Am J Epidemiol. 2001;154(6):489–494.',
    '3. Caprio M. et al. Potential role of progestogens in the control of adipose tissue and salt via interaction with the mineralocorticoid receptor. Climacteric. 2008;11(3):258–264.',
    '4. Шляхто Е.В., Сухих Г.Т., Серов В.Н., Дедов И.И., Арутюнов Г.П., Сучков И.А., Орлова Я.А., Андреева Е.Н., Юренева С.В., Явелов И.С., Ярмолинская М.И., Виллевальде С.В., Григорян О.Р., Дудинская Е.Н., Илюхин Е.А., Козиолова Н.А., Сергинко И.В., Сметник А.А., Тапильская Н.И.<br>Российские критерии приемлемости назначения менопаузальной гормональной терапии пациенткам с сердечно - сосудистыми и метаболическими заболеваниями.Согласительный документ РКО, РОАГ, РАЭ, ЕАТ, РАФ.<br>Проблемы эндокринологии. 2023; 69(5): 115–136.<br>doi: https://doi.org/10.14341/probl13394'
]

getLinksContent(linksContent);

viewOpenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.add('hidden');
        linksOpenBtn.classList.remove('hidden');
    })
})

viewCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.remove('hidden');
        linksOpenBtn.classList.add('hidden');
    })
})