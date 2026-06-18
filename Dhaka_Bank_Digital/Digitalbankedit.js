const serviceTrack = document.getElementById("serviceTrack");
    const cards = document.querySelectorAll(".service-card");
    const dotsContainer = document.getElementById("sliderDots");

    let currentIndex = 0;
    let autoSlide;

    function getCardsPerView() {
        if (window.innerWidth <= 620) {
            return 1;
        }

        if (window.innerWidth <= 960) {
            return 2;
        }

        return 3;
    }

    function getMaxIndex() {
        return cards.length - getCardsPerView();
    }

    function getGapValue() {
        const trackStyle = window.getComputedStyle(serviceTrack);
        return parseInt(trackStyle.columnGap) || 22;
    }

    function createDots() {
        dotsContainer.innerHTML = "";

        const totalDots = getMaxIndex() + 1;

        for (let i = 0; i < totalDots; i++) {
            const dot = document.createElement("button");

            if (i === currentIndex) {
                dot.classList.add("active");
            }

            dot.addEventListener("click", function () {
                currentIndex = i;
                updateSlider();
                restartAutoSlide();
            });

            dotsContainer.appendChild(dot);
        }
    }

    function updateSlider() {
        const cardWidth = cards[0].offsetWidth;
        const gap = getGapValue();
        const moveAmount = currentIndex * (cardWidth + gap);

        serviceTrack.style.transform = `translateX(-${moveAmount}px)`;

        const dots = dotsContainer.querySelectorAll("button");

        dots.forEach(function (dot, index) {
            dot.classList.toggle("active", index === currentIndex);
        });
    }

    function moveSlide(direction) {
        currentIndex = currentIndex + direction;

        if (currentIndex < 0) {
            currentIndex = getMaxIndex();
        }

        if (currentIndex > getMaxIndex()) {
            currentIndex = 0;
        }

        updateSlider();
        restartAutoSlide();
    }

    function startAutoSlide() {
        autoSlide = setInterval(function () {
            moveSlide(1);
        }, 3000);
    }

    function restartAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    window.addEventListener("resize", function () {
        if (currentIndex > getMaxIndex()) {
            currentIndex = getMaxIndex();
        }

        createDots();
        updateSlider();
    });

    serviceTrack.addEventListener("mouseenter", function () {
        clearInterval(autoSlide);
    });

    serviceTrack.addEventListener("mouseleave", function () {
        startAutoSlide();
    });

    createDots();
    updateSlider();
    startAutoSlide();