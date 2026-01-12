# LangManus Frontend Deployment Guide

本指南將協助您將 LangManus 前端部署到 Vercel，並確保後端正確配置。

## 前端部署（Vercel）

### 步驟 1: 準備代碼

確保您已經將代碼推送到 GitHub：

```bash
git add .
git commit -m "feat: add modern web frontend"
git push origin main
```

### 步驟 2: 部署到 Vercel

1. 前往 [vercel.com](https://vercel.com) 並登入
2. 點擊 "Add New Project"
3. 導入您的 GitHub repository
4. **重要**: 在 "Root Directory" 設定中，選擇 `web` 目錄
5. 配置環境變數（見下方）
6. 點擊 "Deploy"

### 步驟 3: 配置環境變數

在 Vercel 專案設定中，添加以下環境變數：

| 變數名稱 | 值 | 說明 |
|---------|-----|------|
| `NEXT_PUBLIC_API_URL` | `https://your-backend-url.com` | 您的後端 API URL |

**注意**: 將 `https://your-backend-url.com` 替換為您實際的後端部署 URL。

## 後端部署要求

### 必須的後端環境變數

您的後端需要以下環境變數才能正常運作：

#### LLM 配置

```env
# 推理 LLM (用於複雜推理任務)
REASONING_MODEL=qwq-plus
REASONING_API_KEY=sk-xxx
REASONING_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1

# 基礎 LLM (用於簡單任務)
BASIC_MODEL=qwen-max-latest
BASIC_API_KEY=sk-xxx
BASIC_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1

# 視覺語言 LLM (用於圖像理解)
VL_MODEL=qwen2.5-vl-72b-instruct
VL_API_KEY=sk-xxx
VL_BASE_URL=https://dashscope.aliyuncs.com/compatible-mode/v1
```

#### 工具 API 金鑰

```env
# Tavily (網頁搜尋) - 必需
TAVILY_API_KEY=tvly-xxx

# Jina (神經搜尋) - 可選，提供更高的速率限制
JINA_API_KEY=optional
```

#### 應用程式設定

```env
# 生產環境設定
DEBUG=False
APP_ENV=production
```

### 如何獲取 API 金鑰

#### 1. LLM API 金鑰 (Qwen/QwQ 模型)

**選項 A: Alibaba Cloud DashScope (推薦)**
- 前往 [DashScope](https://dashscope.aliyuncs.com/)
- 註冊帳號
- 在控制台中創建 API 金鑰
- 支援模型: qwen-max, qwq-plus, qwen2.5-vl 等

**選項 B: OpenAI**
- 前往 [OpenAI Platform](https://platform.openai.com/)
- 註冊並創建 API 金鑰
- 修改配置使用 OpenAI 模型

**選項 C: DeepSeek**
- 前往 [DeepSeek](https://www.deepseek.com/)
- 註冊並獲取 API 金鑰
- 支援高性能推理模型

#### 2. Tavily API 金鑰 (必需)

- 前往 [Tavily](https://tavily.com/)
- 註冊帳號（提供免費方案）
- 在控制台中獲取 API 金鑰
- 用於網頁搜尋功能

#### 3. Jina API 金鑰 (可選)

- 前往 [Jina AI](https://jina.ai/)
- 註冊帳號
- 獲取 API 金鑰以提高速率限制
- 用於增強搜尋性能

### 推薦的後端部署平台

1. **Railway** ([railway.app](https://railway.app/))
   - 優點: 簡單易用，支援 PostgreSQL
   - 適合: 中小型應用

2. **Render** ([render.com](https://render.com/))
   - 優點: 提供免費方案，適合 Python 應用
   - 適合: 開發和小型生產環境

3. **Fly.io** ([fly.io](https://fly.io/))
   - 優點: 全球邊緣部署
   - 適合: 需要低延遲的應用

4. **Google Cloud Run** ([cloud.google.com/run](https://cloud.google.com/run))
   - 優點: Serverless，自動擴展
   - 適合: 生產級應用

5. **AWS ECS/Fargate** ([aws.amazon.com/ecs](https://aws.amazon.com/ecs/))
   - 優點: 企業級容器服務
   - 適合: 大型生產環境

## CORS 配置

確保您的後端允許來自 Vercel 前端的請求。在後端的 `src/api/app.py` 中檢查 CORS 配置：

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # 本地開發
        "https://your-vercel-app.vercel.app",  # 您的 Vercel URL
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**重要**: 將 `https://your-vercel-app.vercel.app` 替換為您實際的 Vercel 應用 URL。

## 環境變數摘要

### 前端（Vercel）需要的環境變數

僅需 **1 個**環境變數：

- ✅ `NEXT_PUBLIC_API_URL` - 後端 API URL

### 後端（伺服器/容器）需要的環境變數

共需 **11 個**環境變數：

#### LLM 配置（9 個）
- ✅ `REASONING_MODEL` - 推理模型名稱
- ✅ `REASONING_API_KEY` - 推理模型 API 金鑰
- ✅ `REASONING_BASE_URL` - 推理模型 API 端點
- ✅ `BASIC_MODEL` - 基礎模型名稱
- ✅ `BASIC_API_KEY` - 基礎模型 API 金鑰
- ✅ `BASIC_BASE_URL` - 基礎模型 API 端點
- ✅ `VL_MODEL` - 視覺模型名稱
- ✅ `VL_API_KEY` - 視覺模型 API 金鑰
- ✅ `VL_BASE_URL` - 視覺模型 API 端點

#### 工具 API（1 必需 + 1 可選）
- ✅ `TAVILY_API_KEY` - Tavily 搜尋 API 金鑰 **(必需)**
- 🔄 `JINA_API_KEY` - Jina 神經搜尋 API 金鑰（可選）

#### 應用設定（2 個）
- ✅ `DEBUG` - 設為 `False` (生產環境)
- ✅ `APP_ENV` - 設為 `production`

## 部署檢查清單

### 前端部署前

- [ ] 代碼已推送到 GitHub
- [ ] 在 Vercel 中選擇 `web` 目錄作為根目錄
- [ ] 設定 `NEXT_PUBLIC_API_URL` 環境變數
- [ ] 確認後端 URL 可訪問（HTTPS）

### 後端部署前

- [ ] 取得所有必需的 API 金鑰
- [ ] 設定所有 11 個（或 12 個）環境變數
- [ ] 確認後端可通過 HTTPS 訪問
- [ ] 配置 CORS 允許 Vercel 域名
- [ ] 測試 `/api/chat/stream` 端點

### 部署後驗證

- [ ] 前端可以正常訪問
- [ ] 前端可以連接到後端
- [ ] 可以發送消息並收到回應
- [ ] Agent 活動可視化正常顯示
- [ ] 串流功能正常工作

## 故障排除

### 問題: 前端無法連接後端

**解決方案:**
1. 檢查 `NEXT_PUBLIC_API_URL` 是否正確設定
2. 確認後端 URL 使用 HTTPS
3. 檢查後端 CORS 配置
4. 在瀏覽器控制台查看錯誤訊息

### 問題: 後端啟動失敗

**解決方案:**
1. 確認所有必需的環境變數已設定
2. 檢查 API 金鑰是否有效
3. 查看後端日誌以獲取詳細錯誤
4. 確認 Python 版本為 3.12+

### 問題: 串流不工作

**解決方案:**
1. 確認後端支援 SSE (Server-Sent Events)
2. 檢查網路是否阻擋 SSE 連接
3. 在瀏覽器開發者工具中查看網路請求
4. 確認後端 `/api/chat/stream` 端點正常

## 成本估算

### API 使用成本

- **Alibaba Cloud DashScope**:
  - 免費額度: 每月 100 萬 tokens
  - 付費: 約 $0.002-0.02 / 1K tokens

- **Tavily API**:
  - 免費方案: 每月 1000 次搜尋
  - 付費: $0.001-0.01 / 次搜尋

### 託管成本

- **Vercel (前端)**:
  - 免費方案: 100GB 頻寬/月
  - Pro: $20/月

- **Railway (後端)**:
  - 免費方案: $5 credit/月
  - 付費: $5-20/月

## 支援

如有問題，請：
- 查看 `web/README.md` 中的詳細文檔
- 在 GitHub 上提交 Issue
- 加入社群討論

祝您部署順利！🚀
