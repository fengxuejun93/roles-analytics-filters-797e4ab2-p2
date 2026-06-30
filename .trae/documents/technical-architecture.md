## 1. 架构设计

```mermaid
flowchart TB
    subgraph Frontend["前端 React"]
        Pages["页面层"]
        Components["组件层"]
        Store["状态管理 Zustand"]
        MockData["本地模拟数据"]
    end
    Pages --> Components
    Components --> Store
    Store --> MockData
```

纯前端应用，所有数据通过本地模拟数据驱动，Zustand 管理全局状态。

## 2. 技术说明

- 前端：React 18 + TypeScript + TailwindCSS 3 + Vite
- 初始化工具：vite-init
- 后端：无
- 数据库：无，使用本地模拟数据

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 货品列表首页，含筛选和角色切换 |
| /item/:id | 货品详情页，角色差异化操作区 |
| /admin | 平台运营面板，违规审核与统计 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    Item ||--o{ ExchangeIntent : receives
    User ||--o{ Item : publishes
    User ||--o{ ExchangeIntent : sends
    User ||--o{ Favorite : creates
    Item ||--o{ Favorite : has

    Item {
        string id PK
        string title
        string description
        string city
        string condition
        string expectedCategory
        string imageUrl
        string publisherId
        string status
        string violationReason
    }
    ExchangeIntent {
        string id PK
        string itemId FK
        string buyerId
        string message
        string status
    }
    Favorite {
        string id PK
        string itemId FK
        string userId
    }
```

### 4.2 模拟数据定义

- 8-10 条货品数据，覆盖不同城市/品类/成色/状态
- 部分货品故意缺少城市、成色或期望品类字段
- 包含已下架和已违规状态的数据
- 3 个模拟用户分别对应三种角色
- 模拟意向和收藏数据

## 5. 状态管理设计

使用 Zustand 创建全局 Store：
- `currentRole`：当前角色（publisher / buyer / operator）
- `items`：货品列表
- `intents`：置换意向列表
- `favorites`：收藏列表
- `filters`：筛选条件
- `toast`：提示消息
- 各操作 action：切换角色、编辑货品、下架/上架、收藏/取消、发起/取消意向、标记违规/恢复等
