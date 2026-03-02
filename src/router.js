import { createRouter, createWebHistory } from "vue-router";
import login from "./pages/LoginPage.vue";
import singup from "./pages/SignupPage.vue";
import HomePage from "./pages/HomePage.vue";
import ThePost from "./pages/ThePost.vue";

import { IS_USER_AUTHENTICATE_GETTER } from "./store/storeconstant.js";
import store from "./store/store.js";

const routes = [
		{path : "/", component : HomePage},
		{path : "/login", component : login, meta : {auth : false}},
		{path : "/singup", component : singup, meta : {auth : false}},
		{path : "/post", component : ThePost, meta : {auth : true}}
	]

const router = createRouter({
	routes,
	history : createWebHistory()
});

router.beforeEach((to, from, next) => {
	
    if (
        'auth' in to.meta &&
        to.meta.auth &&
        !store.getters[`auth/${IS_USER_AUTHENTICATE_GETTER}`]
    ) {
        next('/login');
    } else if (
        'auth' in to.meta &&
        !to.meta.auth &&
        store.getters[`auth/${IS_USER_AUTHENTICATE_GETTER}`]
    ) {
        next('/post');
    } else {
        next();
    }


});

export default router;

