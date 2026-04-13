# 皖校通 APK 打包完整指南

## 📋 方案概述

本文档提供三种APK打包方案，您可以根据实际情况选择最适合的方案。

---

## 🎯 方案一：使用现有APK（最快）

### 状态：✅ 已可用

项目中已存在打包好的APK文件：

| 文件位置 | 说明 |
|---------|------|
| `public/download/wanxiaotong-v1.0.0.apk` | 源代码目录中的APK |
| `dist/download/wanxiaotong-v1.0.0.apk` | 构建产物中的APK |

### 使用步骤

1. **直接使用现有APK**
   - 从 `public/download/wanxiaotong-v1.0.0.apk` 复制APK文件
   - 传输到Android设备
   - 安装并测试

2. **验证APK**
   ```bash
   # 检查文件是否存在
   ls -lh "d:\智能体文件\zuopin\wanxiaotong\public\download\wanxiaotong-v1.0.0.apk"
   ```

---

## 🎯 方案二：HBuilderX 云打包（推荐）

### 优点
- ✅ 无需配置复杂的Android环境
- ✅ 操作简单，可视化界面
- ✅ 自动处理签名和优化
- ✅ 跨平台支持（Android + iOS）

### 步骤1：准备HBuilderX项目

#### 1.1 下载HBuilderX
- 访问：https://www.dcloud.io/hbuilderx.html
- 下载：App开发版（重要）
- 安装并启动

#### 1.2 配置项目

在空的 `wanxiaotong-hbuilderx` 文件夹中创建以下文件：

**1.2.1 创建 manifest.json**
```json
{
    "name": "皖校通",
    "appid": "__UNI__WANXIAOTONG",
    "description": "徽派古建筑主题校园服务平台",
    "versionName": "1.0.0",
    "versionCode": "100",
    "transformPx": false,
    "app-plus": {
        "usingComponents": true,
        "nvueStyleCompiler": "uni-app",
        "compilerVersion": 3,
        "splashscreen": {
            "alwaysShowBeforeRender": true,
            "waiting": true,
            "autoclose": true,
            "delay": 0
        },
        "modules": {},
        "distribute": {
            "android": {
                "permissions": [
                    "<uses-permission android:name=\"android.permission.CHANGE_NETWORK_STATE\"/>",
                    "<uses-permission android:name=\"android.permission.MOUNT_UNMOUNT_FILESYSTEMS\"/>",
                    "<uses-permission android:name=\"android.permission.VIBRATE\"/>",
                    "<uses-permission android:name=\"android.permission.READ_LOGS\"/>",
                    "<uses-permission android:name=\"android.permission.ACCESS_WIFI_STATE\"/>",
                    "<uses-feature android:name=\"android.hardware.camera.autofocus\"/>",
                    "<uses-permission android:name=\"android.permission.ACCESS_NETWORK_STATE\"/>",
                    "<uses-permission android:name=\"android.permission.CAMERA\"/>",
                    "<uses-permission android:name=\"android.permission.GET_ACCOUNTS\"/>",
                    "<uses-permission android:name=\"android.permission.READ_PHONE_STATE\"/>",
                    "<uses-permission android:name=\"android.permission.CHANGE_WIFI_STATE\"/>",
                    "<uses-permission android:name=\"android.permission.WAKE_LOCK\"/>",
                    "<uses-permission android:name=\"android.permission.FLASHLIGHT\"/>",
                    "<uses-feature android:name=\"android.hardware.camera\"/>",
                    "<uses-permission android:name=\"android.permission.WRITE_SETTINGS\"/>"
                ]
            },
            "ios": {},
            "sdkConfigs": {}
        }
    },
    "quickapp": {},
    "mp-weixin": {
        "appid": "",
        "setting": {
            "urlCheck": false
        },
        "usingComponents": true
    },
    "mp-alipay": {
        "usingComponents": true
    },
    "mp-baidu": {
        "usingComponents": true
    },
    "mp-toutiao": {
        "usingComponents": true
    },
    "uniStatistics": {
        "enable": false
    },
    "vueVersion": "3"
}
```

