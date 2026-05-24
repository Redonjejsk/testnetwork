# 金文网络 - 部署指南

## 🎯 部署到 Vercel（免费）

本指南将帮助您将金文网络网站部署到 Vercel，让任何人都可以通过互联网访问。

---

## 📋 部署步骤

### 第一步：创建 GitHub 账号

1. 访问 [GitHub](https://github.com/)
2. 点击 "Sign up" 注册账号
3. 填写用户名、邮箱、密码
4. 完成邮箱验证

### 第二步：创建代码仓库

1. 登录 GitHub 后，点击右上角 "+" → "New repository"
2. 填写仓库信息：
   - Repository name: `jinwen-network`
   - Description: `金文网络企业网站`
   - 选择 "Public"（公开仓库，Vercel 才能访问）
   - 勾选 "Add a README file"
3. 点击 "Create repository"

### 第三步：上传网站代码

**方法一：通过网页上传（简单）**

1. 进入刚创建的仓库页面
2. 点击 "Add file" → "Upload files"
3. 将 `jinwen-network` 文件夹内的**所有文件**拖拽到上传区域：
   - `index.html`
   - `admin/` 文件夹
   - `css/` 文件夹
   - `js/` 文件夹
   - `vercel.json`
4. 填写提交信息："Initial commit"
5. 点击 "Commit changes"

**方法二：通过 Git 上传（推荐）**

如果您安装了 Git Bash 或 Git Desktop：
```bash
# 进入项目目录
cd jinwen-network

# 初始化 Git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 添加远程仓库（替换 YOUR_USERNAME 为您的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/jinwen-network.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 第四步：部署到 Vercel

1. 访问 [Vercel](https://vercel.com/)
2. 点击 "Sign Up" 注册（可用 GitHub 账号登录）
3. 授权 GitHub 访问
4. 点击 "Add New Project"（添加新项目）
5. 在列表中找到 `jinwen-network` 仓库
6. 点击 "Import"（导入）
7. 配置项目：
   - Framework Preset: `Other`（其他）
   - Build Command: （留空）
   - Output Directory: `/`（根目录）
8. 点击 "Deploy"（部署）
9. 等待 1-2 分钟，部署完成！

### 第五步：访问您的网站

部署成功后，Vercel 会提供一个免费域名：
```
https://jinwen-network.vercel.app
```

您可以将这个链接分享给任何人！

---

## 🔧 自定义域名（可选）

如果需要使用自己的域名（如 jinwen.com）：

1. 在 Vercel 项目设置中找到 "Domains"
2. 添加您的域名
3. 按照提示配置 DNS 记录
4. 等待验证通过

---

## 🔄 更新网站内容

1. 修改本地代码
2. 推送到 GitHub
3. Vercel 会**自动重新部署**，无需手动操作

---

## 📱 管理后台使用

1. 访问：`https://您的域名/admin/login.html`
2. 用户名：`admin`
3. 密码：`jinwen@2024`

---

## ❓ 常见问题

**Q: 部署需要收费吗？**
A: 不需要，Vercel 免费版完全够用。

**Q: 访问速度怎么样？**
A: Vercel 使用全球 CDN 加速，访问速度很快。

**Q: 新闻数据存储在哪里？**
A: 目前存储在浏览器 LocalStorage 中，更换设备后数据不会同步。如需持久化存储，可以连接数据库。

---

## 📞 获取帮助

如果部署过程中遇到问题，请检查：
1. GitHub 仓库是否设置为 Public
2. 所有文件是否都已上传
3. Vercel 是否正确连接到 GitHub 仓库

---

**祝部署成功！🎉**
