import {Gateway} from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getCategoryList = (params) =>
  Gateway.get(serviceEndPoints.category, { params });

export const getCategoryById = (id) =>
  Gateway.get(`${serviceEndPoints.category}/${id}`);

export const postCategory = (params) =>
  Gateway.post(serviceEndPoints.category, params);

export const patchCategory = (id, params) =>
  Gateway.patch(`${serviceEndPoints.category}/${id}`, params);
