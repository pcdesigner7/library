const Jquery = window.$;

(function(){
	function initThisComponent() {
    var videoLibrary = document.querySelector('.play-video');
		if (videoLibrary) {
			initVideoLibrary();
    }

		function initVideoLibrary () {
      Jquery(document).ready(function(){

        // Gets the video src from the data-src on each button
        var $videoSrc;  
        Jquery('.play-video').click(function() {          
            $videoSrc = Jquery(this).data( "src" );    
            Jquery("body").addClass("show-video-modal noscroll");        
            Jquery("#video").attr('src',$videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0" );  
        });

        Jquery('.close-video-modal').click(function() {
          Jquery("body").removeClass("show-video-modal noscroll");     
          Jquery("#video").attr('src',$videoSrc); 
        });

      });

    }
  }
	document.addEventListener("DOMContentLoaded", initThisComponent, false);
})();