$(window).on("load", function () {

   // Preload

   $("#preload").fadeOut(500);

});


jQuery(document).ready(function(){

 // Accordion  Faq
 $('.wrapper-accordion .content-accordion:first-of-type').show();
 $('.wrapper-accordion h3:first-of-type').children('.fa-solid').removeClass('fa-chevron-down').addClass('fa-chevron-up');

 var titleAccordion = $('.wrapper-accordion h3');
 var contentAccordion = $('.content-accordion');


 titleAccordion.click(function () {
     var content = $(this).next(contentAccordion);
     if (content.is(':visible')) {
         content.slideUp();
         $(this).children('.fa-solid').removeClass('fa-chevron-up').addClass('fa-chevron-down');
     } else {
         contentAccordion.slideUp();
         content.slideDown();
         titleAccordion.children('.fa-solid').removeClass('fa-chevron-up').addClass('fa-chevron-down');
         $(this).children('.fa-solid').removeClass('fa-chevron-down').addClass('fa-chevron-up');
     }

 });

  // Testimonials Owl Carousel

  $('.testimonials-carousel').owlCarousel({
    loop:true,
    margin:10,
    nav:false,
    dots: false,
    autoplay:true,
    responsive:{
        0:{
            items:1
        },
        600:{
            items:1
        },
        1000:{
            items:2
        }
    }
});

// Scroll Top Button

$('#scroll-top').click(function() {
    $('body,html').animate({
       scrollTop: 0
    }, 800);
    return false;
 });

 // Scroll Top

 $('#scroll-top').hide();
 $(window).scroll(function() {
    if ($(this).scrollTop() > 50) {
       $('#scroll-top').fadeIn();
    } else {
       $('#scroll-top').fadeOut();
    }
 });

 // Scroll Fixed Menu

 $(window).scroll(function () {
    var ScrollHeight = 50;
    if ($(this).scrollTop() >= ScrollHeight) {
       $('#header').addClass('fixed');
    } else {
       $('#header').removeClass('fixed');
    }
 });

 // Scroll Menu

 $(".menu li").on("click", "a", function (event) {
    event.preventDefault();
    var id = $(this).attr('href'),
       top = $(id).offset().top;
    $('body,html').animate({
       scrollTop: top
    }, 1500);
 });

 $("#logo, #booking, #offer a").on("click", function (event) {
    event.preventDefault();
    var id = $(this).attr('href'),
       top = $(id).offset().top;
    $('body,html').animate({
       scrollTop: top
    }, 1500);
 });

 // Mobile Menu

 $('#openmenu').click(function (event) {
   event.preventDefault();
   $('#nav').animate({
      'left': 0
   }, 800);
});

$('#closemenu').click(function (event) {
   event.preventDefault();
   $('#nav').animate({
      'left': '-320px'
   }, 800);
});

$('#nav a').on("click", function () {
   $("#nav").animate({
      'left': '-320px'
   }, 800);
});
   // Booking Ajax
  $('#booking-form').submit(function(event) {
    event.preventDefault();

    var form = $(this);
    var button = $('#sendbook');
    var result = $('.res-booking');

    var name = form.find('input[name="name"]').val().trim();
    var lastname = form.find('input[name="lastname"]').val().trim();
    var phone = form.find('input[name="phone"]').val().trim();
    var email = form.find('input[name="email"]').val().trim();
    var date = form.find('input[name="date"]').val();
    var time = form.find('input[name="time"]').val();

    if (!name || !lastname || !phone || !email || !date || !time) {
      result.html('<span class="error">All fields must be filled.</span>').fadeIn();
      return;
    }

    button.prop('disabled', true);

    $.ajax({
      url: 'booking.php',
      type: 'POST',
      data: {
        name: name,
        lastname: lastname,
        phone: phone,
        email: email,
        date: date,
        time: time
      },
      dataType: 'json',

      success: function(response) {

        if (response.status === 'success') {

          result.html('<span class="send">' + response.message + '</span>').fadeIn();

          form[0].reset();

        } else {

          result.html('<span class="error">' + response.message + '</span>').fadeIn();

        }
      },

      error: function() {
        result.html('<span class="error">Something went wrong. Please try again.</span>').fadeIn();
      },

      complete: function() {
        button.prop('disabled', false);
      }
    });
  });

  // Hide message when user changes a field
  $('#booking-form input').on('input change', function() {
    $('.res-booking').fadeOut();
  });

}); // jquery