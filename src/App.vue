<template>
  <Navigation/>
  <TheLoader v-if="showLoading"></TheLoader>
  <router-view></router-view>
</template>

<script>
import Navigation from "./pages/TheNavigation.vue";
import TheLoader from "./components/TheLoader.vue";
import { mapState } from "vuex";

import { AUTO_LOGIN_ACTION } from "./store/storeconstant.js";

export default {
  name: 'App',
  components: {
    Navigation,
    TheLoader
  },
  computed : {
    ...mapState({
      showLoading : (state) => state.showLoading,
      autoLogout: (state) => state.auth.autoLogout
    })
  },
  watch : {
    autoLogout(curValue, oldValue){
      if(curValue && curValue != oldValue){
        this.$router.replace('/login');
      }
    }
    
  },
  created(){
    this.$store.dispatch(`auth/${AUTO_LOGIN_ACTION}`);
  }
}
</script>
