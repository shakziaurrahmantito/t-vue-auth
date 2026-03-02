<template>
	<div class="container">
		<div class="row">
			<div class="col-md-6 m-auto">
				<h4>Login</h4>
				<hr>
<form v-on:submit.prevent="onLogin">
  <div class="alert alert-danger" v-if="error">{{error}}</div>
  <div class="mb-3">
    <label for="email" class="form-label">Email address</label>
    <input type="text" v-model="email" class="form-control" id="email">
    <small class="form-text">{{errors.email}}</small>
  </div>
  <div class="mb-3">
    <label for="password" class="form-label">Password</label>
    <input type="password" v-model="password" class="form-control" id="password">
    <small class="form-text">{{errors.password}}</small>
  </div>

  <button type="submit" class="btn btn-primary">Login</button>
</form>
			</div>
		</div>
    {{getData}}
	</div>
</template>

<script>

import signupValidation from "../service/signupValidation.js";
import { LOGIN_ACTION, LOADING_SPINNER_SHOW_MUTATION } from "../store/storeconstant.js";
import { mapActions, mapState, mapMutations } from "vuex";

export default {

  name: 'LoginPage',
  data () {
    return {
      email : 'test@gmail.com',
      password : '123456',
      errors  : [],
      error : ''
    }
  },
  computed : {
    ...mapState('auth', {
      getData : (state) => state
    })
  },
  methods : {
    ...mapMutations({
      showLoading : LOADING_SPINNER_SHOW_MUTATION
    }),
    ...mapActions('auth', {
      login : LOGIN_ACTION
    }),
    async onLogin(){

      let validtion = new signupValidation(
        this.email,
        this.password
      );

      this.errors = validtion.checkValidations();
      if("email" in this.errors || "password" in this.errors){
        return false;
      }
      this.error = '';
      this.showLoading(true);

      try{
        await this.login({
          email : this.email,
          password : this.password
        })
      }catch(e){
        this.error = e;
        this.showLoading(false);
      }
      this.showLoading(false);
      this.$router.push('/post');
    }
  }
}
</script>

<style lang="css" scoped>
</style>