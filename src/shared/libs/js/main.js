/*!
 * Main
 * 
 * @author: Dina Kayumova
 */

HOME_SLIDE = 'General_1_2026_main' // Поменять

const getSelector = (node, attr, initSelector) =>
    node.getAttribute(attr) ? '#' + node.getAttribute(attr) : initSelector

const setAppearAnimation = (
    openNodeList,
    closeNodeList,
    dataAttr,
    initSelector,
    duration = 0.3
) => {
    if (openNodeList.length) {
        openNodeList.forEach(nodeEl => {
            nodeEl.onclick = () => {
                closeNodeList.forEach(node => {
                    node.click();
                })
                setTimeout(() => {
                    gsap.to(
                        getSelector(nodeEl, dataAttr, initSelector),
                        duration,
                        {
                            display: 'flex',
                            autoAlpha: 1,
                        }
                    )
                }, 0)
                nodeEl.getAttribute('data-close-id') &&
                    gsap.to(
                        '#' + nodeEl.getAttribute('data-close-id'),
                        duration,
                        {
                            display: 'none',
                            autoAlpha: 0
                        }
                    )
            }
        })
    }
    if (closeNodeList.length) {
        closeNodeList.forEach(nodeEl => {
            nodeEl.onclick = () => {
                gsap.to(getSelector(nodeEl, dataAttr, initSelector), duration, {
                    display: 'none',
                    autoAlpha: 0,
                })
            }
        })
    }
}

const setChangeAnimation = (evt, objects) => {
    const sel = '#' + evt.target.dataset.open;

    const out = [...objects].filter(obj => '#' + obj.id !== sel);

    const viewTl = gsap.timeline();

    viewTl.to(out, .2, {
        display: 'none',
        opacity: 0
    }).to(sel, .2, {
        display: 'block',
        opacity: 1
    }, 0);
}

const changeLink = (counter) => {
    const linkImg = document.querySelector('.links__image')
    linkImg.src = `./images/${document.title}/links-${counter}.png`
}

// View

const openViewBtns = document.querySelectorAll('.open-view');
const views = document.querySelectorAll('.view');

openViewBtns.forEach(btn => btn.addEventListener('click', (evt) => {
    setChangeAnimation(evt, views)
}))

// PopUp
const popupOpenBtns = document.querySelectorAll('.popup__open-btn')
const popupCloseBtns = document.querySelectorAll('.popup__close-btn')
setAppearAnimation(popupOpenBtns, popupCloseBtns, 'data-popup-id', '.popup')

const blackouts = document.querySelectorAll('.blackout');
const popupTl = gsap.timeline({ paused: true });
if (blackouts.length > 0) {
    popupTl.to('.blackout', {
        display: 'block',
        opacity: 1
    });

    blackouts.forEach(item => item.addEventListener('click', () => {
        popupTl.reverse();

        popupCloseBtns.forEach(btn => btn.click())
    }))

    popupCloseBtns.forEach(btn => btn.addEventListener('click', () => {
        popupTl.reverse();
    }))
}

popupOpenBtns.forEach(btn => btn.addEventListener('click', () => {
    popupTl.play();
}))



// InnerView
const viewOpenBtns = document.querySelectorAll('.inner-view__open-btn')
const viewCloseBtns = document.querySelectorAll('.inner-view__close-btn')
setAppearAnimation(
    viewOpenBtns,
    viewCloseBtns,
    'data-view-id',
    '.inner-view',
    0.5
)

// Button 'ССЫЛКИ'
const linksOpenBtn = document.querySelector('.links__open-btn')
const linksCloseBtn = document.querySelector('.links')
const linksContentBox = document.querySelector('.links__content');
const linkTl = gsap.timeline({ paused: true })
let isLinkOpen = false;

function getLinksContent (source) {
    source.forEach(item => {
        const newP = `<p>${item}</p>`;
        linksContentBox.innerHTML += newP;
    });
}

