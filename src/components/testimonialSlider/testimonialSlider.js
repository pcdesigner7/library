const Jquery = window.$;

(function(){
	function initThisComponent() {
    var testimonialSlider = document.querySelector('.comp-testimonial__slider');
		if (testimonialSlider) {
			initTestimonialSlider();
    }

		function initTestimonialSlider () {
      Jquery(document).ready(function(){

        Jquery('.comp-testimonial__slider').slick({
          dots: true,
          arrows: false,
          infinite: true,
          autoplay: true,
          autoplaySpeed: 9000,
          speed: 500,
          slidesToShow: 1,
          
        });

      });


    }
  }
	document.addEventListener("DOMContentLoaded", initThisComponent, false);
})();