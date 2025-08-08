<template>
  <v-card class="mx-auto mt-12" max-width="400">
    <v-card-title>Connexion</v-card-title>
    <v-card-text>
      <v-form @submit.prevent="login">
        <v-text-field v-model="username" label="Nom d'utilisateur" required />
        <v-text-field v-model="password" label="Mot de passe" type="password" required />
        <v-btn type="submit" color="primary" block>Connexion</v-btn>
      </v-form>
    </v-card-text>
  </v-card>
</template>

<script>
import axios from 'axios'

export default {
  data() {
    return {
      username: '',
      password: ''
    }
  },
  methods: {
    async login() {
      try {
        const res = await axios.post('http://localhost:8000/api/users/login', {
          username: this.username,
          password: this.password
        })
        localStorage.setItem('token', res.data.access_token)
        localStorage.setItem('username', res.data.username)
        localStorage.setItem('is_admin', res.data.is_admin)
        this.$router.push('/upload')
      } catch (e) {
        alert('Erreur de connexion')
      }
    }
  }
}
</script>
