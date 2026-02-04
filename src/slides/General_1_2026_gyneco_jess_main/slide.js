
linksOpenBtn.classList.add('hidden')

const CURRENT_SLIDE = 'gyneco_jess_main';
const scalesValues = [];

document.addEventListener('DOMContentLoaded', function () {
    const scales = document.querySelectorAll('.scale');

    // creating scales

    scales.forEach(scale => {
        createMarks(scale);
        addScaleClickListener(scale);
    });

    function createMarks(scale) {
        for (let i = 0; i < 10; i++) {
            const mark = document.createElement('div');
            mark.className = 'mark';
            mark.dataset.index = i;
            scale.appendChild(mark);
        }
    }

    function addScaleClickListener(scale) {
        scale.addEventListener('click', function (event) {
            if (event.target.classList.contains('scale')) {
                const rect = this.getBoundingClientRect();
                const clickX = event.clientX - rect.left;
                const width = rect.width;

                const markWidth = width / 10;
                const clickedMarkIndex = Math.min(Math.floor(clickX / markWidth), 9);

                markMarksUpTo(this, clickedMarkIndex);
            }
        });
    }

    const numbers = document.querySelectorAll('.numbers');
    numbers.forEach(nums => {
        for (let i = 1; i <= 10; i++) {
            const num = document.createElement('div');
            num.className = 'num';
            num.innerText = i;
            nums.appendChild(num);
        }
    });

    // interaction processor

    function markMarksUpTo(scale, targetIndex) {
        const marks = scale.querySelectorAll('.mark');
        let markedCount = 0;

        marks.forEach(mark => {
            mark.classList.remove('marked');
        });

        for (let i = 0; i <= targetIndex; i++) {
            marks[i].classList.add('marked');
            markedCount++;
        }

        scale.dataset.marked = markedCount;
        scalesValues[scale.dataset.scale] = markedCount;

        console.log(`Scale branch ${scale.dataset.branch}: ${markedCount} marks selected`);
    }

});

// added alien code from Essential_MC_2_2025_2_jess_0001_2

const setValue = (key, value) => {
    let iframe = document.createElement('IFRAME');
    iframe.setAttribute('src', "pbe:&key=".concat(key, "&value=").concat(encodeURIComponent(value)));
    document.documentElement.appendChild(iframe);
    iframe.parentNode.removeChild(iframe);
    iframe = null;
};

const gotoBtn = document.querySelector('.gotobranch');

gotoBtn.addEventListener('click', () => {
    // supposed to gather some data ???

    const dataToSend = {
        SlideName: CURRENT_SLIDE,
        Questions: [{
            QuestionWithScore: 'Пациентка нуждается в лечении акне',
            Score: scalesValues[1]
        },
        {
            QuestionWithScore: 'Пациентка не исключает рождение детей в будущем',
            Score: scalesValues[2]
        }, {
            QuestionWithScore: 'Пациентка нуждается в лечении ПМС',
            Score: scalesValues[3]
        },]
    };
    console.log('dataToSend', dataToSend);
    setValue(CURRENT_SLIDE, JSON.stringify(dataToSend));

    // navigation

    const scales = document.querySelectorAll('.scale');
    let lowestMarked = 10;
    let lowestBranch = null;

    scales.forEach(scale => {
        const markedCount = parseInt(scale.dataset.marked) || 0;
        const branch = scale.dataset.branch;

        if (markedCount < lowestMarked) {            
            lowestMarked = markedCount;
            lowestBranch = branch;
        }
    });

    console.log(lowestMarked, lowestBranch);
    

    if (lowestMarked == 10) {
        nav.goToSlideName('General_1_2026_gyneco_jess_1_01')
    } else {
        nav.goToSlideName(`General_1_2026_gyneco_jess_${lowestBranch}_01`)
    }
});

const logoJess = document.querySelector('.logo-jess');
logoJess.classList.add('dark');

interfaceBtns.forEach(btn => {
    btn.classList.add('dark');
});