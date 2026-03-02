import { GET_USER_TOKEN_GETTER, IS_USER_AUTHENTICATE_GETTER } from "../../storeconstant.js";
export default {
	[GET_USER_TOKEN_GETTER] : (state) => {
		return state.token;
	},
	[IS_USER_AUTHENTICATE_GETTER] : (state) => {
		return !!state.token;
	}
}