const baseApi = "http://anime.cscom.cn";

const host = window.location.host;
let env = "";

switch (host) {
  // 生产环境
  case "10.10.10.10":
    env = "production";
    break;
  // 仿真环境
  case "11.11.11.11":
    env = "uat";
    break;
  // 测试环境
  case "192.168.1.123":
    env = "test";
    break;
  // 开发环境
  default:
    env = "dev";
    break;
}

const CRObj = {
  copyRight: "版权所有 © 漫剧AI  保留所有权利",
  phone: "400-688-0828",
  desc: "周一至周五（9:00-11:40, 14:00-17:30） 周末及法定节假日休息"
};

export default {
  env,
  baseApi // 后端接口 前缀，不可随意更改
};
