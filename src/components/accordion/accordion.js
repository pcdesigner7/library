const Jquery = window.$;

(function(){
	function initThisComponent() {
    var accordion = document.querySelector('.comp-accordion');
		if (accordion) {
			initAccordion();
    }

		function initAccordion () {
      Jquery(document).ready(function(){

        // To open first card by default
        Jquery(".comp-accordion .comp-accordion__card:first").find(".comp-accordion__card-body").css("display", "block");   
        // To add active class on page load
        Jquery(".comp-accordion .comp-accordion__card:first").find(".comp-accordion__card-header a").addClass("active");

        Jquery('body').on('click', '.comp-accordion .comp-accordion__card-header a', function() {
          Jquery(this).toggleClass("active");
          var $box = Jquery(this).closest('.comp-accordion__card');
          $box.siblings().find('.comp-accordion__card-body').stop().slideUp();
          $box.siblings().find('.comp-accordion__card-header a').removeClass("active");
          $box.find('.comp-accordion__card-body').stop().slideToggle();
        });

      });

    }
  }
	document.addEventListener("DOMContentLoaded", initThisComponent, false);
})();