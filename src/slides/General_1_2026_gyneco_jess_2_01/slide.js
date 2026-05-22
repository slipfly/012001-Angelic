const previousSlide = 'General_1_2026_gyneco_jess_1_06'
const nextSlide = 'General_1_2026_gyneco_jess_2_02'

linksContent = [
    'ГСПГ - глобулин, связывающий половые гормоны;<br>ДГЭА-С - дегидроэпиандростерона сульфат;<br>ИСА - индекс свободных андрогенов.',
    '1. Bagatin E. et al. Adult female acne: a guide to clinical practice // Anais brasileiros de dermatologia. – 2019. – Т. 94. – №. 01. – С. 62-75.',
    '2. Mengeaud, V., Carballido, F., Doat, G., Coutinho, A., & Bagatin, E. (2024). Unveiling the Nuances of Adult Female Acne: A Comprehensive Exploration of Epidemiology, Treatment Modalities, Dermocosmetics, and the Menopausal Influence. International Journal of Women\'s Health, 16, 663 - 678. https://doi.org/10.2147/ijwh.s431523.'
]

getLinksContent(linksContent);

const rightPanel = document.querySelector('.right-panel');

viewOpenBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.add('hidden');
    });
})

viewCloseBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        rightPanel.classList.remove('hidden');
    });
})