$(document).ready(function() {
  $(".tower-link").click(function(e){
    e.preventDefault(); // 링크 기본동작 막기
    var target = $(this).attr("href");

    // 페이지 전환
    $(".tower-page").hide();
    $(target).fadeIn();

    // 메뉴 active 처리
    $(".tower-link").removeClass("on");
    $(this).addClass("on");
  });
});
// 스크롤 버튼 보이기/숨기기
$(window).scroll(function() {
  if ($(this).scrollTop() > 300) {
    $('#scrollTopBtn').fadeIn();
  } else {
    $('#scrollTopBtn').fadeOut();
  }
});

// 버튼 클릭 시 스크롤 위로 이동
$('#scrollTopBtn').click(function(e) {
  e.preventDefault();
  $('html, body').animate({ scrollTop: 0 }, 600, 'easeInOutQuad');
});

