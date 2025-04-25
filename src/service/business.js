import { PythonGateway } from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getBusinessDescription = (id) =>
  PythonGateway.get(`${serviceEndPoints.ml_business}/${id}`);

export const postBusinessDescription = (params) =>
  PythonGateway.post(serviceEndPoints.ml_business, params);
