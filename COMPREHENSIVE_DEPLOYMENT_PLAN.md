# 皖校通项目 - 综合部署方案

## 📋 方案概述

本部署方案详细描述了皖校通项目的完整部署流程，包括环境要求、部署架构、详细步骤、安全配置、监控告警、回滚方案、性能优化以及部署文档等内容。本方案适用于生产环境部署，确保项目稳定运行。

## 1. 部署环境要求

### 1.1 操作系统要求
- **推荐版本**：Ubuntu 20.04 LTS 或 Ubuntu 22.04 LTS
- **最低版本**：Ubuntu 18.04 LTS
- **其他支持**：CentOS 7.6+、Debian 10+

### 1.2 硬件配置要求

| 部署规模 | CPU | 内存 | 存储 | 带宽 |
|---------|-----|------|------|------|
| 小型部署（100用户以内） | 2核 | 4GB | 50GB SSD | 2Mbps |
| 中型部署（500用户以内） | 4核 | 8GB | 100GB SSD | 5Mbps |
| 大型部署（1000+用户） | 8核 | 16GB | 200GB SSD | 10Mbps |

### 1.3 软件依赖

| 软件 | 版本 | 用途 |
|------|------|------|
| Node.js | 16.x LTS 或 18.x LTS | 前端构建环境 |
| Nginx | 1.18+ | Web 服务器 |
| Git | 2.20+ | 代码管理 |
| PM2 | 5.0+ | 进程管理（可选） |
| Certbot | 1.10+ | SSL 证书管理（可选） |

### 1.4 网络要求
- **端口开放**：80（HTTP）、443（HTTPS）、22（SSH）
- **网络延迟**：建议低于 50ms
- **带宽**：根据用户规模选择合适带宽

## 2. 部署架构设计

### 2.1 服务器架构

#### 单服务器架构（小型部署）
```
┌─────────────────────────────────────────────────┐
│                 云服务器                         │
│                                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌────────────┐
│  │   Nginx     │  │  Node.js    │  │  静态资源   │
│  │  Web服务器   │  │  构建环境   │  │  (dist目录)  │
│  └─────────────┘  └─────────────┘  └────────────┘
│                                                 │
└─────────────────────────────────────────────────┘
```

#### 多服务器架构（中型/大型部署）
```
┌───────────────────────────────────────────────────────────────────────┐
│                           负载均衡器                                  │
│                                                                     │
┌──────────────┐   ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
│  Web服务器1   │   │  Web服务器2   │   │  Web服务器3   │   │  Web服务器4   │
│  Nginx + 静态资源 │  Nginx + 静态资源 │  Nginx + 静态资源 │  Nginx + 静态资源 │
└──────────────┘   └──────────────┘   └──────────────┘   └──────────────┘
```

### 2.2 网络拓扑

```
┌──────────────────────────────────────────────────────────────┐
│                     公网                                     │
│                                                            │
├──────────────────────┐                                     │
│  防火墙/安全组        │                                     │
└──────────┬───────────┘                                     │
           │                                                  │
┌──────────▼───────────┐     ┌───────────────────────────────┐
│  负载均衡器 (可选)    │────▶│  应用服务器集群                │
└──────────────────────┘     └───────────────────────────────┘
```

### 2.3 负载均衡策略

- **小型部署**：单服务器，无需负载均衡
- **中型/大型部署**：
  - **负载均衡器**：腾讯云负载均衡（CLB）或 Nginx 负载均衡
  - **负载均衡算法**：轮询（Round Robin）或最小连接数
  - **健康检查**：定期检查服务器状态

## 3. 部署步骤

### 3.1 环境准备

#### 3.1.1 服务器初始化
```bash
# 更新系统
apt update && apt upgrade -y

# 安装必要工具
apt install -y curl wget git unzip zip

# 关闭不必要的服务
systemctl stop apache2
ssystemctl disable apache2
```

#### 3.1.2 安装 Node.js
```bash
# 安装 Node.js 16.x
curl -fsSL https://deb.nodesource.com/setup_16.x | bash -
apt install -y nodejs

# 验证版本
node -v && npm -v

# 配置 npm 国内镜像
npm config set registry https://registry.npmmirror.com
```

