import { Gateway } from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getAllCategoryList = () =>
  Gateway.get(`${serviceEndPoints.common}/all-cateories`);
export const getSubCategoryByCategory = (id) =>
  Gateway.get(`${serviceEndPoints.common}/all-subcateories/${id}`);
