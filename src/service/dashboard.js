import {Gateway} from '../config/gateway.js';
import serviceEndPoints from '../config/serviceEndPoints.js';

export const getDashboardCounts = () =>
  Gateway.get(serviceEndPoints.adminDashboard);