if (linksCloseBtn) {
    linkTl.to('.links, .links__content', 0.3, {
        opacity: 1, display: 'flex',
        y: 0
    })

    linksOpenBtn.onclick = () => {

        if (isLinkOpen) {
            linkTl.reverse();
        } else {
            linkTl.play();
        }

        isLinkOpen = !isLinkOpen;
    }
    linksCloseBtn.onclick = () => {
        popupCloseBtns.forEach(btn => {
            btn.click();
        });
        linkTl.reverse();

        isLinkOpen = !isLinkOpen;
    }
}

//nav

let nav;

function addNewPoint(slide) {
    console.log(`added new point: ${slide}`);
    if (localStorage.getItem('path') !== '' &&
        localStorage.getItem('path') !== null &&
        localStorage.getItem('path') !== undefined) {
        const path = localStorage.getItem('path').includes(',') ?
            localStorage.getItem('path').split(',') : Array(localStorage.getItem('path'));
        path.push(slide);
        localStorage.setItem('path', path);
    } else {
        localStorage.setItem('path', slide);
    }
}

/**
 *
 * @param {string} slideName -  Vault_External_Id_vod__c field || Media_File_Name_vod__c
 * @param {string} presentation - Presentation_Id_vod__c || ''. дефолитм на пустую строку, так навигируем внутри текущей презентации
 */

function getLastPoint() {
    const path = localStorage.getItem('path').split(',');
    const lastPoint = String(path.splice(-1));
    localStorage.setItem('path', path);
    console.log(`return to ${lastPoint}`);
    return lastPoint;
}

const viewerScripts = {
    goToSlideName: (slideName) => {
        window.location.href = `../${slideName}/index.html`;
    },
    goToSlideNameAndRemember: (slideName) => {
        addNewPoint(document.title);
        console.log(`go to ${slideName}`);
        viewerScripts.goToSlideName(slideName);
    }
}

window.onload = () => {
    nav = viewerScripts;
}

const homeIcon = document.querySelector('.logo-bayer')
const logos = document.querySelectorAll('.logo');

if (document.title === HOME_SLIDE) {
    localStorage.removeItem('path');
}

if (homeIcon) {
    homeIcon.addEventListener('click', () => nav.goToSlideName(HOME_SLIDE))
}

if (logos.length > 0) {
    logos.forEach(logo =>
        logo.addEventListener('click', () => nav.goToSlideName(HOME_SLIDE)))
}

const backBtn = document.querySelector('.back-btn');
if (backBtn) {
    backBtn.addEventListener('click', () => {
        nav.goToSlideName(getLastPoint())
    });
}

// video

const videoOpenBtn = document.querySelector('.header__video');
const videoCloseBtn = document.querySelector('.video__container');
const video = document.querySelector('video');


if (videoOpenBtn) {
    const videoTl = gsap.timeline({paused: true});

    videoTl.to('.blur, .video__container', {
        display: 'flex',
        opacity: 1
    });

    videoOpenBtn.addEventListener('click', () => {
        videoTl.play();
        video.load();
        video.play();
    });

    videoCloseBtn.addEventListener('click', () => {
        video.pause();
        videoTl.reverse();
    });
}

// interface color
const interfaceBtns = document.querySelectorAll('.colored');

// change interface color

const currentBrand = document.title.split('_')[4];

const InterfaceElements = {
    rightPanel: ['burger', 'nextslide', 'prevslide'],
    bottomPanel: ['logo-bayer', 'links__open-btn', 'yarina', 'libido', 'antiandro'],
    brandLogo: `logo-${currentBrand}`
}

const InterfaceColor = {
    darkBrown: 'dark-brown',
    blue: 'blue',
    purple: 'purple',
}

function changeInterfaceColor(element, color) {
    console.log(element);
    

    if (Array.isArray(element)) {

        element.forEach(el => {
            if (Array.isArray(el)) {
                el.forEach(cl => {
                    const el = document.querySelector(`.${cl}`);

                    if (!el) return;

                    el.classList.add(color);
                })
            } else {
                const elBox = document.querySelector(`.${el}`);

                if (!elBox) return;

                elBox.classList.add(color);
            }
        })
    } else {
        const el = document.querySelector(`.${element}`);
        el.classList.add(color);
    }
}

//jess links

const slideName = document.title;

if (slideName.includes('jess')) {
    const linksContent = document.querySelector('.links__content');
    linksContent.classList.add('links-jess');
}