/*!
 * side menu logic
 */

const PRES_STRUCT = {
    ang: {
        derma: [5],
        gyneco: [12],
        faq: [4, 1, 3, 1, 2, 4, 1, 1],
        inst: [8],
        qa: {
            1: [4],
            2: [1],
            3: [3],
            4: [1],
            5: [2],
            6: [4],
            7: [1],
            8: [1],
        }
    },
    'kly-endo': {
        gyneco: [12],
        faq: [1, 2, 8, 11, 8, 1, 7, 3, 13, 1],
        inst: [8]
    },
    'kly-omk': {
        gyneco: [21],
        faq: [1, 2, 8, 11, 8, 1, 7, 3, 13, 1, 6],
        inst: [8]
    },
    kly: {
        qa: {
            1: [1],
            2: [2],
            3: [8],
            4: [11],
            5: [8],
            6: [14],
            7: [7],
            8: [3],
            9: [13],
            10: [1],
            11: [6]
        },
        faq: [1, 2, 8, 11, 8, 1, 7, 3, 13, 1, 6],
    },
    jess: {
        gyneco: {
            1: [1],
            2: [9],
            3: [11],
            4: [10],
            5: [10],
            6: [9],
            7: [14],
            8: [1],
            9: [3],
            10: [2],
            11: [2],
            12: [1],
            13: [1],
            14: [5],
            15: [7],
            16: [4],
            17: [3],
            18: [2],
            19: [3],
            20: [4],
            21: [4],
            22: [5],
            23: [5],
            24: [5],
        },
        derma: {
            1: [1],
            2: [10],
            3: [10],
            4: [9]
        },
        faq: [5, 1, 2, 1, 1, 3, 1, 1, 1, 1, 3, 1],
        inst: [8],
        qa: {
            1: [5],
            2: [1],
            3: [2],
            4: [1],
            5: [1],
            6: [3],
            7: [1],
            8: [1],
            9: [1],
            10: [1],
            11: [3],
        }
    },
    yar: {
        gyneco: {
            1: [1],
            2: [10],
            3: [8],
            4: [11],
            5: [1]
        }
    },
    yarplus: {
        gyneco: [1]
    },
    libido: {
        gyneco: [3]
    },
    antiandro: {
        gyneco: [1]
    }
}

const CONTENT_TYPE = {
    main: 'main',
    faq: 'faq',
    instr: 'instr',
    club: 'club',
    qr: 'qr'
}

const FAQ = {
    ang: [
        'Как Анжелик® поможет улучшить эффект от косметологических  процедур',
        'Какие жалобы обсуждают?',
        'Важность коррекции относительной гиперандрогении в постменопаузе',
        'Нежелательные реакции при приеме Анжелик®',
        'Алгоритм перехода с КОК на МГТ',
        'Исследования',
        'Шкала STRAW',
    ],
    jess: [
        'На фоне применения КОК возможна пигментация, а значит, лучше избегать их назначения',
        'Разводящий слайд',
        'Важность добавления в КОК метафолина',
        'Свойства гестагенов',
        'Метаболическая нейтральность Джес® Плюс',
        'Безопасность: риск ВТЭ',
        'Возможность перехода с Ярина® Плюс на Джес® Плюс после аборта',
        'Преимущества Ярина® Плюс после аборта, индекс утеротропности',
        'Контроль цикла',
        'Снижение риска дисплазии шейки матки',
        'Либидо при приеме КОК',
    ],
    kly: [
        'Разводящий слайд',
        'Влияние Э2В на органы-мишени',
        'Влияние на параметры метаболизма, АД, ЧСС и массу тела',
        'Факты о КОК с Е4',
        'ОМК',
        'Контроль цикла',
        'Безопасность',
        'Головная боль в БГИ',
        'Реальная клиническая практика',
        'Шкала STRAW',
        'Мирена vs Донасерт',
    ],
}

const isCurrentPlace = localStorage.getItem('currentPlace') != undefined;
console.log('[CHECKING] currentPlace:', isCurrentPlace);

