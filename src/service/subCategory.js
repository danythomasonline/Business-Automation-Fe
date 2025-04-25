import {Gateway} from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getSubCategoryList = (params) => Gateway.get(serviceEndPoints.sub_cateory, { params });

export const getSubCategoryById = (id) => Gateway.get(`${serviceEndPoints.sub_cateory}/${id}`);

export const postSubCategory = (params) => Gateway.post(serviceEndPoints.sub_cateory, params);

export const patchSubCategory = (id, params) => Gateway.put(`${serviceEndPoints.sub_cateory}/${id}`, params);
