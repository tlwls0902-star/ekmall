$(function () {
  //btmmenu에 마우스 올렸을 때 할 일
  $('.btmmenu').mouseenter(function () {
    //nav 내려오기
    $('.btmmenu').stop().animate({
      height: '319px'
    }, 300)
    $('.hmenu').addClass('on')
  })

  $('.btmmenu').mouseleave(function () {
    $('.btmmenu').stop().animate({
      height: '58px'
    }, 300)
    $('.hmenu').removeClass('on')
  })

  $('.hamburger').click(function () {
    $('.btmmenu').toggleClass('on')
    $('.btmmenu nav>ul ul').toggleClass('on')
  })
  //윈도우 스크롤 해서 내렸을 때
  let menuof = $('.btmmenu').offset().top
  $(window).scroll(function () {
    //btmmenu가 붙어야 함 탑에
    if ($(window).scrollTop() >= menuof) {
      $('.btmmenu').addClass('fix')
    } else {
      $('.btmmenu').removeClass('fix')
    }
  })
  // 서치 버튼을 클릭했을 때
  // search-section이 슬라이드 다운
 $('.topmenu .search').click(function(){
  $('.search-section').slideToggle()
 })
})