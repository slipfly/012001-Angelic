const previousSlide = 'General_1_2026_derma_jess_1_01'
const nextSlide = 'General_1_2026_derma_jess_3_02'

linksContent = [
    '1. American Academy of Dermatology (AAD). Guidelines of care for the management of acne vulgaris (Zaenglein et al., 2016): https://pubmed.ncbi.nlm.nih.gov/26897386/',
    '2. NICE Guideline NG198. Acne vulgaris: management (2021; актуальные обновления на странице): https://www.nice.org.uk/guidance/ng198',
    '3. European S3 Guideline for the treatment of acne (JEADV, 2016): https://onlinelibrary.wiley.com/doi/10.1111/jdv.13776',
    '4. Global Alliance to Improve Outcomes in Acne. Practical management consensus (2018): https://pubmed.ncbi.nlm.nih.gov/29431107/',
    '5. AAFP. Acne Vulgaris: Diagnosis and Treatment (обзор для клиницистов, 2019): https://www.aafp.org/pubs/afp/issues/2019/1015/p475.html'
]

getLinksContent(linksContent);

const logoJess = document.querySelector('.logo-jess');
logoJess.classList.add('dark');

interfaceBtns.forEach(btn => {
    btn.classList.add('dark');
});