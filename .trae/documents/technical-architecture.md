## 1. 架构设计

```mermaid
graph TD
    A["用户浏览器"] --> B["React 前端应用"]
    B --> C["Zustand 状态管理"]
    C --> D["LocalStorage 持久化"]
    B --> E["路由层 (react-router-dom)"]
    E --> F["图鉴列表页"]
    E --> G["邮票录入页"]
    E --> H["收藏统计页"]
```

纯前端应用，无需后端服务，数据存储于浏览器 LocalStorage。

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **状态管理**：Zustand
- **路由方案**：react-router-dom v6
- **图标库**：lucide-react
- **数据持久化**：浏览器 LocalStorage
- **图表展示**：纯 CSS 实现柱状图和进度条（轻量级，无需第三方图表库）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| `/` | 图鉴列表页（首页），展示邮票网格、筛选排序功能 |
| `/add` | 邮票录入页，上传图片并填写邮票信息 |
| `/stats` | 收藏统计页，展示数量、估值、系列完成度 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    STAMP {
        string id "主键，UUID"
        string imageData "图片Base64数据"
        string country "发行国家"
        number year "发行年份"
        string denomination "面值（含货币符号）"
        string themes "主题标签（逗号分隔）"
        number purchasePrice "购买价格（元）"
        string series "所属系列（可选）"
        Date createdAt "录入时间"
    }
```

### 4.2 TypeScript 类型定义

```typescript
interface Stamp {
  id: string;
  imageData: string;
  country: string;
  year: number;
  denomination: string;
  themes: string[];
  purchasePrice: number;
  series?: string;
  createdAt: string;
}

interface FilterState {
  country?: string;
  yearFrom?: number;
  yearTo?: number;
  themes?: string[];
}

type SortField = 'year' | 'denomination' | 'purchasePrice' | 'createdAt';
type SortOrder = 'asc' | 'desc';
```

## 5. 项目目录结构

```
src/
├── components/          # 可复用组件
│   ├── StampCard.tsx        # 邮票卡片组件
│   ├── StampFilter.tsx      # 筛选栏组件
│   ├── ImageUploader.tsx    # 图片上传组件
│   ├── StatCard.tsx         # 统计数据卡片
│   ├── SeriesProgress.tsx   # 系列完成度进度条
│   └── NavBar.tsx           # 顶部导航栏
├── pages/               # 页面组件
│   ├── Gallery.tsx          # 图鉴列表页
│   ├── AddStamp.tsx         # 邮票录入页
│   └── Statistics.tsx       # 收藏统计页
├── store/               # 状态管理
│   └── useStampStore.ts     # Zustand store
├── types/               # 类型定义
│   └── index.ts
├── utils/               # 工具函数
│   ├── constants.ts         # 常量（国家列表、主题预设等）
│   └── helpers.ts           # 辅助函数（格式化、计算等）
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 核心模块说明

### 6.1 状态管理（Zustand）
- `stamps: Stamp[]` — 邮票数据数组
- `addStamp(stamp: Stamp)` — 新增邮票
- `deleteStamp(id: string)` — 删除邮票
- `updateStamp(id: string, data: Partial<Stamp>)` — 更新邮票
- 自动同步到 LocalStorage（使用 persist 中间件）

### 6.2 图片上传
- 使用 `<input type="file" accept="image/*" capture="environment">` 同时支持拍照和文件选择
- FileReader 转 Base64 存储
- 前端压缩（Canvas 等比缩放至最大 1024px）后再存储

### 6.3 筛选排序逻辑
- 筛选：按国家精确匹配、年份区间过滤、主题标签包含匹配
- 排序：支持多字段升序/降序，默认按录入时间倒序

### 6.4 统计计算
- 总数量：`stamps.length`
- 总估值：`stamps.reduce((sum, s) => sum + s.purchasePrice, 0)`
- 系列完成度：按国家/主题分组计算比例，预估总数采用已有系列推断或用户设定
