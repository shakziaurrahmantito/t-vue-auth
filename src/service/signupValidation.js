import validation from "./validation.js";
export default class signupValidation {
	constructor(email, password){
		this.email = email;
		this.password = password;
	}

	checkValidations(){
		let errors = [];
		if(!validation.checkEmail(this.email)){
			errors['email'] = "Invalid email";
		}

		if(!validation.minLength(this.password, 2)){
			errors['password'] = "Password should be of 6 character";
		}
		return errors;
	}

	static getErrorMessageFromCode(errorCode) {
        switch (errorCode) {
            case 'EMAIL_EXISTS':
                return 'Email already exists';
            case 'EMAIL_NOT_FOUND':
                return 'Email Not Found';
            case 'INVALID_PASSWORD':
                return 'Invalid Password';
            case 'INVALID_LOGIN_CREDENTIALS':
                return 'Email or password wrong!';
            default:
                return 'Unexpected error occurred. Please try again';
        }
    }
    
}