const CurrentPlace = {
    get: () => {
        return JSON.parse(localStorage.getItem('currentPlace'));
    },
    set: (value) => {
        localStorage.setItem('currentPlace', JSON.stringify(value));
    },
    update: () => {
        console.log('Update CurrentPlace');
        
        const title = document.title;
        const titleArray = title.split('_');
        const currentPlace = CurrentPlace.get();
        const oldPlace = {
            spec: currentPlace.spec,
            med: currentPlace.med,
            branch: currentPlace.branch,
            subbranch: currentPlace.subbranch
        }

        currentPlace.spec = titleArray[3];

        if (currentPlace.med != titleArray[4]) {
            currentPlace.med = titleArray[4];
        }

        currentPlace.branch = titleArray[5]

        if (titleArray.length > 6) {
            currentPlace.subbranch = titleArray[6];
        }

        CurrentPlace.set(currentPlace);
    }
}

if (!isCurrentPlace) {
    const currentPlace = {
        spec: '',
        med: '',
        branch: '',
        subbranch: ''
    }
    CurrentPlace.set(currentPlace);
}

const sideMenuOpenBtn = document.querySelector('.burger');
const sideMenuCloseBtn = document.querySelector('.side-menu__close-btn');

const burgerTl = gsap.timeline({ paused: true });

burgerTl.to('.side-menu__overlay', {
    display: 'block',
    opacity: 1
}).to('.side-menu__wrapper', {
    x: -322
}).to('.side-menu__close-btn', {
    opacity: 1
})

const instructionsBtn = document.querySelector('.side-menu__instructions');

function setInstructionBtn() {
    CurrentPlace.update();
    const currentPlace = CurrentPlace.get();
    if (currentPlace.med == 'ang') {
        instructionsBtn.addEventListener('click', (evt) => {
            getSideMenuContent(CONTENT_TYPE.instr);
        });
    } else if (currentPlace.med == 'jess') {
        instructionsBtn.href = '../shared/pdf/jess.pdf';
        instructionsBtn.target = '_blank';
    } else if (currentPlace.med.includes('kly')) {
        instructionsBtn.href = '../shared/pdf/qlaira.pdf';
        instructionsBtn.target = '_blank';
    }
}

sideMenuOpenBtn.addEventListener('click', () => {
    const container = document.querySelector('.side-menu__content-wrapper');
    container.innerHTML = '';
    setInstructionBtn();
    burgerTl.play();
});

sideMenuCloseBtn.addEventListener('click', () => {
    burgerTl.reverse();
});

function getSideMenuContent(contentType, index) {
    console.log('get content ', contentType, index);
    CurrentPlace.update()
    const currentPlace = CurrentPlace.get();
    console.log(currentPlace);
    
    const container = document.querySelector('.side-menu__content-wrapper');
    let branchLength;
    let slideName;
    const refBranches = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23];

    if (contentType == CONTENT_TYPE.main && 
        currentPlace.med === 'jess' && 
        currentPlace.spec === 'gyneco' &&
        refBranches.includes(Number(currentPlace.branch))) {
        console.log('LOG', contentType, currentPlace.med, currentPlace.branch);
        
        refBranches.forEach(branch => {
            branchLength = PRES_STRUCT[currentPlace.med][currentPlace.spec][branch][0]
            for (let i = 1; i <= branchLength; i++) {
                const newItem = document.createElement('img');
                const number = i.toString().padStart(2, '0');
                const fullName = `General_1_2026_gyneco_jess_${branch}_${number}`;
                newItem.src = `../${fullName}/thumb.png`;
                newItem.className = 'slide-menu__content-item';
                newItem.onclick = () => { nav.goToSlideName(fullName) }

                container.appendChild(newItem);
            }
        });
    } else {

        switch (contentType) {
            case CONTENT_TYPE.main:
                // let useSpec = currentPlace.spec == 'qa' ? 'faq' : currentPlace.spec;
                console.log(currentPlace.med, currentPlace.spec, currentPlace.branch);

                console.log(PRES_STRUCT[currentPlace.med][currentPlace.spec]);
                

                console.log(Array.isArray(PRES_STRUCT[currentPlace.med][currentPlace.spec]), PRES_STRUCT[currentPlace.med][currentPlace.spec][currentPlace.branch]);

                if (Array.isArray(PRES_STRUCT[currentPlace.med][currentPlace.spec])) {
                    branchLength = PRES_STRUCT[currentPlace.med][currentPlace.spec];
                    slideName = `General_1_2026_${currentPlace.spec}_${currentPlace.med}_${currentPlace.branch}`
                } else {
                    branchLength = PRES_STRUCT[currentPlace.med][currentPlace.spec][currentPlace.branch];
                    slideName = `General_1_2026_${currentPlace.spec}_${currentPlace.med}_${currentPlace.branch}`
                }

                break;

            case CONTENT_TYPE.faq:
                branchLength = PRES_STRUCT[currentPlace.med].faq[index - 1];
                if (currentPlace.med == 'kly-endo' ||
                    currentPlace.med == 'kly-omk'
                ) {
                    slideName = `General_1_2026_qa_kly_${index}`
                } else {
                    slideName = `General_1_2026_qa_${currentPlace.med}_${index}`
                }
                break;

            case CONTENT_TYPE.instr:
                branchLength = PRES_STRUCT[currentPlace.med].inst;
                slideName = `General_1_2026_${currentPlace.med}_inst`
                break;

            default:
                break;
        }
    

    container.innerHTML = '';

    for (let i = 1; i <= branchLength; i++) {
        const newItem = document.createElement('img');
        const number = i.toString().padStart(2, '0');
        const fullName = `${slideName}_${number}`;
        newItem.src = `../${fullName}/thumb.png`;
        newItem.className = 'slide-menu__content-item';
        newItem.onclick = () => { nav.goToSlideName(fullName) }

        container.appendChild(newItem);
    }
}
}


