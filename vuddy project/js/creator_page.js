$(document).ready(function() {
    const tabToListId = {
        notice: "notice",
        entire: "entire",
        person: "person",
        digital: "digital",
        voice: "voice"
    };

    $(".sort-tabs li").click(function () {
        $(".sort-tabs li").removeClass("on");
        $(this).addClass("on");

        const targetTab = $(this).data("list");
        const targetId = tabToListId[targetTab];

        $(".creator-list").removeClass("on");
        $("#" + targetId).addClass("on");

        // 공지/상품 개수 계산
        let count = 0;

        if (targetTab === "notice") {
            count = $("#" + targetId + " .notice-card").length;
            $(".product-count").text(`총 ${count}개의 공지사항`);
        } else {
            count = $("#" + targetId + " .goods-card").length;  // ★ 수정됨
            $(".product-count").text(`총 ${count}개의 상품`);
        }
    });

    // 초기 표시
    const firstTab = $(".sort-tabs li.on").data("list");
    const firstId = tabToListId[firstTab];

    let firstCount = 0;

    if (firstTab === "notice") {
        firstCount = $("#" + firstId + " .notice-card").length;
        $(".product-count").text(`총 ${firstCount}개의 공지사항`);
    } else {
        firstCount = $("#" + firstId + " .goods-card").length;  // ★ 수정됨
        $(".product-count").text(`총 ${firstCount}개의 상품`);
    }

    // scrollTop 버튼
    const $scrollBtn = $("#scrollTopBtn");
    $scrollBtn.hide();

    $(window).scroll(function() {
        if ($(this).scrollTop() > 200) {
            $scrollBtn.fadeIn();
        } else {
            $scrollBtn.fadeOut();
        }
    });

    $scrollBtn.click(function() {
        $("html, body").animate({ scrollTop: 0 }, 400);
    });
});

// 모바일 햄버거 메뉴
$(function () {

  const $menu = $(".mobile-side-menu");
  const $bg = $(".mobile-menu-bg");
  const $body = $("body");

  // 열기
  $(".mobile-menu-btn").on("click", function () {
    $menu.toggleClass("open");
    $bg.toggleClass("show");
    $body.toggleClass("menu-open");
  });

  // 배경 클릭 시 닫기
  $bg.on("click", function () {
    $menu.removeClass("open");
    $bg.removeClass("show");
    $body.removeClass("menu-open");
  });

  // 아코디언
  $(".mobile-side-menu .has-sub > a").on("click", function (e) {
    e.preventDefault();

    const $li = $(this).parent();
    $li.toggleClass("open");
    $li.children(".sub").stop(true, true).slideToggle(180);
  });

});

