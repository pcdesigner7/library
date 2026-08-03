
const Jquery = window.$;

(function(){
	function initThisComponent() {
    var supplierPagination = document.querySelector('.comp-pagiFilter');
		if (supplierPagination) {
			initSupplierPagination();
    }

		function initSupplierPagination () {
      Jquery(document).ready(function(){

        var items = Jquery(".comp-pagiFilter__cardWrapper li");
        var numItems = items.length;
        var perPage = 1;
        var prevArrow = '<i class="fa fa-angle-left" aria-hidden="true"></i>'
        var nextArrow = '<i class="fa fa-angle-right" aria-hidden="true"></i>'

        items.slice(perPage).hide();

        Jquery('.pagination-container').pagination({
        
          items: numItems,
          itemsOnPage: perPage,
          prevText: prevArrow,
          nextText: nextArrow,
          labelText: 'Displaying',
          onInit: function (){
              
              var startItem = ((this.currentPage*this.itemsOnPage)+1);
              var endItem = ((startItem-1)+this.itemsOnPage);
              
              if(endItem > this.items){
                   
                  endItem = this.items;
              }
              
              Jquery('.pagination-container').append(
                '<div class="asta-pagination__count">'+
                  '<p class="pb-0"> Displaying '+
                  '<span>'+startItem+'</span> to '+
                  '<span>'+endItem+'</span> of '+
                  '<span>'+this.items+'</span> records'+              
                  '</p>'+
                '</div>'
              );

          },
          onPageClick: function (pageNumber){              
              this.onInit();
              var showFrom = perPage * (pageNumber - 1);
              var showTo = showFrom + perPage;
              items.hide().slice(showFrom, showTo).show();
          }
        });
      
      });
    }
  }
	document.addEventListener("DOMContentLoaded", initThisComponent, false);
})();