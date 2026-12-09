# Weather Web App

轻量级纯前端天气 Web 应用，打开页面自动定位并展示当日实时天气与逐小时预报。

## 功能特性

- **自动定位加载**：首次打开自动通过浏览器 Geolocation API 获取当前位置；若拒绝定位，自动回退至默认城市（香港）。
- **当日天气总览**：当前温度、天气状态、最高/最低温、体感温度、相对湿度、风速、降水概率、紫外线指数、日出/日落时间。
- **今日逐小时预报**：横向展示全天 24 小时温度与降水概率，自动滚动高亮当前时段。
- **动态主题背景**：根据当前天气状态与昼夜自动切换背景渐变（晴天、夜间、多云、雨天、雪天、雷暴）。
- **城市搜索**：支持中英文城市名搜索切换，基于 Open-Meteo 免费接口，无需申请 API Key。

## 运行方式

方式 1：直接用浏览器打开 `weather/index.html`。

方式 2：在 `weather/` 目录下启动本地静态服务（推荐，避免部分浏览器对 `file://` 协议限制定位权限）：

```bash
cd weather
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 部署到 Vercel

本项目为零构建纯静态站点，已包含 `vercel.json`，可直接通过以下任一方式部署：

### 方式 A：Vercel CLI（最快）

```bash
cd weather
npx vercel --prod
```

### 方式 B：GitHub + Vercel 控制台

1. 将 `weather/` 推送为独立 GitHub 仓库（或推送整个工作区）。
2. 在 Vercel 控制台点击 **Add New → Project** 并导入仓库。
3. **Framework Preset** 选择 `Other`，**Build Command** 和 **Output Directory** 均留空。
   - 若推送的是整个工作区，将 **Root Directory** 设为 `weather`。
4. 点击 **Deploy** 即可上线（Vercel 自动提供 HTTPS，浏览器定位可直接生效）。

## 部署到 Vercel

本项目为零构建纯静态站点，已包含 `vercel.json`，可直接通过以下任一方式部署：

### 方式 A：Vercel CLI（最快）

```bash
cd weather
npx vercel --prod
```

### 方式 B：GitHub + Vercel 控制台

1. 将 `weather/` 推送为独立 GitHub 仓库（或推送整个工作区）。
2. 在 Vercel 控制台点击 **Add New → Project** 并导入仓库。
3. **Framework Preset** 选择 `Other`，**Build Command** 和 **Output Directory** 均留空。
   - 若推送的是整个工作区，将 **Root Directory** 设为 `weather`。
4. 点击 **Deploy** 即可上线（Vercel 自动提供 HTTPS，浏览器定位可直接生效）。

## 部署到 Vercel

本项目为零构建纯静态站点，已包含 `vercel.json`，可直接通过以下任一方式部署：

### 方式 A：Vercel CLI（最快）

```bash
cd weather
npx vercel --prod
```

### 方式 B：GitHub + Vercel 控制台

1. 将 `weather/` 推送为独立 GitHub 仓库（或推送整个工作区）。
2. 在 Vercel 控制台点击 **Add New → Project** 并导入仓库。
3. **Framework Preset** 选择 `Other`，**Build Command** 和 **Output Directory** 均留空。
   - 若推送的是整个工作区，将 **Root Directory** 设为 `weather`。
4. 点击 **Deploy** 即可上线（Vercel 自动提供 HTTPS，浏览器定位可直接生效）。
