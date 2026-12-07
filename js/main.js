$(document).ready(function () {

    // Burger menu
    $('.menu-toggle').on('click', function () {

        $('.main-menu').toggleClass('show');

        const isOpen = $('.main-menu').hasClass('show');

        $(this).attr('aria-expanded', isOpen);
    });


    // Language switcher
    $('.lang-wrapper a').on('click', function (event) {

        event.preventDefault();

        $('.lang-wrapper a').removeClass('is-active');

        $(this).addClass('is-active');
    });


    // Slick slider
    const $slickElement = $('#news .news-cards');

    $slickElement.not('.slick-initialized').slick({

        slidesToShow: 4,

        slidesToScroll: 1,

        infinite: true,

        speed: 500,

        dots: true,

        arrows: true,

        autoplay: true,

        autoplaySpeed: 3000,

        centerMode: true,

        centerPadding: '0',

        variableWidth: false,

        fade: false,

        cssEase: 'ease-in-out',

        responsive: [

            {
                breakpoint: 1200,

                settings: {
                    slidesToShow: 4
                }
            },

            {
                breakpoint: 992,

                settings: {
                    slidesToShow: 2
                }
            },

            {
                breakpoint: 576,

                settings: {
                    slidesToShow: 1
                }
            }

        ]

    });

});