import {Gateway} from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getAllCategoryList = () => Gateway.get(`${serviceEndPoints.common}/all-cateories`);
