import { Gateway } from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const postContact = (params) =>
  Gateway.post(serviceEndPoints.contact, params);
