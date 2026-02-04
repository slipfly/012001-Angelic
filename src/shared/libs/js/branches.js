/*!
 * swipe navigation
 */
let isSwipable = false;
let currentSwipable = 0;
let maxSwipable = 0;

function swipeLeftAnim(num1, num2) {
    const tl = gsap.timeline();

    tl.to(`#swipe-${num1}`, {
        x: -400,
        display: 'none',
        opacity: 0,
    }).fromTo(`#swipe-${num2}`, {
        x: 400,
        display: 'none',
        opacity: 0,
    }, {
        x: 0,
        display: 'block',
        opacity: 1,
    });
}

function swipeRightAnim(num1, num2) {
    const tl = gsap.timeline();

    tl.to(`#swipe-${num1}`, {
        x: 400,
        display: 'none',
        opacity: 0,
    }).fromTo(`#swipe-${num2}`, {
        x: -400,
        display: 'none',
        opacity: 0,
    }, {
        x: 0,
        display: 'block',
        opacity: 1,
    });
}

document.addEventListener('DOMContentLoaded', function () {
    const main = document.getElementsByTagName('main')[0]

    const swipeSlide = document.querySelector('.swipe')
    const swipeLeft = document.querySelector('.swipeLeft')
    const swipeRight = document.querySelector('.swipeRight')

    if (swipeSlide) {
        let swipe = new Hammer.Manager(swipeSlide)
        swipe.add(new Hammer.Swipe({ direction: Hammer.DIRECTION_HORIZONTAL }))
        if (swipeLeft) {
            swipe.on('swipeleft', () => {
                if (!isSwipable || currentSwipable === maxSwipable) {
                    nav.goToSlideName(nextSlide)
                } else {
                    console.log(isSwipable);
                    swipeLeftAnim(currentSwipable, currentSwipable + 1);
                    currentSwipable += 1;
                }
            })
        }
        if (swipeRight) {
            swipe.on('swiperight', () => {
                if (!isSwipable || currentSwipable === 0) {
                    nav.goToSlideName(previousSlide)
                } else {
                    swipeRightAnim(currentSwipable, currentSwipable - 1);
                    currentSwipable -= 1;
                }
            })
        }

    }
})