#### 3.1.3 安装 Nginx
```bash
# 安装 Nginx
apt install -y nginx

# 启动 Nginx 并设置开机自启
systemctl enable --now nginx

# 验证 Nginx 状态
systemctl status nginx
```

### 3.2 项目部署

#### 3.2.1 代码获取
```bash
# 创建项目目录
mkdir -p /var/www/wanxiaotong
cd /var/www/wanxiaotong

# 克隆代码（如果使用 Git）
git clone https://github.com/yourusername/wanxiaotong.git .

# 或上传代码（使用 SCP）
# scp -r /本地项目路径 root@服务器IP:/var/www/wanxiaotong
```

#### 3.2.2 依赖安装与构建
```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 验证构建结果
ls -la dist/
```

#### 3.2.3 Nginx 配置

**创建配置文件**：
```bash
nano /etc/nginx/sites-available/wanxiaotong
```

**配置内容**：
```nginx
server {
    listen 80;
    server_name your-domain.com;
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

**启用配置**：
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

### 3.3 服务启动

#### 3.3.1 静态文件服务
- Nginx 已自动启动，提供静态文件服务

#### 3.3.2 监控服务（可选）
```bash
# 安装 PM2
npm install -g pm2

# 启动监控
pm run dev # 开发环境
# 或
pm run preview # 预览生产环境
```

## 4. 安全配置

### 4.1 防火墙规则

#### 4.1.1 UFW 防火墙配置
```bash
# 启用防火墙
ufw enable

# 放行必要端口
ufw allow 80/tcp # HTTP
ufw allow 443/tcp # HTTPS
ufw allow 22/tcp # SSH

# 查看状态
ufw status
```

#### 4.1.2 腾讯云安全组配置
- **入站规则**：
  - 允许 80/tcp（HTTP）
  - 允许 443/tcp（HTTPS）
  - 允许 22/tcp（SSH，建议限制 IP）
- **出站规则**：默认全部允许

### 4.2 SSL 证书配置

#### 4.2.1 使用 Let's Encrypt
```bash
# 安装 Certbot
apt install -y certbot python3-certbot-nginx

# 获取证书
certbot --nginx -d your-domain.com -d www.your-domain.com

# 自动续期
certbot renew --dry-run
```

#### 4.2.2 使用腾讯云 SSL 证书
1. **申请证书**：腾讯云控制台 → SSL 证书 → 申请免费证书
2. **下载证书**：申请成功后下载证书文件
3. **配置 Nginx**：
   ```nginx
   server {
       listen 443 ssl;
       server_name your-domain.com;
       
       ssl_certificate /path/to/cert.crt;
       ssl_certificate_key /path/to/cert.key;
       
       # 其他配置...
   }
   ```

### 4.3 权限管理

#### 4.3.1 文件权限
```bash
# 设置目录权限
chown -R www-data:www-data /var/www/wanxiaotong
chmod -R 755 /var/www/wanxiaotong
chmod -R 644 /var/www/wanxiaotong/dist
```

#### 4.3.2 Nginx 运行用户
```bash
# 确保 Nginx 以 www-data 用户运行
# 在 /etc/nginx/nginx.conf 中检查：
# user www-data;
```

## 5. 监控告警

### 5.1 关键指标监控

#### 5.1.1 系统指标
- **CPU 使用率**：监控阈值 > 80%
- **内存使用率**：监控阈值 > 85%
- **磁盘使用率**：监控阈值 > 90%
- **网络流量**：监控异常波动

#### 5.1.2 应用指标
- **响应时间**：监控阈值 > 2s
- **请求量**：监控异常增长
- **错误率**：监控阈值 > 5%

### 5.2 日志收集与分析

#### 5.2.1 Nginx 日志
```bash
# 日志位置
/var/log/nginx/access.log
/var/log/nginx/error.log

