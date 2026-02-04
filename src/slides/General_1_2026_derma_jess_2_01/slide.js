const previousSlide = 'General_1_2026_derma_jess_1_01'
const nextSlide = 'General_1_2026_derma_jess_2_02'

linksContent = [
    'КОК – комбинированный оральный контрацептив',
    '1.Sasane S. A. et al. Process for preparation of estradiol valerate and a novel crystalline form a of estradiol divalerate : заяв. пат. 13883593 США. – 2013.',
    '2. E. G. J. C. Warmerdam, M. Visser, H. J. T. Coelingh Bennink & M. Groen (2008) A new route of synthesis of estetrol, Climacteric, 11:sup1, 59-63, DOI: 10.1080/13697130802054078',
]

getLinksContent(linksContent);

const logoJess = document.querySelector('.logo-jess');
logoJess.classList.add('dark');

interfaceBtns.forEach(btn => {
    btn.classList.add('dark');
});