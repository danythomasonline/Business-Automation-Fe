import Gateway from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getUserList = (params) =>
  Gateway.get(serviceEndPoints.user, { params });

export const getUserById = (id) =>
  Gateway.get(`${serviceEndPoints.user}/${id}`);

export const patchUser = (id, params) =>
  Gateway.patch(`${serviceEndPoints.user}/${id}`, params);

export const ResetPassword = (token, params) =>
  Gateway.patch(`${serviceEndPoints.user}/${token}`, params);

export const changePassword = (data) =>
  Gateway.post(`${serviceEndPoints.user}/change-password`, data);

export const userLogin = (data) => Gateway.post(serviceEndPoints.login, data);

export const forgotPasswordService = (data) =>
  Gateway.post(`${serviceEndPoints.auth}/forgot-password`, data);