const faqBtn = document.getElementById('faq-btn');
const sideMenuItemsList = document.getElementById('items-list');
let contentHeight;

if (faqBtn) {
    faqBtn.addEventListener('click', () => {
        CurrentPlace.update();
        const currentPlace = CurrentPlace.get()
        console.log(currentPlace);


        let medFaq;

        for (const key of Object.keys(FAQ)) {
            if (currentPlace.med.includes(key)) {
                medFaq = FAQ[key];
            }
        }

        if (currentPlace.med == 'kly-endo') {
            medFaq.splice(medFaq.length - 2, 1);
        }

        if (currentPlace.med == 'ang' && currentPlace.spec == 'derma') {
            medFaq.splice(-1, 1);
        }

        const questArray = [];

        medFaq.forEach((question, index) => {
            const newItem = document.createElement('div');
            newItem.className = 'side-menu__submenu'
            newItem.dataset.qaBranch = index + 1;
            question.replace('®', '<sup>®</sup>');
            newItem.innerHTML = question;
            newItem.onclick = () => { getSideMenuContent(CONTENT_TYPE.faq, index + 1) }

            questArray.push(newItem);
        });

        document.querySelectorAll('.side-menu__submenu').forEach(item => item.remove());

        questArray.reverse().forEach(item => {
            sideMenuItemsList.insertBefore(item, faqBtn.nextSibling);
        });
        
        contentHeight = sideMenuItemsList.offsetHeight;
        const maxOffset = -(contentHeight - 600);
        console.log(contentHeight, maxOffset);
        

        const scrollWrapper = document.querySelector('.side-menu__scroll-wrapper');
        const scrollBar = document.getElementById('scroll');
        let contentY = 0;

        scrollWrapper.addEventListener('wheel', (evt) => {
            const offset = evt.deltaY / 10;

            if ((contentY + offset) >= maxOffset) {
                contentY = maxOffset;
            } else if ((contentY + offset) <= 0) {
                contentY = 0;
            } else {
                contentY += offset;
            }
            gsap.to('#items-list', {
                y: contentY
            })
        });

        Draggable.create("#items-list", {
            type: "y",
            bounds: {
                minX: 0,
                maxX: 0,
                minY: maxOffset,
                maxY: 0,
            },
            inertia: false,
            onDrag: function () {
                let maxDragOffset = 72;
                let dragOffset = (this.y / maxOffset) * maxDragOffset;
                TweenLite.set(scrollBar, { y: dragOffset });
            },
        });
    });
}

const mainBtn = document.querySelector('.side-menu__main');

mainBtn.addEventListener('click', () => {
    getSideMenuContent(CONTENT_TYPE.main);
});

const gclubBtn = document.querySelector('.side-menu__club');

gclubBtn.addEventListener('click', () => {
    nav.goToSlideName('General_1_2026_gclub_01');
});

const qrcodesBtn = document.querySelector('.side-menu__qrcodes');

qrcodesBtn.addEventListener('click', () => {
    nav.goToSlideName('General_1_2026_qrcodes_01');
});