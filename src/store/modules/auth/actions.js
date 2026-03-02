import { SIGNUP_ACTION, LOGIN_ACTION, AUTH_ACTION, SET_USER_TOKEN_DATA_MUTATION, LOGOUT_ACTION, AUTO_LOGIN_ACTION, AUTO_LOGOUT_ACTION, SET_AUTO_LOGOUT_MUTATION } from "../../storeconstant.js";
import signupValidation from "../../../service/signupValidation.js";
import axios from "axios";

let timer = '';

export default {

	// For LOGOUT_ACTION
	async [LOGOUT_ACTION](context){
		context.commit(SET_USER_TOKEN_DATA_MUTATION, {
			email : "",
			token : "",
			expiresIn : "",
			refreshToken : "",
			userId : ""
		});
		localStorage.removeItem('userData');
		if(timer){
			clearTimeout(timer);
		}
	},

	// For LOGIN_ACTION
	async [LOGIN_ACTION](context, payload){
		return context.dispatch(AUTH_ACTION, {
			...payload,
			url : `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=AIzaSyAS48zINvP7E2cfDGHxCsaMf33GZd0vZFA`
		})
	},

	// For SIGNUP_ACTION
	async [SIGNUP_ACTION](context, payload){
		return context.dispatch(AUTH_ACTION, {
			...payload,
			url : `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=AIzaSyAS48zINvP7E2cfDGHxCsaMf33GZd0vZFA`
		})
	},	

	// For AUTO_LOGIN_ACTION
	[AUTO_LOGIN_ACTION](context){
		let userDataString = localStorage.getItem('userData');
		if(userDataString){
			let userData 		= JSON.parse(userDataString);
			let expirationTime 	= userData.expiresIn - new Date().getTime();

			if(expirationTime < 10000){
				context.dispatch(AUTO_LOGOUT_ACTION);
			}else{
				timer = setTimeout(() => {
					context.dispatch(AUTO_LOGOUT_ACTION);
				}, expirationTime)
			}

			context.commit(
				SET_USER_TOKEN_DATA_MUTATION,
				userData
			)

		}
	},

	// For AUTO_LOGOUT_ACTION
	[AUTO_LOGOUT_ACTION](context){
		context.dispatch(LOGOUT_ACTION);
		context.commit(SET_AUTO_LOGOUT_MUTATION);
	},


	// For AUTH_ACTION
	async [AUTH_ACTION](context, payload){
		let postData = {
			email 				: payload.email,
			password 			: payload.password,
			returnSecureToken 	: true
		}
		let response = "";
		try{
			response = await axios.post(payload.url, postData);
		}catch(err){
			let errorMessage = signupValidation.getErrorMessageFromCode(err.response.data.error.errors[0].message);
			throw errorMessage;
		}

		if(response.status === 200){

			let expirationTime = response.data.expiresIn * 1000;
			// let expirationTime = 10 * 1000;

			timer = setTimeout(() => {
				context.dispatch(AUTO_LOGOUT_ACTION);
			}, expirationTime)

			let tokenData = {
				email : response.data.email,
				token : response.data.idToken,
				expiresIn : response.data.expiresIn,
				refreshToken : response.data.refreshToken,
				userId : response.data.localId
			}
			localStorage.setItem('userData', JSON.stringify(tokenData));
			context.commit(SET_USER_TOKEN_DATA_MUTATION, tokenData);
		}	
	}

}

