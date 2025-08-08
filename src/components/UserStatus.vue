<template>
  <v-container class="mt-4">
    <v-alert type="info" border="start" variant="outlined" >
      Connecté en tant que : <strong>{{ username }}</strong> <br />
      Statut : <strong>{{ isAdmin ? 'Administrateur' : 'Utilisateur' }}</strong>
    </v-alert>

    <v-btn v-if="isAdmin" @click="goToAdmin" color="primary" class="mt-3">
      Accéder à la page Admin
    </v-btn>

    <v-btn @click="logout" color="error" class="position-absolute"
      style="top: 125px; right: 16px; z-index: 10">
      Déconnexion
    </v-btn>
  </v-container>
</template>

<script>
export default {
  computed: {
    username() {
      return localStorage.getItem('username') || ''
    },
    isAdmin() {
      return localStorage.getItem('is_admin') === 'true'
    }
  },
  methods: {
    goToAdmin() {
      this.$router.push('/admin')
    },

    logout() {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      localStorage.removeItem('is_admin')
      this.$router.push('/login')
    }
  }
}
</script>
