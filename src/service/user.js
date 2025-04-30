import { Gateway } from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getUserList = (params) =>
  Gateway.get(serviceEndPoints.user, { params });

export const getUserById = (id) =>
  Gateway.get(`${serviceEndPoints.user}/${id}`);

export const patchUser = (id, params) =>
  Gateway.patch(`${serviceEndPoints.user}/${id}`, params, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

export const ResetPassword = (token, password) =>
  Gateway.post(`${serviceEndPoints.reset}/${token}`, { password });

export const VerifyOtp = (token, otp) =>
  Gateway.post(`${serviceEndPoints.otpVerify}/${token}`, { otp });

export const signUpUser = (data) => Gateway.post(serviceEndPoints.signup, data);

export const changePassword = (data) =>
  Gateway.post(`${serviceEndPoints.user}/change-password`, data);

export const userLogin = (data) => Gateway.post(serviceEndPoints.login, data);

export const forgotPasswordService = (data) =>
  Gateway.post(`${serviceEndPoints.auth}/forgot-password`, data);
