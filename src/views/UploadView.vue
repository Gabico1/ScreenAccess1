<template>
  <UserStatus />
  <FileUploader />
  <Screenviewer :is="currentScreen ? 'ScreenViewer' : 'router-view'" :videos="videosToDisplay" /> >

</template>

<script>
import FileUploader from '@/components/FileUploader.vue'
import UserStatus from '@/components/UserStatus.vue'
import Screenviewer from "@/components/Screenviewer.vue";


export default {
  components: {
    Screenviewer,

    FileUploader,
    UserStatus
  },

  computed: {
  videosToDisplay() {
    if (!this.selectedSite || !this.currentScreen) return []
    return this.selectedSite[this.currentScreen] || []
  }
}

}
</script>