**1.2.2 创建 pages.json**
```json
{
    "pages": [
        {
            "path": "pages/index/index",
            "style": {
                "navigationBarTitleText": "皖校通"
            }
        }
    ],
    "globalStyle": {
        "navigationBarTextStyle": "black",
        "navigationBarTitleText": "皖校通",
        "navigationBarBackgroundColor": "#F8F8F8",
        "backgroundColor": "#F8F8F8"
    }
}
```

**1.2.3 创建 App.vue**
```vue
<script>
export default {
    onLaunch: function() {
        console.log('App Launch')
    },
    onShow: function() {
        console.log('App Show')
    },
    onHide: function() {
        console.log('App Hide')
    }
}
</script>

<style>
/* 每个页面公共css */
</style>
```

**1.2.4 创建 main.js**
```javascript
import { createSSRApp } from 'vue'
import App from './App.vue'
export function createApp() {
    const app = createSSRApp(App)
    return {
        app
    }
}
```

**1.2.5 创建 index.html（在 static 目录下）**
- 从 `wanxiaotong/dist/index.html` 复制
- 将所有资源文件复制到 `static` 目录

**1.2.6 创建 package.json**
```json
{
    "name": "wanxiaotong",
    "version": "1.0.0",
    "description": "皖校通 - 徽派古建筑主题校园服务平台",
    "main": "main.js",
    "scripts": {
        "dev": "npm run dev:h5",
        "dev:h5": "cross-env NODE_ENV=development UNI_PLATFORM=h5 uni",
        "build:h5": "cross-env NODE_ENV=production UNI_PLATFORM=h5 uni build",
        "build:app-plus": "cross-env NODE_ENV=production UNI_PLATFORM=app-plus uni build"
    },
    "dependencies": {
        "@dcloudio/uni-app": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-app-plus": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-components": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-h5": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-alipay": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-baidu": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-jd": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-kuaishou": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-lark": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-qq": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-toutiao": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-weixin": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-mp-xhs": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-quickapp-webview": "3.0.0-alpha-4020420240930001",
        "vue": "^3.4.21",
        "vuex": "^4.1.0",
        "pinia": "^2.1.7"
    },
    "devDependencies": {
        "@dcloudio/types": "^3.4.8",
        "@dcloudio/uni-automator": "3.0.0-alpha-4020420240930001",
        "@dcloudio/uni-cli-shared": "3.0.0-alpha-4020420240930001",
        "@dcloudio/vite-plugin-uni": "3.0.0-alpha-4020420240930001",
        "@vue/runtime-core": "^3.4.21",
        "sass": "^1.75.0",
        "vite": "5.2.8"
    }
}
```

### 步骤2：复制Web资源

1. 创建 `static` 目录
2. 将 `wanxiaotong/dist` 下的所有文件复制到 `static` 目录
3. 确保目录结构如下：
```
wanxiaotong-hbuilderx/
├── App.vue
├── main.js
├── manifest.json
├── pages.json
├── package.json
├── static/
│   ├── index.html
│   ├── assets/
│   ├── icons/
│   ├── download/
│   └── login-video.mp4
└── unpackage/
    └── dist/
        └── build/
            └── h5/
```

### 步骤3：HBuilderX云打包

#### 3.1 导入项目
- 打开HBuilderX
- 文件 → 导入 → 从本地目录导入
- 选择 `wanxiaotong-hbuilderx` 文件夹

#### 3.2 配置应用信息
1. 打开 `manifest.json`
2. 点击「App配置」
3. 填写：
   - 应用名称：皖校通
   - 应用标识：com.wanxiaotong.app
   - 版本号：1.0.0
   - 版本名称：1.0.0

