<template>
  <v-container fluid class="mt-6">
    <v-row no-gutters>
      <!-- Section Sites et Dashboard  -->
      <v-col cols="12" >
        <v-card elevation="2" class="pa-4">
          <v-slide-y-transition mode="out-in">
           <screenviewer :is="currentScreen ? 'ScreenViewer' : 'router-view'" :videos="videosToDisplay" />
          </v-slide-y-transition>
          <v-card-title>
            <h2>Sites de Diffusion</h2>
          </v-card-title>
          <v-card-text>
            <!-- Boutons des sites -->
            <v-row class="mb-4">
              <v-col cols="4" v-for="site in sites" :key="site.id">
                <v-btn
                  @click="selectSite(site)"
                  :color="selectedSite?.id === site.id ? 'primary' : 'secondary'"
                  :variant="selectedSite?.id === site.id ? 'elevated' : 'outlined'"
                  block
                  size="large"
                >
                  <div class="text-center">
                    <v-icon class="mb-1">{{ site.icon }}</v-icon>
                    <div class="text-caption">{{ site.name }}</div>
                    <v-chip
                      v-if="getTotalVideos(site) > 0"
                      size="x-small"
                      color="success"
                      class="mt-1"
                    >
                      {{ getTotalVideos(site) }} vidéo(s)
                    </v-chip>
                  </div>
                </v-btn>
              </v-col>
            </v-row>

            <!-- Dashboard pour le site sélectionné -->
            <v-expand-transition>
              <div v-if="selectedSite">
                <v-divider class="mb-4"></v-divider>
                <h3 class="mb-3">
                  <v-icon left>{{ selectedSite.icon }}</v-icon>
                  Dashboard - {{ selectedSite.name }}
                </h3>

                <v-row>
                  <!-- Screen 1 -->
                  <v-col cols="12" sm="6">
                    <v-card variant="outlined" class="screen-card"
                             @click="openScreen('screen1')" style="cursor: pointer;">
                      <v-card-title class="text-h6 bg-blue-grey-lighten-5 d-flex justify-space-between align-center">
                        <div>
                          <v-icon left>mdi-monitor</v-icon>
                          Screen 1
                        </div>
                        <v-chip size="small" color="info">
                          {{ selectedSite.screen1.length }} vidéo(s)
                        </v-chip>
                      </v-card-title>
                      <v-card-text>
                        <!-- Zone de drop -->
                        <div class="video-drop-zone" :class="{ 'drag-over': dragOver1 }"
                             @drop="handleDrop($event, 'screen1')"
                             @dragover.prevent="dragOver1 = true"
                             @dragleave="dragOver1 = false">

                          <div class="text-center pa-4">
                            <v-icon size="48" color="grey">mdi-video-plus</v-icon>
                            <p class="mt-2 grey--text">Glissez des vidéos ici ou</p>
                            <v-btn
                              color="primary"
                              variant="outlined"
                              @click="openFileDialog('screen1')"
                            >
                              <v-icon left>mdi-plus</v-icon>
                              Ajouter des vidéos
                            </v-btn>
                          </div>
                        </div>

                        <!-- Liste des vidéos -->
                        <div v-if="selectedSite.screen1.length > 0" class="mt-4">
                          <v-expansion-panels variant="accordion">
                            <v-expansion-panel
                              v-for="(video, index) in selectedSite.screen1"
                              :key="index"
                              class="mb-2"
                            >
                              <v-expansion-panel-title>
                                <div class="d-flex align-center">
                                  <v-icon left>mdi-play-circle</v-icon>
                                  <span class="text-truncate">{{ video.name }}</span>
                                  <v-spacer></v-spacer>
                                  <v-chip size="x-small" color="info">{{ video.size }}</v-chip>
                                </div>
                              </v-expansion-panel-title>
                              <v-expansion-panel-text>
                                <video
                                  :src="video.preview"
                                  controls
                                  width="100%"
                                  height="200"
                                  style="border-radius: 4px;"
                                  class="mb-2"
                                ></video>
                                <div class="d-flex justify-space-between align-center">
                                  <div>
                                    <v-btn
                                      icon
                                      size="small"
                                      color="primary"
                                      @click="moveVideo(index, 'screen1', 'up')"
                                      :disabled="index === 0"
                                    >
                                      <v-icon>mdi-arrow-up</v-icon>
                                    </v-btn>
                                    <v-btn
                                      icon
                                      size="small"
                                      color="primary"
                                      @click="moveVideo(index, 'screen1', 'down')"
                                      :disabled="index === selectedSite.screen1.length - 1"
                                    >
                                      <v-icon>mdi-arrow-down</v-icon>
                                    </v-btn>
                                  </div>
                                  <v-btn
                                    icon
                                    size="small"
                                    color="error"
                                    @click="removeVideo('screen1', index)"
                                  >
                                    <v-icon>mdi-delete</v-icon>
                                  </v-btn>
                                </div>
                              </v-expansion-panel-text>
                            </v-expansion-panel>
                          </v-expansion-panels>
                        </div>
                      </v-card-text>
                    </v-card>
                  </v-col>

                  <!-- Screen 2 -->
                  <v-col cols="12" sm="6">
                    <v-card variant="outlined" class="screen-card" @click="openScreen('screen2')" style="cursor: pointer;">
                      <v-card-title class="text-h6 bg-blue-grey-lighten-5 d-flex justify-space-between align-center">
                        <div>
                          <v-icon left>mdi-monitor</v-icon>
                          Screen 2
                        </div>
                        <v-chip size="small" color="info">
                          {{ selectedSite.screen2.length }} vidéo(s)
                        </v-chip>
                      </v-card-title>
                      <v-card-text>
                        <!-- Zone de drop -->
                        <div class="video-drop-zone" :class="{ 'drag-over': dragOver2 }"
                             @drop="handleDrop($event, 'screen2')"
                             @dragover.prevent="dragOver2 = true"
                             @dragleave="dragOver2 = false">

                          <div class="text-center pa-4">
                            <v-icon size="48" color="grey">mdi-video-plus</v-icon>
                            <p class="mt-2 grey--text">Glissez des vidéos ici ou</p>
                            <v-btn
                              color="primary"
                              variant="outlined"
                              @click="openFileDialog('screen2')"
                            >
                              <v-icon left>mdi-plus</v-icon>
                              Ajouter des vidéos
                            </v-btn>
                          </div>
                        </div>

                        <!-- Liste des vidéos -->
                        <div v-if="selectedSite.screen2.length > 0" class="mt-4">
                          <v-expansion-panels variant="accordion">
                            <v-expansion-panel
                              v-for="(video, index) in selectedSite.screen2"
                              :key="index"
                              class="mb-2"
                            >
                              <v-expansion-panel-title>
                                <div class="d-flex align-center">
                                  <v-icon left>mdi-play-circle</v-icon>
                                  <span class="text-truncate">{{ video.name }}</span>
                                  <v-spacer></v-spacer>
                                  <v-chip size="x-small" color="info">{{ video.size }}</v-chip>
                                </div>
                              </v-expansion-panel-title>
                              <v-expansion-panel-text>
                                <video
                                  :src="video.preview"
                                  controls
                                  width="100%"
                                  height="200"
                                  style="border-radius: 4px;"
                                  class="mb-2"
                                ></video>
                                <div class="d-flex justify-space-between align-center">
                                  <div>
                                    <v-btn
                                      icon
                                      size="small"
                                      color="primary"
                                      @click="moveVideo(index, 'screen2', 'up')"
                                      :disabled="index === 0"
                                    >
                                      <v-icon>mdi-arrow-up</v-icon>
                                    </v-btn>
                                    <v-btn
                                      icon
                                      size="small"
                                      color="primary"
                                      @click="moveVideo(index, 'screen2', 'down')"
                                      :disabled="index === selectedSite.screen2.length - 1"
                                    >
                                      <v-icon>mdi-arrow-down</v-icon>
                                    </v-btn>
                                  </div>
                                  <v-btn
                                    icon
                                    size="small"
                                    color="error"
                                    @click="removeVideo('screen2', index)"
                                  >
                                    <v-icon>mdi-delete</v-icon>
                                  </v-btn>
                                </div>
                              </v-expansion-panel-text>
                            </v-expansion-panel>
                          </v-expansion-panels>
                        </div>
                      </v-card-text>
                    </v-card>
                  </v-col>
                </v-row>

                <!-- Actions du dashboard -->
                <v-row class="mt-4">
                  <v-col cols="12" sm="6">
                    <v-btn
                      color="warning"
                      variant="outlined"
                      @click="clearAllVideos"
                      :disabled="getTotalVideos(selectedSite) === 0"
                      block
                    >
                      <v-icon left>mdi-delete-sweep</v-icon>
                      Vider tous les écrans
                    </v-btn>
                  </v-col>
                  <v-col cols="12" sm="6">
                    <v-btn
                      color="success"
                      size="large"
                      :disabled="!hasUndeployedVideos() || !canDeploy"
                      @click="deployVideos"
                      :loading="deploying"
                      block
                    >
                      <v-icon left>mdi-rocket-launch</v-icon>
                      Déployer ({{ getUndeployedVideos(selectedSite)}} vidéos)
                    </v-btn>
                  </v-col>
                </v-row>
              </div>
            </v-expand-transition>
          </v-card-text>
           <v-alert
              v-if="message"
              :type="messageType"
              class="mt-4"
              dismissible
            >
              {{ message }}
            </v-alert>
        </v-card>
      </v-col>
    </v-row>
    <!-- File input caché pour sélection manuelle (multiple) -->
    <input
      ref="hiddenFileInput"
      type="file"
      accept="video/*"
      multiple
      style="display: none"
      @change="handleFileSelect"
    />
  </v-container>
