import joi from "joi";
import { generalValidationFields } from "../../common/validation.js";

export const login = {
    body: joi.object().keys({
        email: generalValidationFields.email.required(),
        password: generalValidationFields.password.required(),
    }).required(),
};

export const signup = {
    body: login['body'].append({
        username: generalValidationFields.username.required(),
        confirmPassword: generalValidationFields.password.required(),
        phone: generalValidationFields.confirmPassword('password').required(),
    }).required(),
};