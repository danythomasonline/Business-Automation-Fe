import { PythonGateway } from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getBusinessDescription = (id) =>
  PythonGateway.get(`${serviceEndPoints.business}/${id}`);

export const postBusinessDescription = (params) =>
  PythonGateway.post(serviceEndPoints.business, params);
