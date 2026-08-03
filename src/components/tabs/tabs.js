const Jquery = window.$;

(function(){
	function initThisComponent() {
    var tabs = document.querySelector('.comp-tabs');
		if (tabs) {
			initTabs();
    }

		function initTabs () {
      Jquery(document).ready(function(){

        Jquery(".comp-tabs__content").hide(); 
        Jquery("ul.comp-tabs li:first").addClass("active").show(); 
        Jquery(".comp-tabs__content:first").show();          
        
        Jquery("ul.comp-tabs li").click(function() {
         
          Jquery("ul.comp-tabs li").removeClass("active"); 
          Jquery(this).addClass("active"); 
          Jquery(".comp-tabs__content").hide(); 
          var activeTab = Jquery(this).find("a").attr("href"); 
          Jquery(activeTab).fadeIn(); 
          return false;
        });	

      });
    }
  }
	document.addEventListener("DOMContentLoaded", initThisComponent, false);
})();


