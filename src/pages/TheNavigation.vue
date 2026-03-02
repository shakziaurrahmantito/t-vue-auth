<template>
<nav class="navbar navbar-expand-lg navbar-light bg-light">
  <div class="container">
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarSupportedContent">
      <ul class="navbar-nav me-auto mb-2 mb-lg-0">
        <li class="nav-item"><router-link class="nav-link" to="/">Home</router-link></li>
        <li class="nav-item" v-if="isAhthenticate"><router-link class="nav-link" to="/post">Post</router-link></li>
        <li class="nav-item" v-if="!isAhthenticate"><router-link class="nav-link" to="/login">Login</router-link></li>
        <li class="nav-item" v-if="!isAhthenticate"><router-link class="nav-link" to="/singup">Singup</router-link></li>

        <li class="nav-item" v-if="isAhthenticate">
          <a href="" class="nav-link" @click.prevent="onLogout">Logout</a>
        </li>

      </ul>
    </div>
  </div>
</nav>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import { IS_USER_AUTHENTICATE_GETTER, LOGOUT_ACTION } from "../store/storeconstant.js";
export default {

  name: 'TheNavigation',

  data () {
    return {

    }
  },
  computed : {
    ...mapGetters("auth", {
      isAhthenticate : IS_USER_AUTHENTICATE_GETTER
    })
  },
  methods : {
    ...mapActions("auth", {
      logout : LOGOUT_ACTION
    }),
    onLogout(){
      this.logout();
      this.$router.replace('/login');
    }


  }
}
</script>

<style lang="css" scoped>
</style>