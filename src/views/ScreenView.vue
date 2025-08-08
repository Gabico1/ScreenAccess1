<template>
  <Screenviewer :is="currentScreen ? 'ScreenViewer' : 'router-view'" :videos="videosToDisplay" />
</template>

<script>
import {defineComponent} from "vue";
import Screenviewer from "@/components/Screenviewer.vue";

export default defineComponent({
  components: {Screenviewer},
  computed: {
  videosToDisplay() {
    if (!this.selectedSite || !this.currentScreen) return []
    return this.selectedSite[this.currentScreen] || []
  }
},
})
</script>
