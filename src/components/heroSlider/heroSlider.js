const Jquery = window.$;

(function(){
	function initThisComponent() {
    var coursesSlider = document.querySelector('.comp-hero__slider');
		if (coursesSlider) {
			initCoursesSlider();
    }

		function initCoursesSlider () {
      Jquery(document).ready(function(){

        Jquery('.comp-hero__slider').slick({
          dots: true,
          arrows: true,
          infinite: true,
          autoplay: false,
          autoplaySpeed: 9000,
          speed: 500,
          slidesToShow: 1          
          
        })
      });

      Jquery(window).on('load', function () {
        Jquery('.comp-hero__slider').on('setPosition', function () {
          Jquery(this).find('.slick-slide').height('auto');
          var slickTrack = Jquery(this).find('.slick-track');
          var slickTrackHeight = Jquery(slickTrack).height();
          Jquery(this).find('.slick-slide').css('height', slickTrackHeight + 'px');
        });
      });
    }
  }
	document.addEventListener("DOMContentLoaded", initThisComponent, false);
})();