$(document).ready(function() {
    // 페이지 로드 시 기본 탭(popular)의 개수 표시
    updateCreatorCount("popular");

    // 정렬 탭 클릭
    $(".sort-tabs li").on("click", function() {
        $(".sort-tabs li").removeClass("on");
        $(this).addClass("on");

        const target = $(this).data("list");
        $(".creator-list").removeClass("on");
        $("#" + target).addClass("on");

        updateCreatorCount(target);
    });

    // ScrollTop 버튼
    const $scrollBtn = $("#scrollTopBtn");
    $scrollBtn.hide();

    $scrollBtn.on("click", function() {
        $("html, body").animate({ scrollTop: 0 }, 400);
    });

    $(window).on("scroll", function() {
        if ($(this).scrollTop() > 200) {
            $scrollBtn.fadeIn();
        } else {
            $scrollBtn.fadeOut();
        }
    });

    // 모바일 햄버거 메뉴
    const $menu = $(".mobile-side-menu");
    const $bg = $(".mobile-menu-bg");
    const $body = $("body");

    $(".mobile-menu-btn").on("click", function() {
        $menu.toggleClass("open");
        $bg.toggleClass("show");
        $body.toggleClass("menu-open");
    });

    $bg.on("click", function() {
        $menu.removeClass("open");
        $bg.removeClass("show");
        $body.removeClass("menu-open");
    });

    // 아코디언 메뉴
    $(".mobile-side-menu .has-sub > a").on("click", function(e) {
        e.preventDefault();
        const $li = $(this).parent();
        $li.toggleClass("open");
        $li.children(".sub").stop(true, true).slideToggle(180);
    });
});

// 크리에이터 카운트 업데이트 함수
function updateCreatorCount(listId) {
    const count = $("#" + listId + " .creator-card").length;
    $(".creator-count").text(`총 ${count}명의 크리에이터`);
}