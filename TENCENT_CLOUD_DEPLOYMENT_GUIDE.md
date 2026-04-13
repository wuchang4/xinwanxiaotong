# 腾讯云项目部署详细教程

## 📋 教程概览

本教程将指导您在腾讯云平台上部署皖校通项目，从账号注册到最终上线的完整流程。适合没有太多云服务使用经验的用户。

## 🚀 前期准备

### 1. 腾讯云账号注册与实名认证

#### 1.1 注册腾讯云账号
1. **访问腾讯云官网**：打开 [腾讯云官网](https://cloud.tencent.com/)
2. **点击注册**：在首页右上角点击「注册」按钮
3. **填写注册信息**：
   - 选择「邮箱注册」或「手机号注册」
   - 填写邮箱/手机号、密码
   - 完成验证码验证
4. **激活账号**：
   - 邮箱注册：登录邮箱点击激活链接
   - 手机号注册：接收并输入验证码

#### 1.2 实名认证
1. **登录腾讯云控制台**：https://console.cloud.tencent.com/
2. **进入实名认证**：
   - 点击右上角头像 → 「账号信息」→ 「实名认证」
3. **选择认证类型**：
   - 个人认证：提供身份证信息
   - 企业认证：提供企业营业执照等信息
4. **完成认证**：按照提示上传证件照片，等待审核（通常1-2个工作日）

### 2. 云服务器选择与配置

#### 2.1 选择云服务器类型
1. **进入云服务器购买页**：
   - 控制台 → 云服务器 CVM → 「购买实例」
2. **配置选择**：
   - **计费模式**：推荐「按量计费」（灵活）或「包年包月」（更优惠）
   - **地域**：选择离用户最近的地域（如「北京」、「上海」、「广州」等）
   - **可用区**：默认即可
   - **实例规格**：
     - 推荐配置：2核4G 或 4核8G
     - 存储：50GB 云硬盘
     - 带宽：2Mbps 或更高

#### 2.2 操作系统选择
- **推荐系统**：Ubuntu 20.04 LTS 或 Ubuntu 22.04 LTS
- **原因**：稳定、安全、生态成熟，适合前端项目部署

#### 2.3 网络与安全组
- **网络**：默认 VPC 即可
- **安全组**：创建新安全组或使用默认安全组
- **登录方式**：
  - 选择「设置密码」：设置登录密码
  - 或选择「密钥对」：更安全（推荐）

#### 2.4 购买与启动
1. **确认配置**：检查所有配置信息
2. **点击购买**：完成支付
3. **启动实例**：购买后自动启动

## 🌐 环境搭建

### 3.1 连接服务器

#### 3.1.1 使用 SSH 连接
1. **获取服务器 IP**：
   - 控制台 → 云服务器 CVM → 实例列表 → 复制「公网 IP」
2. **使用终端连接**：
   - Windows：使用 PowerShell 或 PuTTY
   - macOS/Linux：使用 Terminal

   ```bash
   # 使用密码登录
   ssh root@你的服务器公网IP
   
   # 使用密钥登录
   ssh -i 密钥文件路径 root@你的服务器公网IP
   ```

### 3.2 系统初始化

```bash
# 更新系统
apt update && apt upgrade -y

# 安装必要工具
apt install -y nginx nodejs npm git curl wget

# 配置 npm 国内镜像
npm config set registry https://registry.npmmirror.com

# 验证安装
node -v && npm -v && nginx -v && git --version
```

### 3.3 安装 Node.js（如果需要更新版本）

```bash
# 安装 Node.js 16.x
curl -fsSL https://deb.nodesource.com/setup_16.x | bash -
apt install -y nodejs

# 验证版本
node -v
```

## 📁 项目部署

### 4.1 上传项目文件

#### 4.1.1 使用 SCP 上传
```bash
# 从本地上传到服务器
scp -r /本地项目路径 root@你的服务器公网IP:/var/www/

# 示例
scp -r d:\智能体文件\zuopin\wanxiaotong root@152.136.98.12:/var/www/
```

#### 4.1.2 使用 Git 克隆
```bash
# 进入项目目录
cd /var/www/

# 克隆项目（如果项目在 Git 仓库）
git clone https://github.com/yourusername/wanxiaotong.git
```

### 4.2 安装依赖与构建

```bash
# 进入项目目录
cd /var/www/wanxiaotong

# 安装依赖
npm install

# 构建项目
npm run build

# 验证构建结果
ls -la dist/
```

### 4.3 配置 Nginx

#### 4.3.1 创建 Nginx 配置文件
```bash
# 创建配置文件
nano /etc/nginx/sites-available/wanxiaotong
```

#### 4.3.2 写入配置
```nginx
server {
    listen 80;
    server_name _;
    root /var/www/wanxiaotong/dist;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
    
    location ~ /\. {
        deny all;
    }
}
```

#### 4.3.3 启用配置
```bash
# 启用配置
ln -s /etc/nginx/sites-available/wanxiaotong /etc/nginx/sites-enabled/

# 删除默认配置
rm -f /etc/nginx/sites-enabled/default

# 校验配置
nginx -t

# 重启 Nginx
systemctl restart nginx
```

## 🔒 安全配置

### 5.1 安全组配置

1. **进入安全组管理**：
   - 控制台 → 云服务器 CVM → 安全组
2. **编辑安全组规则**：
   - **入站规则**：
     - 允许 HTTP (80)：来源 0.0.0.0/0
     - 允许 HTTPS (443)：来源 0.0.0.0/0（如果使用 HTTPS）
     - 允许 SSH (22)：来源 0.0.0.0/0（或限制特定 IP）
   - **出站规则**：默认全部允许

### 5.2 防火墙配置

```bash
# 检查防火墙状态
ufw status

# 启用防火墙
ufw enable

# 放行端口
ufw allow 80/tcp
ufw allow 443/tcp
ufw allow 22/tcp

# 重新加载
ufw reload

# 查看状态
ufw status
```

## 🌍 域名配置（可选）

### 6.1 域名注册
1. **进入域名注册**：
   - 控制台 → 域名服务 → 域名注册
2. **搜索域名**：输入想要的域名，检查可用性
3. **购买域名**：选择域名，完成支付

### 6.2 域名解析
1. **进入域名解析**：
   - 控制台 → 域名服务 → 我的域名 → 解析
2. **添加解析记录**：
   - **记录类型**：A 记录
   - **主机记录**：@（或 www）
   - **记录值**：填写服务器公网 IP
   - **TTL**：默认即可
3. **保存配置**：等待解析生效（通常 10-30 分钟）

### 6.3 HTTPS 配置（可选）

```bash
# 安装 Certbot
apt install -y certbot python3-certbot-nginx

# 获取 SSL 证书
certbot --nginx -d 你的域名.com -d www.你的域名.com

# 自动续期
certbot renew --dry-run
```

## 🧪 测试验证

### 7.1 访问测试
1. **直接 IP 访问**：
   - 浏览器打开：`http://你的服务器公网IP`
2. **域名访问**（如果配置了域名）：
   - 浏览器打开：`http://你的域名.com`

### 7.2 功能测试
- ✅ 首页加载正常
- ✅ 登录功能（测试账号：13811111111 / 2024010001）
- ✅ 页面跳转流畅
- ✅ 静态资源加载正常
- ✅ 网络请求成功

### 7.3 性能测试
- **加载速度**：使用 Chrome DevTools 检查加载时间
- **响应时间**：使用 `curl` 测试响应时间

```bash
# 测试响应时间
curl -o /dev/null -s -w "%{time_total}秒\n" http://你的服务器公网IP
```

## 🔍 常见问题排查

### 8.1 网站无法访问
**可能原因**：
- 安全组未放行 80 端口
- Nginx 服务未启动
- 防火墙规则限制
- 项目文件路径错误

**解决方案**：
```bash
# 检查 Nginx 状态
systemctl status nginx

# 检查安全组规则
# 控制台 → 云服务器 CVM → 安全组 → 查看规则

# 检查防火墙状态
ufw status

# 检查 Nginx 错误日志
tail -f /var/log/nginx/error.log
```

### 8.2 构建失败
**可能原因**：
- 依赖安装失败
- Node.js 版本不兼容
- 网络连接问题

**解决方案**：
```bash
# 清理缓存
npm cache clean --force

# 重新安装依赖
rm -rf node_modules package-lock.json
npm install

# 检查 Node.js 版本
node -v
```

### 8.3 静态资源 404
**可能原因**：
- 资源路径错误
- Nginx 配置错误
- 文件权限问题

**解决方案**：
```bash
# 检查文件权限
chmod -R 755 /var/www/wanxiaotong/dist

# 检查 Nginx 配置
nginx -t

# 重启 Nginx
systemctl restart nginx
```

### 8.4 502 Bad Gateway
**可能原因**：
- Nginx 无法连接到后端服务
- 后端服务未启动

**解决方案**：
```bash
# 检查后端服务状态
# （如果有后端服务）

# 检查 Nginx 配置
nginx -t

# 查看错误日志
tail -f /var/log/nginx/error.log
```

## 📚 维护指南

### 9.1 代码更新

```bash
# 进入项目目录
cd /var/www/wanxiaotong

# 拉取最新代码（如果使用 Git）
git pull

# 安装依赖
npm install

# 重新构建
npm run build

# 重启 Nginx
systemctl restart nginx
```

### 9.2 服务监控

```bash
# 查看 Nginx 访问日志
tail -f /var/log/nginx/access.log

# 查看系统负载
top

# 查看内存使用
free -h

# 查看磁盘使用
df -h
```

### 9.3 备份策略

```bash
# 备份项目文件
tar -czf wanxiaotong-backup-$(date +%Y%m%d).tar.gz /var/www/wanxiaotong

# 备份 Nginx 配置
tar -czf nginx-backup-$(date +%Y%m%d).tar.gz /etc/nginx
```

## 🎯 部署完成

恭喜！您已经成功在腾讯云上部署了皖校通项目。

### 访问地址
- **IP 访问**：http://你的服务器公网IP
- **域名访问**：http://你的域名.com（如果配置了域名）

### 测试账号
- **用户**：13811111111 / 2024010001
- **管理员**：13800000000 / admin

### 后续维护
- 定期更新系统和依赖
- 监控服务器状态
- 备份重要数据
- 优化性能和安全性

---

**如有任何问题，请参考腾讯云官方文档或联系腾讯云技术支持。**

祝您使用愉快！ 🎉
