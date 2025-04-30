import { Gateway, PythonGateway } from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getBusinessDescription = (id) =>
  PythonGateway.get(`${serviceEndPoints.ml_business}/${id}`);

export const getBusinessList = (params) =>
  Gateway.get(`${serviceEndPoints.business}`, params);

export const postBusinessDescription = (params) =>
  PythonGateway.post(serviceEndPoints.ml_business, params);

export const postBusiness = (data) =>
  Gateway.post(serviceEndPoints.business, data, {
    headers: { 'Content-Type': 'Multipart/formdata' },
  });

export const patchBusiness = (id, data) =>
  Gateway.put(`${serviceEndPoints.business}/${id}`, data, {
    headers: { 'Content-Type': 'Multipart/formdata' },
  });

export const getByIdBusiness = (id) =>
  Gateway.get(`${serviceEndPoints.business}/${id}`);

export const deleteBusiness = (id) =>
  Gateway.delete(`${serviceEndPoints.business}/${id}`);
export const getLogo = (payload) =>
  PythonGateway.get(`${serviceEndPoints.ml_business}`, payload);

export const postPlanOfAction = (params) =>
  Gateway.post(serviceEndPoints.planOfAction, params);
