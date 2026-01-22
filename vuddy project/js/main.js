/* 슬라이드 초기화 */
function initSlider() {
    $(".arrow").off();
    $(".dot").off();
    $("#slide").off("mouseenter mouseleave");

    let index = 0;
    const $slideWrap = $("#slide");
    const $slides = $slideWrap.find(".slides");
    const $slide = $slideWrap.find(".slide");
    const slideCount = $slide.length;

    function setSize() {
        const slideWidth = $slideWrap.width();

        $slides.css({
            width: slideCount * slideWidth + "px",
            transition: "none",
            transform: `translateX(-${index * slideWidth}px)`
        });

        $slide.css({
            width: slideWidth + "px"
        });
    }

    /* 도트 생성 */
    $(".dots").empty();
    for (let i = 0; i < slideCount; i++) {
        $(".dots").append(`<span class="dot ${i === 0 ? "active" : ""}"></span>`);
    }
    const $dots = $(".dot");

    function moveSlide(i) {
        const slideWidth = $slideWrap.width();
        $slides.css({
            transform: `translateX(-${i * slideWidth}px)`,
            transition: "0.55s ease"
        });
        $dots.removeClass("active").eq(i).addClass("active");
    }

    /* 화살표 */
    $(".arrow.right").on("click", function () {
        index = (index + 1) % slideCount;
        moveSlide(index);
    });

    $(".arrow.left").on("click", function () {
        index = (index - 1 + slideCount) % slideCount;
        moveSlide(index);
    });

    /* 도트 클릭 */
    $dots.on("click", function () {
        index = $(this).index();
        moveSlide(index);
    });

    /* 자동 슬라이드 */
    let autoSlide = setInterval(() => {
        index = (index + 1) % slideCount;
        moveSlide(index);
    }, 3000);

    $slideWrap.on("mouseenter", () => clearInterval(autoSlide));
    $slideWrap.on("mouseleave", () => {
        autoSlide = setInterval(() => {
            index = (index + 1) % slideCount;
            moveSlide(index);
        }, 3000);
    });

    setSize();
    moveSlide(0);

    $(window).on("resize", setSize);
}

$(window).on("load", initSlider);

/* 모바일 슬라이드 스와이프 */
(function () {
    let startX = 0;
    let endX = 0;
    const threshold = 50;
    const slide = document.getElementById("slide");

    if (!slide) return;

    slide.addEventListener("touchstart", function (e) {
        startX = e.touches[0].clientX;
    }, { passive: true });

    slide.addEventListener("touchend", function (e) {
        endX = e.changedTouches[0].clientX;
        handleSwipe();
    });

    function handleSwipe() {
        if (Math.abs(startX - endX) < threshold) return;

        if (startX > endX) {
            $(".arrow.right").trigger("click");
        } else {
            $(".arrow.left").trigger("click");
        }
    }
})();

/* 퀵메뉴 초기 위치 */
window.addEventListener('load', function() {
    const quickMenus = document.querySelectorAll('.quick-menu');
    quickMenus.forEach(menu => {
        menu.scrollLeft = 0;
    });
});

/* scrollTop 버튼 */
$(function () {
    $("#scrollTopBtn").hide();

    $(window).scroll(function () {
        if ($(this).scrollTop() > 200) {
            $("#scrollTopBtn").fadeIn();
        } else {
            $("#scrollTopBtn").fadeOut();
        }
    });

    $("#scrollTopBtn").click(function () {
        $("html, body").animate({ scrollTop: 0 }, 400);
    });
});

/* 이벤트 팝업 */
$(function () {
    const hideFlag = localStorage.getItem("hideEventPopup") === "true";
    const expire = localStorage.getItem("hideEventPopupExpire");

    if (expire && Date.now() > expire) {
        localStorage.removeItem("hideEventPopup");
        localStorage.removeItem("hideEventPopupExpire");
    }

    if (!hideFlag) {
        $("#eventPopup").fadeIn(200);
    }

    $(".close-popup").click(function () {
        $("#eventPopup").fadeOut(200);
    });

    $(".hide-today").click(function () {
        const end = new Date();
        end.setHours(23, 59, 59, 999);

        localStorage.setItem("hideEventPopup", "true");
        localStorage.setItem("hideEventPopupExpire", end.getTime());

        $("#eventPopup").fadeOut(200);
    });
});

/* 모바일 햄버거 메뉴 */
$(function () {
    const $menu = $(".mobile-side-menu");
    const $bg = $(".mobile-menu-bg");
    const $body = $("body");

    /* 메뉴 열기/닫기 */
    $(".mobile-menu-btn").on("click", function () {
        $menu.toggleClass("open");
        $bg.toggleClass("show");
        $body.toggleClass("menu-open");
    });

    /* 배경 클릭 시 닫기 */
    $bg.on("click", function () {
        $menu.removeClass("open");
        $bg.removeClass("show");
        $body.removeClass("menu-open");
    });

    /* 아코디언 서브메뉴 */
    $(".mobile-side-menu .has-sub > a").on("click", function (e) {
        e.preventDefault();
        const $li = $(this).parent();
        $li.toggleClass("open");
        $li.children(".sub").stop(true, true).slideToggle(180);
    });
});