# 日志轮转
# 已由系统自动配置
```

#### 5.2.2 前端日志
- **浏览器控制台日志**：前端错误收集
- **用户行为日志**：可选集成第三方统计工具

### 5.3 异常告警机制

#### 5.3.1 系统告警
- **邮件告警**：配置系统邮件服务
- **短信告警**：集成短信服务（可选）
- **监控平台**：使用腾讯云监控或 Prometheus + Grafana

#### 5.3.2 应用告警
- **错误监控**：集成 Sentry 等错误监控服务
- **业务告警**：关键业务指标异常告警

## 6. 回滚方案

### 6.1 版本回退流程

#### 6.1.1 代码回滚
```bash
# 查看提交历史
git log

# 回退到指定版本
git reset --hard <commit hash>

# 重新构建
npm install
npm run build

# 重启服务
systemctl restart nginx
```

#### 6.1.2 配置回滚
```bash
# 备份配置文件
cp /etc/nginx/sites-available/wanxiaotong /etc/nginx/sites-available/wanxiaotong.bak

# 回滚配置
cp /etc/nginx/sites-available/wanxiaotong.bak /etc/nginx/sites-available/wanxiaotong

# 重启 Nginx
systemctl restart nginx
```

### 6.2 数据备份与恢复策略

#### 6.2.1 定期备份
```bash
# 创建备份脚本
cat > /root/backup.sh << 'EOF'
#!/bin/bash

# 备份目录
BACKUP_DIR="/backup/$(date +%Y%m%d)"
mkdir -p $BACKUP_DIR

# 备份项目文件
tar -czf $BACKUP_DIR/wanxiaotong-files.tar.gz /var/www/wanxiaotong

# 备份 Nginx 配置
tar -czf $BACKUP_DIR/nginx-config.tar.gz /etc/nginx

# 备份日志（可选）
tar -czf $BACKUP_DIR/logs.tar.gz /var/log/nginx

# 删除7天前的备份
find /backup -type d -mtime +7 -exec rm -rf {} \;
EOF

# 赋予执行权限
chmod +x /root/backup.sh

# 添加到定时任务
crontab -e
# 添加：0 1 * * * /root/backup.sh
```

#### 6.2.2 数据恢复
```bash
# 恢复项目文件
tar -xzf /backup/20240101/wanxiaotong-files.tar.gz -C /

# 恢复 Nginx 配置
tar -xzf /backup/20240101/nginx-config.tar.gz -C /

# 重启服务
systemctl restart nginx
```

## 7. 性能优化

### 7.1 资源分配优化

#### 7.1.1 Nginx 优化
```nginx
# /etc/nginx/nginx.conf
worker_processes auto;
worker_connections 1024;

