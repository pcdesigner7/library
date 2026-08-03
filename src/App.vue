<template>
  <div id="app">
    <HeroBanner />
    <HeroBannerRightAlign />
    <HeroBannerCenter />
    <heroBannerVideoPopup />
    <HeroSlider />
    
    <div class="container">
      <h2>Hero - with overlay</h2>
    </div>
    <HeroBannerOverlay />
    <HeroBannerGradient />
    <HeroBannerGradientLeft />
    <HeroBannerContentBottomAlign />
    <Breadcrumb />
    <Accordion />
    <Tabs />
    <VideoPopup />
    <br/>
    <div class="container">
      <h2>Card Pattern 1</h2>
    </div>
    <CardPattern1 />
    <CardPattern2 />
    <CardPattern3 />
    <FullCard />
    <FullCardImgRight />
    <CardImgOverlay />
    <Testimonial />
    <TestimonialSlider />
    <Bios />
    <FormElements />
    <PaginationFilter />
    <DataTableFilter />
    <DatePicker />
    <UnorderedList />
    <OrderedList />
    <Pagination />
    <FilterTags />
    <Subscribe />
    <BackToTop />
  </div>
  
</template>

<script>
import HeroBanner from './components/heroBanner/heroBanner.vue'
import HeroBannerRightAlign from './components/heroBannerRightAlign/heroBannerRightAlign.vue'
import HeroBannerCenter from './components/heroBannerCenter/heroBannerCenter.vue'
import heroBannerVideoPopup from './components/heroBannerVideoPopup/heroBannerVideoPopup.vue'
import HeroSlider from './components/heroSlider/heroSlider.vue'
import HeroBannerContentBottomAlign from './components/heroBannerContentBottomAlign/heroBannerContentBottomAlign.vue'
import HeroBannerOverlay from './components/heroBannerOverlay/heroBannerOverlay.vue'
import HeroBannerGradient from './components/heroBannerGradient/heroBannerGradient.vue'
import HeroBannerGradientLeft from './components/heroBannerGradientLeft/heroBannerGradientLeft.vue'
import Breadcrumb from './components/breadcrumb/breadcrumb.vue'
import Accordion from './components/accordion/accordion.vue'
import Tabs from './components/tabs/tabs.vue'
import VideoPopup from './components/videoPopup/videoPopup.vue'
import CardPattern1 from './components/cardPattern1/cardPattern1.vue'
import CardPattern2 from './components/cardPattern2/cardPattern2.vue'
import CardPattern3 from './components/cardPattern3/cardPattern3.vue'
import FullCard from './components/fullCard/fullCard.vue'
import FullCardImgRight from './components/fullCardImgRight/fullCardImgRight.vue'
import CardImgOverlay from './components/cardImgOverlay/cardImgOverlay.vue'
import Testimonial from './components/testimonial/testimonial.vue'
import TestimonialSlider from './components/testimonialSlider/testimonialSlider.vue'
import Bios from './components/bios/bios.vue'
import FormElements from './components/formElements/formElements.vue'
import PaginationFilter from './components/paginationFilter/paginationFilter.vue'
import DataTableFilter from './components/dataTableFilter/dataTableFilter.vue'
import DatePicker from './components/datePicker/datePicker.vue'
import UnorderedList from './components/unorderedList/unorderedList.vue'
import OrderedList from './components/orderedList/orderedList.vue'
import Pagination from './components/pagination/pagination.vue'
import FilterTags from './components/filterTags/filterTags.vue'
import Subscribe from './components/subscribe/subscribe.vue'
import BackToTop from './components/backToTop/backToTop.vue'


export default {
  name: 'App',
  components: {
    HeroBanner,
    HeroBannerRightAlign,
    HeroBannerCenter,
    heroBannerVideoPopup,
    HeroSlider,
    HeroBannerContentBottomAlign,
    HeroBannerOverlay,
    HeroBannerGradient,
    HeroBannerGradientLeft,
    Breadcrumb,
    Accordion,
    Tabs,
    VideoPopup,
    CardPattern1,
    CardPattern2,
    CardPattern3,
    FullCard,
    FullCardImgRight,
    CardImgOverlay,
    Testimonial,
    TestimonialSlider,
    Bios,
    FormElements,
    PaginationFilter,
    DataTableFilter,
    DatePicker,
    UnorderedList,
    OrderedList,
    Pagination,
    FilterTags,
    Subscribe,
    BackToTop
  }
}
</script>

<style>

</style>
