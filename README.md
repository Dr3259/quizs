# Firebase Studio (人生大事评测)

这是一个在 Firebase Studio 中使用的 NextJS 入门项目。

要开始使用，请查看 `src/app/page.tsx`。

## 应用简介

人生大事评测是一个通过 AI 生成的深度问答，帮助用户审视自身对婚姻、生育及为人父母等人生重要阶段的准备度和成熟度的应用。

### 主要功能

*   **AI 深度问答生成**：根据用户选择的主题和人生阶段，AI 自动生成相关的思考性问答题目和解析。
*   **个性化体验**：为处于不同人生阶段或关系状态的用户提供有针对性的内容。
*   **用户账户系统**：支持用户注册登录，保存问答记录和偏好（部分功能规划中）。
*   **进度追踪与回顾**：记录用户选择，提供问答回顾和参考解析，帮助用户进行自我评估和反思。

### 技术栈

*   Next.js (App Router)
*   React
*   TypeScript
*   Tailwind CSS
*   ShadCN UI
*   Genkit (用于 AI 功能)
*   Firebase (用于认证)

## 快速开始

### 前提条件

*   Node.js (建议 LTS 版本)
*   npm 或 yarn

### 安装依赖

```bash
npm install
# 或者
yarn install
```

### 运行开发服务器

```bash
npm run dev
# 或者
yarn dev
```

应用将在 `http://localhost:9002` (或您配置的其他端口) 启动。

### Genkit 开发流程 (可选)

如果您需要修改或开发 AI 相关功能 (Genkit flows):

```bash
npm run genkit:dev
# 或者，带文件监听：
npm run genkit:watch
```

### 构建生产版本

```bash
npm run build
npm run start
```

## 项目结构 (src 目录)

*   `ai/`：包含所有 Genkit AI 相关逻辑。
    *   `flows/`：定义具体的 AI 流程 (例如问答生成)。
    *   `genkit.ts`：Genkit 初始化和配置。
*   `app/`：Next.js App Router 页面和布局。
    *   `(auth)/`：认证相关页面 (登录、注册)。
    *   `generate-quiz/`：问答生成页面。
    *   `quiz/`：进行问答和查看结果的页面。
    *   `layout.tsx`：根布局。
    *   `page.tsx`：首页。
    *   `globals.css`：全局 CSS 和 Tailwind 主题配置。
*   `components/`：可复用的 UI 组件。
    *   `auth/`：认证表单组件。
    *   `layout/`：布局组件 (如页眉)。
    *   `quiz/`：问答相关组件。
    *   `ui/`：ShadCN UI 基础组件。
*   `context/`：React Context API 实现。
    *   `AuthContext.tsx`：用户认证状态管理。
    *   `QuizContext.tsx`：问答状态管理。
*   `hooks/`：自定义 React Hooks。
*   `lib/`：通用库和工具函数。
    *   `firebase.ts`：Firebase 初始化和配置。
    *   `utils.ts`：通用工具函数。

## 环境变量

应用可能需要配置 Firebase 相关的环境变量。请参考 `src/lib/firebase.ts` 中的 `firebaseConfig` 对象。建议将敏感信息存储在 `.env.local` 文件中 (此文件不应提交到版本控制)。

示例 `.env.local`:

```
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
# NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_measurement_id (可选)
```

## 贡献

欢迎提出问题和贡献代码！