http {
    sendfile on;
    tcp_nopush on;
    tcp_nodelay on;
    keepalive_timeout 65;
    
    gzip on;
    gzip_comp_level 6;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

#### 7.1.2 系统优化
```bash
# 增加文件描述符限制
cat >> /etc/security/limits.conf << 'EOF'
* soft nofile 65536
* hard nofile 65536
EOF

# 优化内核参数
cat >> /etc/sysctl.conf << 'EOF'
net.core.somaxconn = 65535
net.ipv4.tcp_max_syn_backlog = 65535
net.ipv4.tcp_fin_timeout = 30
EOF

sysctl -p
```

### 7.2 缓存策略

#### 7.2.1 浏览器缓存
```nginx
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 30d;
    add_header Cache-Control "public, immutable";
}
```

#### 7.2.2 CDN 缓存（可选）
- **腾讯云 CDN**：配置静态资源加速
- **缓存策略**：根据文件类型设置不同的缓存时间

### 7.3 前端优化

#### 7.3.1 构建优化
```bash
# package.json 配置
{
  "scripts": {
    "build": "vite build --mode production"
  }
}
```

#### 7.3.2 代码分割
```javascript
// vite.config.js
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        'vue-vendor': ['vue', 'vue-router', 'pinia'],
        'vant-vendor': ['vant']
      }
    }
  }
}
```

## 8. 部署文档

### 8.1 操作手册

#### 8.1.1 部署前准备
- **服务器准备**：购买云服务器，配置安全组
- **域名准备**：注册域名，配置解析
- **SSL 证书**：申请 SSL 证书

#### 8.1.2 部署步骤
1. **环境搭建**：安装 Node.js、Nginx 等依赖
2. **代码部署**：获取代码，安装依赖，构建项目
3. **配置 Nginx**：创建配置文件，启用配置
4. **安全配置**：配置防火墙，SSL 证书
5. **服务启动**：启动 Nginx 服务
6. **测试验证**：访问网站，测试功能

#### 8.1.3 日常操作
- **代码更新**：拉取最新代码，重新构建，重启服务
- **日志查看**：查看 Nginx 日志，排查问题
- **备份恢复**：定期备份，必要时恢复

### 8.2 维护指南

#### 8.2.1 定期维护
- **系统更新**：每月执行 `apt update && apt upgrade`
- **依赖更新**：定期更新 npm 依赖
- **备份检查**：检查备份是否正常

#### 8.2.2 常见问题处理

| 问题 | 可能原因 | 解决方案 |
|------|---------|----------|
| 网站无法访问 | Nginx 未启动 | `systemctl start nginx` |
|  | 安全组未放行端口 | 配置安全组规则 |
|  | 域名解析未生效 | 检查 DNS 解析 |
| 502 Bad Gateway | Nginx 配置错误 | `nginx -t` 检查配置 |
| 404 错误 | 静态资源路径错误 | 检查 Nginx 配置和文件路径 |
|  | 前端路由配置错误 | 检查 Vue Router 配置 |
| 构建失败 | 依赖安装失败 | 清理缓存，重新安装 |
|  | Node.js 版本不兼容 | 切换到兼容版本 |

### 8.3 紧急响应

#### 8.3.1 故障排查流程
1. **确认问题**：访问网站，确认错误现象
2. **查看日志**：检查 Nginx 错误日志
3. **定位原因**：根据错误信息定位问题
4. **实施修复**：执行修复操作
5. **验证修复**：测试网站是否恢复正常

#### 8.3.2 紧急回滚
1. **停止服务**：`systemctl stop nginx`
2. **回滚代码**：`git reset --hard <commit hash>`
3. **重新构建**：`npm run build`
4. **启动服务**：`systemctl start nginx`
5. **验证服务**：测试网站是否正常

## 9. 部署验证

### 9.1 功能测试
- ✅ 首页加载正常
- ✅ 登录功能（13811111111 / 2024010001）
- ✅ 页面跳转流畅
- ✅ 静态资源加载正常
- ✅ 网络请求成功

### 9.2 性能测试
- **加载速度**：使用 Chrome DevTools 检查
- **响应时间**：使用 `curl -w "%{time_total}" -o /dev/null -s http://your-domain.com`
- **并发测试**：使用 ab 工具测试并发性能

### 9.3 安全测试
- **SSL 检测**：使用 SSL Labs 检测
- **漏洞扫描**：使用安全扫描工具
- **权限测试**：测试文件访问权限

## 10. 总结

本部署方案提供了皖校通项目的完整部署流程，从环境准备到部署完成，涵盖了所有必要的步骤和配置。通过遵循本方案，团队成员可以顺利完成项目的部署工作，确保项目稳定运行。

### 10.1 部署清单
- [ ] 服务器准备
- [ ] 环境搭建
- [ ] 代码部署
- [ ] Nginx 配置
- [ ] 安全配置
- [ ] 服务启动
- [ ] 测试验证
- [ ] 监控配置
- [ ] 备份策略

### 10.2 最佳实践
- **自动化部署**：使用 CI/CD 工具自动化部署流程
- **版本控制**：使用 Git 管理代码版本
- **监控告警**：建立完善的监控告警机制
- **定期备份**：制定定期备份策略
- **安全更新**：及时更新系统和依赖

---

**部署完成后，项目将通过以下地址访问：**
- **HTTP**：http://your-domain.com
- **HTTPS**：https://your-domain.com

**测试账号：**
- **用户**：13811111111 / 2024010001
- **管理员**：13800000000 / admin

祝您部署成功！ 🎉
