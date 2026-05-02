// src/api/modules/system.js
import { request } from "../request";
import { systemUrl } from "../url/system";
/**
 * 系统相关API
 */
export const systemApi = {
  /**
   * 获取服务器信息
   * @returns {Promise}
   */
  getServerInfo() {
    return request.get(systemUrl.info);
  },

  getSystemLogs(params = {}) {
    return request.get(systemUrl.logs, params);
  },
};
