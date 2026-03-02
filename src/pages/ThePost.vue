<template>
	<div class="container">
		<ul>
			<li v-for="post in posts" :key="post.id">
				{{post.bn_name}}
			</li>
		</ul>
	</div>
</template>

<script>
import { GET_USER_TOKEN_GETTER, LOADING_SPINNER_SHOW_MUTATION } from "../store/storeconstant.js";
import { mapGetters, mapMutations } from "vuex";
import axiosInstance from "../service/AxiosTokenInstance.js";

export default {
	name: 'ThePost',
	data () {
		return {
			posts : []
		}
	},
	computed : {
		...mapGetters('auth', {
			token : GET_USER_TOKEN_GETTER
		})
	},
	mounted(){
		this.showLoading(true);
		axiosInstance
		.get(`https://vue-auth-a6fbb-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json`)
		.then((response) => {
			this.posts = response.data;
			this.showLoading(false);
		})
		.catch(() => {
			console.log("Error Product");
			this.showLoading(false);
		});
	},
	methods : {
	...mapMutations({
		showLoading : LOADING_SPINNER_SHOW_MUTATION
	}),
	}
}
</script>

<style lang="css" scoped>
</style>