#### 3.3 配置图标和启动图
1. 点击「图标配置」
2. 上传应用图标（1024x1024 PNG）
3. 配置启动图（可选）

#### 3.4 云打包
1. 右键项目 → 发行 → 原生App-云打包
2. 选择：
   - 平台：Android
   - 证书：使用DCloud公用证书（测试）
   - 打包类型：调试版
3. 点击「打包」
4. 等待3-10分钟
5. 下载APK文件

### 步骤4：测试APK
1. 将APK传输到Android设备
2. 安装并测试
3. 验证功能：
   - 首页加载
   - 登录功能
   - 页面跳转
   - 静态资源

---

## 🎯 方案三：Capacitor 本地打包（开发者方式）

### 优点
- ✅ 完全控制打包过程
- ✅ 可以自定义配置
- ✅ 无需依赖云服务
- ✅ 支持本地调试

### 步骤1：安装Capacitor

#### 1.1 初始化Capacitor
```bash
cd "d:\智能体文件\zuopin\wanxiaotong"
npm install @capacitor/core @capacitor/cli @capacitor/android --save-dev
```

#### 1.2 初始化项目
```bash
npx cap init "皖校通" "com.wanxiaotong.app"
```

### 步骤2：配置Capacitor

#### 2.1 创建 capacitor.config.json
```json
{
  "appId": "com.wanxiaotong.app",
  "appName": "皖校通",
  "webDir": "dist",
  "server": {
    "androidScheme": "https"
  }
}
```

### 步骤3：添加Android平台

#### 3.1 添加Android
```bash
npx cap add android
```

#### 3.2 同步资源
```bash
npx cap sync
```

### 步骤4：构建APK

#### 4.1 打开Android Studio
```bash
npx cap open android
```

#### 4.2 在Android Studio中构建
1. 等待Gradle同步完成
2. Build → Build Bundle(s) / APK(s) → Build APK(s)
3. 等待构建完成
4. APK位置：`android/app/build/outputs/apk/debug/app-debug.apk`

---

## 📋 方案对比

| 对比项 | 方案一：现有APK | 方案二：HBuilderX云打包 | 方案三：Capacitor本地打包 |
|--------|-----------------|-------------------------|---------------------------|
| **难度** | ⭐ 最简单 | ⭐⭐ 简单 | ⭐⭐⭐⭐ 复杂 |
| **速度** | 立即使用 | 10-30分钟 | 30-60分钟 |
| **环境要求** | 无 | HBuilderX | Android Studio + JDK + SDK |
| **自定义程度** | 低 | 中 | 高 |
| **签名控制** | 无 | 部分 | 完全 |
| **推荐指数** | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐ |

---

## 🎯 推荐方案

### 快速演示：方案一
- 使用现有的 `wanxiaotong-v1.0.0.apk`
- 直接安装测试

### 正式发布：方案二
- 使用HBuilderX云打包
- 简单、快速、可靠

### 深度定制：方案三
- 使用Capacitor本地打包
- 完全控制，适合高级用户

---

## 🔧 常见问题

### Q1: APK安装失败
**A:**
- 检查Android版本兼容性
- 允许"未知来源"安装
- 清除旧版本

### Q2: 应用白屏
**A:**
- 检查资源路径
- 确保所有文件都已复制
- 检查WebView配置

### Q3: 网络请求失败
**A:**
- 检查网络权限
- 配置cleartextTraffic
- 检查API地址

### Q4: 云打包失败
**A:**
- 检查网络连接
- 稍后重试
- 联系DCloud支持

---

## 📞 技术支持

如有问题，请参考：
- HBuilderX文档：https://uniapp.dcloud.net.cn/
- Capacitor文档：https://capacitorjs.com/docs/
- 项目README：README.md

---

**文档版本**: v1.0  
**最后更新**: 2026-04-13  
**维护者**: 皖校通项目团队
