<template>
  <div class="video-viewer">
    <video
      v-if="currentVideo"
      :src="currentVideo.preview"
      ref="videoPlayer"
      controls
      autoplay
      muted
      @ended="playNext"
      style="width: 100vw; height: 100vh; object-fit: contain;"
    ></video>
  </div>
</template>

<script>
export default {
  props: {
    videos: {
      type: Array,
      required: true
    }
  },
  data() {
    return {
      currentIndex: 0
    };
  },
  computed: {
    currentVideo() {
      return this.videos[this.currentIndex];
    }
  },

  methods: {
    playNext() {
      this.currentIndex = (this.currentIndex + 1) % this.videos.length;
      this.$nextTick(() => {
        this.$refs.videoPlayer.play();
      });
    }
  }
};
</script>

<style scoped>
.video-viewer {
  background-color: black;
}
</style>