</template>

<script>
import axios from 'axios'
import {useRoute, useRouter} from 'vue-router'
import Screenviewer from "@/components/Screenviewer.vue";

export default {
  components: {Screenviewer},
  setup() {
    const route = useRoute()
    const router = useRouter()
    return {route, router}
  },

  data() {
    return {
      file: null,
      message: '',
      messageType: 'success',
      alertTimeout: null,
      uploading: false,
      deploying: false,
      currentUser: null,

      selectedSite: null,
      currentScreen: null,
      dragOver1: false,
      dragOver2: false,

      sites: [
        {
          id: 'drummondville',
          name: 'Drummondville',
          icon: 'mdi-city',
          screen1: [],
          screen2: []
        },
        {
          id: 'saint-germain',
          name: 'Saint-Germain',
          icon: 'mdi-home-city',
          screen1: [],
          screen2: []
        },
        {
          id: 'saint-jean',
          name: 'Saint-Jean',
          icon: 'mdi-domain',
          screen1: [],
          screen2: []
        }
      ]
    }
  },

  watch: {
    '$route'() {
      this.syncFromRoute()
    }
  },
  computed: {
    videosToDisplay() {
      if (!this.selectedSite || !this.currentScreen) return []
      return this.selectedSite[this.currentScreen] || []
    },

    canDeploy() {
      if (!this.currentUser) return false;
      return this.currentUser.username !== "";
    },
  },

  created() {
      this.syncFromRoute()
  },

  mounted() {
    this.syncFromRoute()
    this.fetchCurrentUser()
  },
  beforeUnmount() {
    window.removeEventListener('popstate', this.syncFromRoute)
  },

  methods: {
     async fetchCurrentUser() {
       try {
          const token = localStorage.getItem("token");
          console.log('Mon token', token);
          const response = await axios.get("http://localhost:8000/api/users/me", {
             headers: {
                "Authorization": `Bearer ${token}`,
             }
          })
          console.log('Et voilà', response);
          if (!response) throw new Error("Échec de récupération de l'utilisateur");
          this.currentUser = response;
       }
       catch (error) {
          console.error("Erreur utilisateur :", error);
       }
    },

    syncFromRoute() {
      const siteId = this.route.params.siteId
      const screenId = this.route.params.screenId
      if (!this.sites || this.sites.length === 0) return
      const site = this.sites.find(s => s.id === siteId)
      if (site) {
         this.selectSite(site, screenId)
      }
    },

    async selectSite(site, screenId = null) {
      this.selectedSite = site
      this.currentScreen = screenId
      const currentPath = this.route.fullPath
      const newPath = screenId ? `/site/${site.id}/screen/${screenId}` : `/site/${site.id}`
      if (currentPath !== newPath) {
        await this.router.replace({path: newPath})
      }
      const token = localStorage.getItem('token')
      try {
        const res = await axios.get(`http://localhost:8000/api/sites/${site.id}/videos`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        site.screen1 = []
        site.screen2 = []
        for (const vid of res.data) {
          const previewUrl = `http://localhost:8000/api/sites/file/${vid.id}`
          const videoObj = {
            id: vid.id,
            name: vid.filename,
            preview: previewUrl,
            size: 'Enregistré',
            file: null
          }
          if (vid.screen === 'screen1') site.screen1.push(videoObj)
          else if (vid.screen === 'screen2') site.screen2.push(videoObj)
        }

        if (screenId && this.$nextTick) {
          await this.$nextTick(() => {
            const el = document.getElementById(screenId)
            if (el) el.scrollIntoView({behavior: 'smooth'})
          })
        }
      }
      catch (err) {
        console.error('Erreur chargement vidéos :', err)
      }
    },
    openFileDialog(screen) {
      this.currentScreen = screen
      const url = this.generateScreenUrl(this.selectedSite.id, screen)
      console.log('URL générée (dialogue fichier) :', url)
      this.$refs.hiddenFileInput.click()
    },

    handleFileSelect(event) {
       if (!this.canDeploy) {
         this.$emit("error", "Vous n'avez pas la permission d'ajouter des vidéos.");
         return;
       }
      const files = Array.from(event.target.files)
      if (files.length > 0 && this.currentScreen) {
        files.forEach(file => {
          if (file.type.startsWith('video/')) {
            this.addVideoToScreen(file, this.currentScreen)
          }
        })
      }
      event.target.value = ''
    },

    generateScreenUrl(siteId, screenId) {
       const url = `/site/${siteId}/screen/${screenId}`
       window.history.pushState({}, '', url) // met à jour l’URL dans l’en-tête du navigateur sans recharger
       console.log('URL affichée dans le navigateur :', url)
       return url
    },

    handleDrop(event, screen) {
      event.preventDefault()
      const url = this.generateScreenUrl(this.selectedSite.id, screen)
      console.log('URL générée (drag & drop) :', url)
      this.dragOver1 = false
      this.dragOver2 = false

      const files = Array.from(event.dataTransfer.files)
      files.forEach(file => {
        if (file.type.startsWith('video/')) {
          this.addVideoToScreen(file, screen)
        }
      })
    },

    addVideoToScreen(file, screen) {
      const videoData = {
        name: file.name,
        file: file,
        preview: URL.createObjectURL(file),
        size: this.formatFileSize(file.size),
        id: Date.now() + Math.random() // ID unique
      }

      this.selectedSite[screen].push(videoData)
    },

    async removeVideo(screen, index) {
      if (!this.canDeploy) {
         this.$emit("error", "Vous n'avez pas la permission d'ajouter des vidéos.");
         return;
      }
      const video = this.selectedSite[screen][index]
      if (!video) return
      if (!video.file && video.id) {
        try {
          const token = localStorage.getItem('token')
          await axios.delete(`http://localhost:8000/api/sites/${this.selectedSite.id}/video/${video.id}`, {
            headers: {
              Authorization: `Bearer ${token}`
            }
          })
          this.message = `La vidéo a été supprimé avec succès sur ${this.selectedSite.name}`
          this.messageType = 'error'
          if (this.alertTimeout) {
           clearTimeout(this.alertTimeout)
          }
          this.alertTimeout = setTimeout(() => {
          this.message = ''
          }, 4000)
        } catch (err) {
          console.error('Erreur suppression backend:', err)
        }
      }
      if(video.preview && video.file) URL.revokeObjectURL(video.preview)
      this.selectedSite[screen].splice(index, 1)
    },

    moveVideo(index, screen, direction) {
      const videos = this.selectedSite[screen]
      if (direction === 'up' && index > 0) {
        [videos[index], videos[index - 1]] = [videos[index - 1], videos[index]]
      } else if (direction === 'down' && index < videos.length - 1) {
        [videos[index], videos[index + 1]] = [videos[index + 1], videos[index]]
      }
    },

    async clearAllVideos() {
      if (!this.canDeploy) {
         this.$emit("error", "Vous n'avez pas la permission d'ajouter des vidéos.");
         return;
      }
      if (!this.selectedSite || this.getTotalVideos(this.selectedSite) === 0) return
      if (!confirm('Voulez-vous supprimer toutes les vidéos de ce site ?')) return

      try {
        const token = localStorage.getItem('token')
        await axios.delete(`http://localhost:8000/api/sites/${this.selectedSite.id}/videos/all`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        this.selectedSite.screen1 = []
        this.selectedSite.screen2 = []
        this.message = 'Toutes les vidéos ont été supprimées.'
        this.messageType = 'error'
        if (this.alertTimeout) {
           clearTimeout(this.alertTimeout)
          }
          this.alertTimeout = setTimeout(() => {
          this.message = ''
          }, 4000)
      } catch (err) {
        console.error('Erreur suppression masse backend:', err)
        this.message = 'Erreur lors de la suppression des vidéos.'
        this.messageType = 'error'
      }
    },

    getTotalVideos(site) {
      return site.screen1.length + site.screen2.length
    },

    async deployVideos() {
       if (!this.selectedSite || this.getTotalVideos(this.selectedSite) === 0) return

      this.deploying = true
      try {
        const formData = new FormData()
        let total = 0

        this.selectedSite.screen1.forEach(video => {
           if (video.file) {
            formData.append(`file_${total}`, video.file)
            formData.append(`screen_${total}`, 'screen1')
            total++
          }
        })

        this.selectedSite.screen2.forEach(video => {
           if (video.file) {
            formData.append(`file_${total}`, video.file)
            formData.append(`screen_${total}`, 'screen2')
            total++
          }
        })

        formData.append('total', total)
        formData.append('site_id', this.selectedSite.id)

        const token = localStorage.getItem('token')

        await axios.post(
      `http://localhost:8000/api/sites/${this.selectedSite.id}/deploy`,
           formData,
      {
              headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
              }
             }
      )

        this.message = `${total} vidéo(s) déployée(s) avec succès sur ${this.selectedSite.name}`
        this.messageType = 'success'
        await this.selectSite(this.selectedSite)
        if (this.alertTimeout) {
           clearTimeout(this.alertTimeout)
          }
          this.alertTimeout = setTimeout(() => {
          this.message = ''
          }, 4000)
    } catch (error) {
      this.message = 'Erreur lors du déploiement'
      this.messageType = 'error'
      console.error('Deploy error:', error)
    } finally {
      this.deploying = false
    }
    },

    hasUndeployedVideos() {
        if (!this.selectedSite) return false
        const screen1New = this.selectedSite.screen1.some(v => v.file)
        const screen2New = this.selectedSite.screen2.some(v => v.file)
        return screen1New || screen2New
    },

    formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes'
      const k = 1024
      const sizes = ['Bytes', 'KB', 'MB', 'GB']
      const i = Math.floor(Math.log(bytes) / Math.log(k))
      return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
    },

    openScreen(screenId) {
      if (!this.selectedSite) return
      this.currentScreen = screenId
      const url = `/site/${this.selectedSite.id}/screen/${screenId}`
      this.router.push({ path: url })
    },

    getUndeployedVideos(site) {
      const screen1New = site.screen1.filter(v => v.file).length
      const screen2New = site.screen2.filter(v => v.file).length
      return screen1New + screen2New
    }
  },
}
</script>

<style scoped>
.screen-card {
  height: 100%;
  cursor: pointer;
}

.video-drop-zone {
  border: 2px dashed #ccc;
  border-radius: 8px;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}

.video-drop-zone.drag-over {
  border-color: #1976d2;
  background-color: #e3f2fd;
}

.video-drop-zone:hover {
  border-color: #1976d2;
}

.text-truncate {
  max-width: 200px;
}
</style>