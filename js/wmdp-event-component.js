(function () {
    'use strict';

    function initEventsCarousel() {
        var carousel = document.querySelector('.exl-events');

        if (!carousel) {
            return;
        }

        var track = carousel.querySelector('.exl-events-track');
        var dotsContainer = carousel.querySelector('.exl-events-dots');

        if (!track || !dotsContainer) {
            return;
        }

        var current = 0;
        var currentPosition = 0;
        var isAnimating = false;

        var pointerStartX = 0;
        var pointerStartPosition = 0;
        var pointerId = null;
        var isDragging = false;
        var suppressClick = false;

        function getSlides() {
            return Array.from(
                track.querySelectorAll('.exl-event-card')
            );
        }

        function buildDots() {
            var slides = getSlides();

            dotsContainer.innerHTML = '';

            slides.forEach(function (_, index) {
                var button = document.createElement('button');

                button.type = 'button';
                button.dataset.slide = index;

                button.setAttribute(
                    'aria-label',
                    'Show event ' + (index + 1)
                );

                if (index === 0) {
                    button.classList.add('active');
                }

                dotsContainer.appendChild(button);
            });
        }

        function setActiveDot() {
            dotsContainer
                .querySelectorAll('button')
                .forEach(function (button, index) {

                    var active = index === current;

                    button.classList.toggle(
                        'active',
                        active
                    );

                    if (active) {
                        button.setAttribute(
                            'aria-current',
                            'true'
                        );
                    } else {
                        button.removeAttribute(
                            'aria-current'
                        );
                    }
                });
        }

        function getStepSize() {
            var firstSlide =
                track.querySelector('.exl-event-card');

            if (!firstSlide) {
                return 0;
            }

            var gap =
                parseFloat(
                    window.getComputedStyle(track).gap
                ) || 0;

            return firstSlide.offsetWidth + gap;
        }

        function getMaxTranslate() {
            var viewportWidth =
                track.parentElement.clientWidth;

            var styles =
                window.getComputedStyle(track);

            var paddingRight =
                parseFloat(styles.paddingRight) || 0;

            return Math.max(
                0,
                track.scrollWidth -
                viewportWidth +
                paddingRight
            );
        }

        function updatePosition(animate) {

            if (animate) {
                isAnimating = true;
                track.style.transition =
                    'transform .4s ease';
            } else {
                track.style.transition = 'none';
            }

            var translate = Math.min(
                current * getStepSize(),
                getMaxTranslate()
            );

            if (
                animate &&
                Math.abs(translate - currentPosition) < 0.5
            ) {
                isAnimating = false;
                track.style.transition = 'transform .4s ease';
                return;
            }

            track.style.transform =
                'translate3d(-' +
                translate +
                'px,0,0)';
            currentPosition = translate;

            if (!animate) {
                track.offsetHeight;

                track.style.transition =
                    'transform .4s ease';
            }
        }

        function goTo(index) {

            var total = getSlides().length;

            current = Math.max(
                0,
                Math.min(index, total - 1)
            );

            setActiveDot();
            updatePosition(true);
        }

        function onTransitionEnd(event) {

            if (event.target === track) {
                isAnimating = false;
            }
        }

        function onDotClick(event) {

            var button =
                event.target.closest('button');

            if (!button) {
                return;
            }

            goTo(
                Number(button.dataset.slide)
            );
        }

        function onResize() {

            updatePosition(false);
        }

        function handlePointerDown(event) {
            if (
                window.innerWidth > 767.98 ||
                !event.isPrimary ||
                (event.pointerType === 'mouse' && event.button !== 0) ||
                isAnimating
            ) {
                return;
            }

            pointerId = event.pointerId;
            pointerStartX = event.clientX;
            pointerStartPosition = currentPosition;
            isDragging = false;

            track.setPointerCapture(pointerId);
        }

        function handlePointerMove(event) {
            if (event.pointerId !== pointerId) {
                return;
            }

            var dragDistance = pointerStartX - event.clientX;

            if (!isDragging && Math.abs(dragDistance) > 5) {
                isDragging = true;
                track.classList.add('is-dragging');
            }

            if (isDragging) {
                var position = Math.max(
                    0,
                    Math.min(
                        pointerStartPosition + dragDistance,
                        getMaxTranslate()
                    )
                );

                track.style.transition = 'none';
                track.style.transform =
                    'translate3d(-' + position + 'px,0,0)';
                currentPosition = position;
            }
        }

        function handlePointerUp(event) {
            if (event.pointerId !== pointerId) {
                return;
            }

            var dragDistance = pointerStartX - event.clientX;
            var position = Math.max(
                0,
                Math.min(
                    pointerStartPosition + dragDistance,
                    getMaxTranslate()
                )
            );
            var stepSize = getStepSize();
            var wasDragging = isDragging;

            if (wasDragging && stepSize > 0) {
                current = Math.round(position / stepSize);
                suppressClick = true;
                window.setTimeout(function () {
                    suppressClick = false;
                }, 0);
            }

            pointerId = null;
            isDragging = false;
            track.classList.remove('is-dragging');

            if (wasDragging && stepSize > 0) {
                goTo(current);
            }
        }

        function handlePointerCancel(event) {
            if (event.pointerId === pointerId) {
                handlePointerUp(event);
            }
        }

        function handleClick(event) {
            if (suppressClick) {
                event.preventDefault();
                event.stopPropagation();
                suppressClick = false;
            }
        }


        // Close event calendar menus when clicking outside.
        function handleCalendarOutsideClick(event) {
            var calendars = document.querySelectorAll(
                '.exl-event-calendar[open]'
            );

            calendars.forEach(function (calendar) {
                if (!calendar.contains(event.target)) {
                    calendar.removeAttribute('open');
                }
            });
        }

        document.addEventListener(
            'click',
            handleCalendarOutsideClick
        );        

        buildDots();
        setActiveDot();
        updatePosition(false);

        dotsContainer.addEventListener(
            'click',
            onDotClick
        );

        track.addEventListener(
            'transitionend',
            onTransitionEnd
        );

        track.addEventListener('pointerdown', handlePointerDown);
        track.addEventListener('pointermove', handlePointerMove);
        track.addEventListener('pointerup', handlePointerUp);
        track.addEventListener('pointercancel', handlePointerCancel);
        track.addEventListener('click', handleClick, true);

        window.addEventListener(
            'resize',
            onResize
        );
    }

    if (
        document.readyState === 'loading'
    ) {
        document.addEventListener(
            'DOMContentLoaded',
            initEventsCarousel
        );
    } else {
        initEventsCarousel();
    }
})();