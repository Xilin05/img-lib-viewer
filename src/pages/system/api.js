import { systemApi } from "@/api/modules/system";

export const testConnectivity = async (url) => {
  const response = await systemApi.testConnectivity(url);
  return response.data;
};

export const getServerInfo = async () => {
  const response = await systemApi.getServerInfo();
  console.log("请求系统信息", response);
  return response.data;
};
