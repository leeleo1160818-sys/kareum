$(function () {
    var swiper = new Swiper(".main-visual", {
        pagination: {
            el: ".swiper-pagination",
            type: "fraction",
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },

    });


    /* 2번 슬라이드 */
var swiper = new Swiper(".villageview", {
  watchSlidesProgress: true,

  slidesPerView: 4,
  spaceBetween: 24,
  loop: true,

  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },

  breakpoints: {
    0: {              // 모바일
      slidesPerView: 1,
      spaceBetween: 12,
      loop: false,
    },
    768: {            // 태블릿
      slidesPerView: 2,
      spaceBetween: 16,
      loop: false,
    },
    1024: {           // PC
      slidesPerView: 4,
      spaceBetween: 24,
      loop: true,
    },
  },
});

    /* 3번 슬라이드 */
    var swiper = new Swiper(".sigview", {
        spaceBetween: 30,
        centeredSlides: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });

    /* 4번 슬라이드 */
var swiper = new Swiper(".masterview", {
  watchSlidesProgress: true,

  slidesPerView: 4.5,
  spaceBetween: 24,

  breakpoints: {
    0: {              // 모바일
      slidesPerView: 1,
      spaceBetween: 12,
    },
    430: {            // 작은 모바일
      slidesPerView: 1, // 다음 카드 살짝
      spaceBetween: 12,
    },
    768: {            // 태블릿
      slidesPerView: 2,
      spaceBetween: 16,
    },
    1024: {           // PC
      slidesPerView: 4.5,
      spaceBetween: 24,
    },
  },
});

    

    /* 5번 슬라이드 */
var swiper = new Swiper(".view", {
  slidesPerView: 5,
  spaceBetween: 20,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },

  breakpoints: {
    0: {              // 모바일
      slidesPerView: 1,
      spaceBetween: 12,
    },
    430: {
      slidesPerView: 1,
      spaceBetween: 12,
    },
    768: {            // 태블릿
      slidesPerView: 2,
      spaceBetween: 16,
    },
    1024: {           // PC
      slidesPerView: 5,
      spaceBetween: 20,
    },
  },
});

    //header-카름스테이영역
    /*  /$('.stay').on('click', function () {
     $('.header-stay').slideToggle()
                 })
     //header-빌리지영역
     $('.village').on('click', function () {
         $('.header-village').slideToggle()
     })
     //header-여행영역
     $('.tour').on('click', function () {
         $('.header-tour').slideToggle()
     }) */


    /* 테스트 */
    // 전부 닫기 + 하나만 열기 (겹침 방지)
    $('.stay').mouseenter(function () {
        $('.header-stay, .header-village, .header-tour').stop().slideUp();
        $('.header-stay').stop().slideDown();
    });

    $('.village').mouseenter(function () {
        $('.header-stay, .header-village, .header-tour').stop().slideUp();
        $('.header-village').stop().slideDown();
    });

    $('.tour').mouseenter(function () {
        $('.header-stay, .header-village, .header-tour').stop().slideUp();
        $('.header-tour').stop().slideDown();
    });

    // 헤더를 벗어나면 전부 닫기
    $('header').mouseleave(function () {
        $('.header-stay, .header-village, .header-tour').stop().slideUp();
    });

    });

           //모바일 버튼 동작
        $('.btn-mobile').on('click', function() {
            $('.gnb').slideToggle();
        })

    /* AOS 실행 */
    AOS.init({
    once: true,
    offset: 100,
    duration: 800
    });


/* 인트로 메인 스와이프 */
var swiper = new Swiper('.intro-view', {
  effect: 'fade',
  fadeEffect: {
    crossFade: true,
  },

  loop: true,

  autoplay: {
    delay: 2500,          // 3초마다 전환
    disableOnInteraction: false,
  },

  speed: 1000,            // 디졸브 전환 속도 (1초)
  allowTouchMove: false, // 자동 재생만 사용할 때
});


/*빌리지 스와이프 */
var swiper = new Swiper('.village01-view', {
  slidesPerView: 2.3,          
  spaceBetween: 300,           
  allowTouchMove: true,        
  speed: 600,                  
});

 var swiper = new Swiper('.village-pepople-view', {
        watchSlidesProgress: true,
        slidesPerView: 5,

    });

/* 시그 슬라이더1  */

var swiper = new Swiper('.sig-slide', {
    slidesPerView: 3.5,        // 한 화면에 3장
    spaceBetween: 50,        // 슬라이드 간격


    // 마우스 드래그
    simulateTouch: true,
    touchRatio: 1,

  });

var swiper = new Swiper('.homestay-slide', {
    slidesPerView: 3,        // 한 화면에 3장
    spaceBetween: 200,        // 슬라이드 간격

    // 마우스 드래그
    simulateTouch: true,
    touchRatio: 1,

  });

  /* 투어 스와이프 */
    var swiper = new Swiper('.tour-slide', {
    effect: 'fade',                 // 디졸브
    fadeEffect: {
      crossFade: true
    },
    slidesPerView: 1,
    loop: true,
    speed: 1000,

    autoplay: {
      delay: 3000,                  // 3초마다 자동
      disableOnInteraction: false,  // 마우스로 움직여도 계속
    },

    allowTouchMove: true,           // 마우스 드래그
  });

  /* 초이스슬라이드 */

    var swiper = new Swiper(".choice-slide", {
        slidesPerView: 4,
        spaceBetween: 20,
    
    });