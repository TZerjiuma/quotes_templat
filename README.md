前端  pnpm build  重启 docker  8055端口的，别弄错

后端    go build   之后  从之   8054 端口  别弄错 

要连  3306 docker  中  103.30.79.57：3306   root  <数据库密码见服务器 .env，勿入库>

数据库 需要

已经做好了 反代  已经在运行了，   域名 X.ONEBOAT.IO

# Tickforge X — 全球行情 · AI 策略学习

一个基于 Next.js（App Router）的行情 / 策略学习 / 资讯站点：全球市场分类、实时行情、K 线（含 SSE 实时推送）、策略内容、资讯列表，支持简体中文 / 繁體中文 / English 三语，支持子路径（如 `https://oneboat.io/kline`）部署。

---

## ⚠️ 原站声明 / Attribution

本项目的行情数据、图标、插图、资讯与资讯接口均来自 **原站 <https://oneboat.io>**（及其数据服务与原站上游行情接口）。

- **数据与素材版权归原站 <https://oneboat.io> 所有**，本项目仅做界面与交互的二次开发。
- 任何二次分发、部署或开源发布**必须保留本声明**，并在页面显著位置（页脚）保留指向 <https://oneboat.io> 的可见链接与「数据与素材来源」署名。
- 本项目**不授予**原站数据、图标、图片、资讯内容、接口及商标的任何使用权；如需商用或再发布数据，请自行联系原站取得授权。
- 页面页脚已内置署名：`数据与素材来源：oneboat.io`（可通过 `NEXT_PUBLIC_SOURCE_SITE_URL` 修改链接）。

原始站点：<https://oneboat.io>

---

## 功能

- 首页：品牌展示、机构观点、量化模型（5 类策略公式，位于特别鸣谢上方）、特别鸣谢（logo + 名称）
- 全球市场 `/markets`：9 大市场分类卡片，点击进入对应行情
- 行情 `/quotes`：一次拉取全部分类（`/api/market/overview`，每类前 3 条）+ 3 秒轮询、按分类展开全量
- K 线 `/quotes/[code]`：历史 K 线 + SSE 实时推送 + 周期切换 + 行情参数（涨跌、涨跌幅、状态）+ 「问问助手」预测提示词
- 策略学习 `/strategies`、`/strategies/[id]`：列表 + Markdown 详情
- 资讯 `/insights`：新闻列表 + 加载更多
- 未来生态 `/ecosystem`：产品演示视频 + 关键数字 + 生态模块 + 未来路线图 + 三步上手 + 提示词卡片
- 交流 `/careers`：加入社区 / 联系开发者 / 应用下载
- 多语言：`zh_cn` / `zh_tw` / `en`（默认英文），页面文案统一在 `lib/i18n/pages.ts`
- 页面缓存：`lib/page-cache.ts`（localStorage 缓存优先 + 后台刷新）
- 助手：右下角聊天面板（流式回复，`app/api/support/chat`）

## 目录结构

```
app/                    页面与 API 路由（app/api/market/**、app/api/support/**）
components/section-pages/  布局、导航、页脚、助手、提示词卡片等
lib/i18n/               多语言字典（market.ts、pages.ts）
lib/page-cache.ts       客户端页面缓存
lib/base-path.ts        子路径（basePath）工具
lib/market-upstream.ts  上游行情请求代理
API.md                  接口文档（含子路径完整域名）
```

## 本地开发

```bash
npm install
npm run dev          # next dev → http://localhost:3000/kline
```

`.env.local` 需要配置（参考下列键）：

| 变量                                          | 说明                               |
| ------------------------------------------- | -------------------------------- |
| `NEXT_PUBLIC_BASE_PATH`                     | 部署子路径，如 `/kline`；根路径留空           |
| `BASE`                                      | 上游行情服务地址（原站）                     |
| `TOKEN` / `AUTH` / `REF`                    | 上游鉴权与 Referer（服务端使用，勿暴露给前端）      |
| `ANDROID_DOWNLOAD_URL` / `IOS_DOWNLOAD_URL` | 应用下载地址                           |
| `COMMUNITY_URL`                             | 「加入社区」链接，留空回退邮件                  |
| `DEVELOPER_EMAIL`                           | 「联系开发者」邮箱                        |
| `NEXT_PUBLIC_CONTACT_EMAIL`                 | 页脚联系邮箱，留空隐藏                      |
| `NEXT_PUBLIC_SOURCE_SITE_URL`               | 页脚原站署名链接，默认 `https://oneboat.io` |

> `.env*` 已在 `.gitignore` 中忽略，**请勿把 `.env.local`、上游 `TOKEN` 提交到仓库**。

## 部署（子路径 `/kline`）

```bash
npm run build
npm start            # next start（PORT 环境变量控制端口，默认 3000）
```

Nginx 反代保留前缀（SSE 必须关缓冲）：

```nginx
location /kline/ {
  proxy_pass http://127.0.0.1:3000;   # 末尾不要加 /
  proxy_buffering off;
  proxy_read_timeout 3600s;
}
```

接口文档见 [API.md](./API.md)（完整域名示例：`https://oneboat.io/kline/api/...`）。

## License

代码部分采用 MIT License，详见 [LICENSE](./LICENSE)。  
**注意**：MIT 仅覆盖本项目代码；原站 <https://oneboat.io> 的数据、素材、接口、商标不在授权范围内，见上方「原站声明」。  
#� �q�u�o�t�e�s�\_�t�e�m�p�l�a�t��  
�
