<template>
  <div id="sample1">
    <HeroBannerOverlay />
    <CardPattern1 />
    <CompCard />
    <CompCardImgRight />
    <VideoPopup />
  </div>
</template>

<script>
import HeroBannerOverlay from './components/heroBannerOverlay/heroBannerOverlay.vue'
import CardPattern1 from './components/cardPattern1/cardPattern1.vue'
import CompCard from './components/compCard/compCard.vue'
import CompCardImgRight from './components/compCardImgRight/compCardImgRight.vue'
import VideoPopup from './components/videoPopup/videoPopup.vue'
export default {
  name: 'Sample1',
  components: {
    HeroBannerOverlay,
    CardPattern1,
    CompCard,
    CompCardImgRight,
    VideoPopup
  }
}
</script>

<style>

</style>
