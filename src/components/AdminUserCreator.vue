<template>
  <v-container class="mt-6">
    <v-btn
      color="primary"
      class="position-absolute"
      style="top: 16px; left: 16px; z-index: 10"
      @click="goBack"
    >
    <v-icon left>mdi-arrow-left</v-icon>
      Retour
    </v-btn>
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card elevation="2" class="pa-4">
          <v-card-title class="text-h5 mb-4">
            <v-icon left>mdi-account-plus</v-icon>
            Créer un utilisateur
          </v-card-title>
          <v-card-text>
            <v-form @submit.prevent="createUser" ref="form">
              <v-text-field 
                v-model="username" 
                label="Nom d'utilisateur" 
                :rules="usernameRules"
                required
                prepend-icon="mdi-account"
              />
              <v-text-field 
                v-model="password" 
                label="Mot de passe" 
                type="password"
                :rules="passwordRules"
                required
                prepend-icon="mdi-lock"
              />
              <v-switch
                 v-model="isAdmin"
                 label="Admin"
                 color="primary"
                 inset
                 :disabled ="!formValid"
              />
              <v-btn 
                type="submit" 
                color="primary" 
                block
                size="large"
                :loading="loading"
                :disabled="!username || !password || !formValid"
              >
                <v-icon left>mdi-account-plus</v-icon>
                Créer l'utilisateur
              </v-btn>
            </v-form>
            
            <v-alert
              v-if="message"
              :type="messageType"
              class="mt-4"
              dismissible
              @click:close="message = ''"
            >
              {{ message }}
            </v-alert>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <!-- Liste des utilisateurs -->
    <v-row justify="center" class="mt-6">
      <v-col cols="12" md="10">
        <v-card elevation="2">
          <v-card-title>
            <v-icon left>mdi-account-group</v-icon>
            Utilisateurs existants
            <v-spacer></v-spacer>
            <v-btn color="primary" @click="loadUsers" icon>
              <v-icon>mdi-refresh</v-icon>
            </v-btn>
          </v-card-title>
          
          <v-card-text>
            <v-data-table
              :headers="headers"
              :items="users"
              :loading="loadingUsers"
              class="elevation-1"
            >
              <template v-slot:item.is_admin="{ item }">
                <v-chip 
                  :color="item.is_admin ? 'success' : 'default'"
                  small
                >
                  {{ item.is_admin ? 'Admin' : 'Utilisateur' }}
                </v-chip>
              </template>
              
              <template v-slot:item.actions="{ item }">
                <v-btn
                  icon
                  size="small"
                  color="error"
                  @click="deleteUser(item)"
                  :disabled="item.id === currentUserId"
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </template>
            </v-data-table>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axios from 'axios'


export default {
  data() {
    return {
      username: '',
      password: '',
      isAdmin: false,
      alertTimeout: null,
      message: '',
      messageType: 'success',
      loading: false,
      loadingUsers: false,
      users: [],
      currentUserId: null,
      
      headers: [
        { title: 'ID', key: 'id', sortable: true },
        { title: 'Nom d\'utilisateur', key: 'username', sortable: true },
        { title: 'Type', key: 'is_admin', sortable: true },
        { title: 'Actions', key: 'actions', sortable: false }
      ],
      
      usernameRules: [
        v => !!v || 'Le nom d\'utilisateur est requis',
        v => v.length >= 3 || 'Le nom d\'utilisateur doit contenir au moins 3 caractères'
      ],
      
      passwordRules: [
        v => !!v || 'Le mot de passe est requis',
        v => v.length >= 6 || 'Le mot de passe doit contenir au moins 6 caractères'
      ]
    }
  },
  computed: {
    formValid() {
      return (
        this.usernameRules.every(rule => rule(this.username) === true) &&
        this.passwordRules.every(rule => rule(this.password) === true)
      )
    }
  },
  
  methods: {
    goBack() {
       this.$router.push('/upload')
    },
    async createUser() {
    const token = localStorage.getItem('token')?.trim(); // Nettoyer le token
    if (!token) {
        this.showMessage('Aucun token trouvé. Veuillez vous connecter.', 'error');
        return;
    }
    const headers = {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json'
    };
    this.loading = true;
    try {
        await axios.post('http://localhost:8000/api/admin/create-user', {
            username: this.username,
            password: this.password,
            is_admin: this.isAdmin
        }, { headers });
        this.showMessage('Utilisateur créé avec succès', 'success');
        this.username = '';
        this.password = '';
        this.$refs.form.reset();
        await this.loadUsers();
        if (this.alertTimeout) {
           clearTimeout(this.alertTimeout)
          }
          this.alertTimeout = setTimeout(() => {
          this.message = ''
          }, 4000)
    } catch (error) {
        console.error('❌ Erreur lors de la requête :', error.response?.data || error.message);
        const errorMessage = error.response?.data?.detail || 'Erreur lors de la création de l\'utilisateur.';
        this.showMessage(errorMessage, 'error');
    } finally {
        this.loading = false;
    }
},

    async loadUsers() {
      this.loadingUsers = true
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get('http://localhost:8000/api/admin/users', {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        this.users = response.data
      } catch (error) {
         console.error('❌ Erreur chargement utilisateurs:', error)
      } finally {
        this.loadingUsers = false
      }
    },

    async deleteUser(user) {
      if (!confirm(`Êtes-vous sûr de vouloir supprimer l'utilisateur ${user.username} ?`)) {
        return
      }
      try {
        const token = localStorage.getItem('token')
        await axios.delete(`http://localhost:8000/api/admin/users/${user.id}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        })
        this.showMessage('Utilisateur supprimé avec succès', 'error')
        await this.loadUsers()
        if (this.alertTimeout) {
           clearTimeout(this.alertTimeout)
          }
          this.alertTimeout = setTimeout(() => {
          this.message = ''
          }, 4000)
      } catch (error) {
        const errorMessage = error.response?.data?.detail || 'Erreur lors de la suppression'
        this.showMessage(errorMessage, 'error')
      }
    },

    showMessage(text, type) {
      this.message = text
      this.messageType = type
    }
  },
  
  async created() {
    const isAdmin = localStorage.getItem('is_admin') === 'true'
    if (!isAdmin) {
      this.$router.push('/login')
      return
    }
    try {
      const token = localStorage.getItem('token')
      const response = await axios.get('http://localhost:8000/api/users/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      this.currentUserId = response.data.id
    } catch (error) {
      console.error('❌ Erreur récupération profil:', error)
    }
    await this.loadUsers()
  }
}
</script>