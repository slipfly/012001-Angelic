const previousSlide = 'General_1_2026_derma_jess_3_06'
const nextSlide = 'General_1_2026_derma_jess_3_08'

linksContent = [
    'ГСПГ — глобулин, связывающий половые гормоны;<br>ИПФР-1 — инсулиноподобный фактор роста 1.',
    '1.Caprio M. et al. Antiadiopogenic effects of the mineralocorticoid receptor antagonist drospirenone: potential implications for the treatment of metabolic syndrome. Endocrinology. 2011 Jan; 152(1): 113–125.',
    '2. Sonthalia et al., Journal of Cosmetology and Trichology, 2016.',
    '3. Jerry K. L. Tan. Efficacy and safety of combined ethinyl estradiol/drospirenone oral contraceptives in the treatment of acne. Int Journal of Women’s Health. 2009; 1: 213–221.',
    '4. Rogers L. M. et al. Global folate status in women of reproductive age: a systematic review with emphasis on methodological issues. Ann N Y Acad Sci. 2018 Nov; 1431(1): 35–57.',
    '5. Carraro S., Veronese N., Bolzetta F., De Rui M., Berton L., Pizzato S., Toffanello E.D., De Ronch I., Miotto F., Coin A., Manzato E., Sergi G. Association between dietary folate intake and serum insulin-like growth factor-1 levels in healthy old women. Growth Horm IGF Res. 2013.',
    '6. Андреева Е. Н., Григорян Е. Н., Шереметьева Е. В. Влияние фолатсодержащих комбинированных оральных контрацептивов на уровень гомоцистеина у женщин с синдромом поликистозных яичников. Проблемы репродукции. 2014; (2): 27–31.',
    '7. Монахов С. А., ГИНЕКОЛОГИЯ 28 2016, ТОМ 18, №4.'
]

getLinksContent(linksContent);

const logoJess = document.querySelector('.logo-jess');
logoJess.classList.add('dark');

interfaceBtns.forEach(btn => {
    btn.classList.add('dark');
});