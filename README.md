# 班級備忘錄系統 (Class Memo System)

一個 Discord 主題的匿名班級訊息分享平台，具有日曆整合和即時互動功能。

## 功能特色

### 1. 匿名訊息提交
- 任何人可以匿名提交班級訊息
- 支援四種分類：學校/功課/生活/其他
- 可標注日期，自動同步到日曆

### 2. 瀑布流顯示
- 首頁以卡片式瀑布流顯示所有訊息
- 最新訊息顯示在最上方
- 響應式設計，完美適配手機

### 3. 互動功能
- 每條訊息可點擊「+1」表示瞭解
- 即時顯示 +1 數量
- 防止重複點擊

### 4. 分類篩選
- 頂部有分類篩選器（全部/學校/功課/生活/其他）
- 即時過濾顯示
- 視覺化分類標籤

### 5. 日曆整合
- 側邊欄顯示互動式日曆
- 有訊息的日期會標記圓點
- 點擊日期顯示當日事件
- 日曆事件與備忘錄同步

### 6. 數據統計
- 即時統計各分類訊息數量
- 顯示總 +1 數量
- 視覺化數據面板

### 7. Discord 主題設計
- 採用 Discord 的深色主題配色
- 卡片式佈局
- 現代化 UI/UX 設計

## 技術架構

### 後端 (Backend)
- **Node.js** + **Express** 框架
- **SQLite** 數據庫（無需額外安裝）
- RESTful API 設計
- 自動數據庫初始化

### 前端 (Frontend)
- **React** 18 + **Styled Components**
- **Axios** 用於 API 呼叫
- **React Calendar** 日曆組件
- **React Icons** 圖標庫
- **date-fns** 日期處理

### 數據庫結構
```sql
memos 表:
- id: 主鍵
- content: 訊息內容
- category: 分類 (school/homework/life/other)
- date: 日期
- upvotes: +1 數量
- created_at: 創建時間

calendar_events 表:
- id: 主鍵
- memo_id: 關聯的備忘錄 ID
- date: 日期
- title: 事件標題
```

## 安裝與運行

### 前置需求
- Node.js (v14 或更高版本)
- npm 或 yarn

### 安裝步驟

1. **克隆專案並進入目錄**
```bash
cd "talk-app"
```

2. **安裝後端依賴**
```bash
npm install
```

3. **安裝前端依賴**
```bash
cd client
npm install
cd ..
```

4. **啟動開發服務器**

**選項 A：分別啟動**
```bash
# 終端 1：啟動後端
npm start

# 終端 2：啟動前端
cd client
npm start
```

**選項 B：使用開發模式（推薦）**
```bash
# 安裝開發依賴
npm install -g nodemon concurrently

# 啟動完整應用
npm run dev:full
```

5. **訪問應用**
- 前端：http://localhost:3000
- 後端 API：http://localhost:5000

## API 端點

### GET `/api/memos`
獲取所有備忘錄
- 查詢參數：`category` (可選，篩選分類)

### POST `/api/memos`
創建新備忘錄
- 請求體：`{ content, category, date }`

### POST `/api/memos/:id/upvote`
為備忘錄 +1
- 路徑參數：`id` (備忘錄 ID)

### GET `/api/calendar`
獲取日曆事件

### GET `/api/stats`
獲取統計數據

## 專案結構

```
talk-app/
├── server.js                 # 後端主文件
├── package.json             # 後端依賴
├── database.sqlite          # SQLite 數據庫（自動生成）
├── README.md               # 說明文件
├── client/                 # React 前端
│   ├── public/
│   │   └── index.html      # HTML 模板
│   ├── src/
│   │   ├── App.js          # 主應用組件
│   │   ├── index.js        # 入口文件
│   │   └── components/     # 可重用組件
│   │       ├── MemoCard.js     # 備忘錄卡片
│   │       ├── MemoForm.js     # 表單組件
│   │       ├── CategoryFilter.js # 分類篩選器
│   │       └── StatsPanel.js    # 統計面板
│   └── package.json        # 前端依賴
└── setup.bat              # Windows 安裝腳本
```

## 部署

### 生產環境構建
```bash
# 構建前端
cd client
npm run build
cd ..

# 啟動生產服務器
NODE_ENV=production npm start
```

### 環境變量
- `PORT`: 服務器端口（默認 5000）
- `NODE_ENV`: 環境模式（development/production）

## 使用說明

1. **提交新備忘錄**
   - 在表單中輸入內容
   - 選擇分類（學校/功課/生活/其他）
   - 選擇日期
   - 點擊「匿名提交」

2. **瀏覽備忘錄**
   - 瀑布流顯示所有訊息
   - 使用頂部篩選器過濾分類
   - 點擊「+1」表示瞭解

3. **使用日曆**
   - 查看有事件的日期（標記圓點）
   - 點擊日期查看當日事件
   - 事件與備忘錄自動同步

4. **查看統計**
   - 頂部顯示各分類數量
   - 顯示總 +1 數量
   - 即時更新

## 技術特色

- **完全匿名**: 無需登錄，保護隱私
- **實時更新**: 自動刷新最新訊息
- **離線支持**: SQLite 數據庫，無需網絡服務
- **響應式設計**: 完美適配手機和桌面
- **持久化存儲**: 數據保存到本地數據庫
- **錯誤處理**: 完整的錯誤處理和用戶反饋

## 故障排除

### 常見問題

1. **端口被佔用**
   - 修改 `server.js` 中的 `PORT` 變量
   - 或使用 `PORT=5001 npm start`

2. **依賴安裝失敗**
   - 清除 npm 緩存：`npm cache clean --force`
   - 刪除 `node_modules` 和 `package-lock.json` 後重試

3. **數據庫錯誤**
   - 刪除 `database.sqlite` 文件後重啟服務器
   - 檢查文件寫入權限

### 開發者工具
- 後端日誌：查看控制台輸出
- 前端開發者工具：React DevTools
- 網絡請求：瀏覽器 Network 面板

## 貢獻指南

歡迎提交 Issue 和 Pull Request！

## 許可證

MIT License