(function ($) {
    "use strict";
	
	var $window = $(window); 
	var $body = $('body'); 

	/* Preloader Effect */
	$window.on('load', function(){
		$(".preloader").fadeOut(600);
	});

	/* Sticky Header */	
	if($('.active-sticky-header').length){
		$window.on('resize', function(){
			setHeaderHeight();
		});

		function setHeaderHeight(){
	 		$("header.main-header").css("height", $('header .header-sticky').outerHeight());
		}	
	
		$window.on("scroll", function() {
			var fromTop = $(window).scrollTop();
			setHeaderHeight();
			var headerHeight = $('header .header-sticky').outerHeight();
			$("header .header-sticky").toggleClass("hide", (fromTop > headerHeight + 100));
			$("header .header-sticky").toggleClass("active", (fromTop > 600));
		});
	}	

	/* Slick Menu JS */
	$('#menu').slicknav({
		label : '',
		prependTo : '.responsive-menu'
	});

	if($("a[href='#top']").length){
		$(document).on("click", "a[href='#top']", function() {
			$("html, body").animate({ scrollTop: 0 }, "slow");
			return false;
		});
	}
//slider - banner
const hero_slider_layout = new Swiper('.hero-slider-layout .swiper', {
  slidesPerView: 1,
  speed: 1000,
  spaceBetween: 0,
  loop: true, 
  loopedSlides: 5, // match slide count (5 slides = 5 bullets)
  autoplay: {
    delay: 4000,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    type: 'bullets',
    dynamicBullets: false, // exact count only
  },
});




	/* Testimonial Slider JS */
if ($('.testimonial-slider').length) {
	const testimonial_slider = new Swiper('.testimonial-slider .swiper', {
		slidesPerView: 1,
		loop: true,
		speed: 600,
		spaceBetween: 0,
		autoplay: {
			delay: 4000,
			disableOnInteraction: false,
			reverseDirection: true // KEY SETTING
		},
		pagination: {
			el: '.swiper-pagination',
			clickable: true
		},
		navigation: {
			nextEl: null, // disable manual nav
			prevEl: null
		},
		allowTouchMove: false, // disable swipe to avoid leftward move
		breakpoints: {
			768: { slidesPerView: 1 },
			991: { slidesPerView: 1 }
		}
	});
}


	/* Youtube Background Video JS */
	if ($('#herovideo').length) {
		var myPlayer = $("#herovideo").YTPlayer();
	}

	/* Init Counter */
	if ($('.counter').length) {
		$('.counter').counterUp({ delay: 6, time: 3000 });
	}

	/* Image Reveal Animation */
	if ($('.reveal').length) {
        gsap.registerPlugin(ScrollTrigger);
        let revealContainers = document.querySelectorAll(".reveal");
        revealContainers.forEach((container) => {
            let image = container.querySelector("img");
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: "top center", // <== updated from "top 85%"
                    toggleActions: "play none none none"
                }
            });
            tl.set(container, { autoAlpha: 1 });
            tl.from(container, 1, { xPercent: -100, ease: Power2.out });
            tl.from(image, 1, { xPercent: 100, scale: 1, delay: -1, ease: Power2.out });
        });
    }

	/* Text Effect Animation - Style 1 */
	if ($('.text-anime-style-1').length) {
		let staggerAmount 	= 0.05,
			delayValue 		= 0.5,
			animatedTextElements = document.querySelectorAll('.text-anime-style-1');
		
		animatedTextElements.forEach((element) => {
			let animationSplitText = new SplitText(element, { type: "chars, words" });
			gsap.from(animationSplitText.words, {
				duration: 1,
				delay: delayValue,
				x: 20,
				autoAlpha: 0,
				stagger: staggerAmount,
				scrollTrigger: { trigger: element, start: "top center" } // <== fixed
			});
		});
	}

	/* Text Effect Animation - Style 2 */
	if ($('.text-anime-style-2').length) {
		let	 staggerAmount = 0.03,
			 translateXValue = 20,
			 delayValue = 0.1,
			 animatedTextElements = document.querySelectorAll('.text-anime-style-2');
		
		animatedTextElements.forEach((element) => {
			let animationSplitText = new SplitText(element, { type: "chars, words" });
			gsap.from(animationSplitText.chars, {
				duration: 1,
				delay: delayValue,
				x: translateXValue,
				autoAlpha: 0,
				stagger: staggerAmount,
				ease: "power2.out",
				scrollTrigger: { trigger: element, start: "top center" } // <== fixed
			});
		});
	}

	/* Text Effect Animation - Style 3 */
	if ($('.text-anime-style-3').length) {
		let	animatedTextElements = document.querySelectorAll('.text-anime-style-3');

		animatedTextElements.forEach((element) => {
			if (element.animation) {
				element.animation.progress(1).kill();
				element.split.revert();
			}
			element.split = new SplitText(element, {
				type: "lines,words,chars",
				linesClass: "split-line",
			});
			gsap.set(element, { perspective: 400 });
			gsap.set(element.split.chars, {
				opacity: 0,
				x: "50",
			});
			element.animation = gsap.to(element.split.chars, {
				scrollTrigger: {
					trigger: element,
					start: "top center" // <== fixed
				},
				x: "0",
				y: "0",
				rotateX: "0",
				opacity: 1,
				duration: 1,
				ease: Back.easeOut,
				stagger: 0.02,
			});
		});
	}

	/* Parallaxie js */
	var $parallaxie = $('.parallaxie');
	if ($parallaxie.length && ($window.width() > 991)) {
		$parallaxie.parallaxie({
			speed: 0.55,
			offset: 0,
		});
	}

	/* Zoom Gallery screenshot */
	$('.gallery-items').magnificPopup({
		delegate: 'a',
		type: 'image',
		closeOnContentClick: false,
		closeBtnInside: false,
		mainClass: 'mfp-with-zoom',
		image: {
			verticalFit: true,
		},
		gallery: {
			enabled: true
		},
		zoom: {
			enabled: true,
			duration: 300,
			opener: function(element) {
				return element.find('img');
			}
		}
	});

	/* Contact form validation */
	var $contactform = $("#contactForm");
	$contactform.validator({focus: false}).on("submit", function (event) {
		if (!event.isDefaultPrevented()) {
			event.preventDefault();
			submitForm();
		}
	});

	function submitForm(){
		$.ajax({
			type: "POST",
			url: "form-process.php",
			data: $contactform.serialize(),
			success : function(text){
				if (text === "success"){
					formSuccess();
				} else {
					submitMSG(false,text);
				}
			}
		});
	}

	function formSuccess(){
		$contactform[0].reset();
		submitMSG(true, "Message Sent Successfully!");
	}

	function submitMSG(valid, msg){
		var msgClasses = valid ? "h4 text-success" : "h4 text-danger";
		$("#msgSubmit").removeClass().addClass(msgClasses).text(msg);
	}

	/* WOW JS for reveal animation */
	new WOW().init();

	/* Popup Video */
	if ($('.popup-video').length) {
		$('.popup-video').magnificPopup({
			type: 'iframe',
			mainClass: 'mfp-fade',
			removalDelay: 160,
			preloader: false,
			fixedContentPos: true
		});
	}

})(jQuery);
