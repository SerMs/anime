# 漫剧 AI

> 漫剧 AI - anime-ai

```bash
当前分支说明：
refs/remotes/origin/main

2026-02-08 17:10:18
```

## 构建说明

```bash
# 安装依赖 （如报错 降低node版本）
npm install

# 开启本地服务 地址 http://localhost:8100/
npm run dev

# 打包 发给后端
npm run build

```

### 前端开发规范：

```
不允许提交 控制台有报错的代码
全局变量 命名要规范：1.驼峰命名法，2.有意义 不要简单的命名 3.尽量都要有注解。
控制台打印信息的代码，及时删除或注释。

```

### 框架目录结构：

```
├── build                      # 构建相关
├── conf                       # webpack 配置相关
├── src                        # 源代码
│   ├── assets                 # 图片等静态资源
│   ├── components             # 全局公用组件
│   │   └── layout             # 页面主框架中的组件
│   ├── filters                # 全局过滤器
│   ├── pages                  # pages 所有页面
│   ├── router                 # 路由
│   ├── styles                 # 全局样式
│   ├── utils                  # 全局公用方法
│   ├── directive              # 全局指令
│   ├── store                  # 全局 store管理
│   ├── App.vue                # 入口页面
│   └── main.js                # 入口文件 加载组件 初始化等
├── tests                      # 测试
├── .eslintrc.js               # eslint 配置项
├── .babelrc                   # babel-loader 配置
├── index.html                 # html模板
└── package.json               # package.json
```
