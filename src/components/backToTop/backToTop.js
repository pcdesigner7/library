const Jquery = window.$;

(function(){
	function initThisComponent() {
    var tabs = document.querySelector('body');
		if (tabs) {
			initTabs();
    }

		function initTabs () {
      Jquery(document).ready(function(){

        /* Back to top */
        Jquery(window).bind("scroll", function () {
          if (Jquery(this).scrollTop() > 300) {
            Jquery(".back-to-top").fadeIn(400);
          } else {
            Jquery('.back-to-top').fadeOut(400);
          }     
        });
        Jquery('.back-to-top').click(function(){
          Jquery('html, body').animate({scrollTop: '0px'}, 1000);
        }); 

      });
    }
  }
	document.addEventListener("DOMContentLoaded", initThisComponent, false);
})();


