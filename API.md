# Tickforge X 行情接口文档

**站点地址**：`https://oneboat.io/kline`
**接口前缀**：`https://oneboat.io/kline/api`

> 说明：项目部署在子路径 `/kline` 下（Next.js `basePath`），所有页面、静态资源和接口都带这个前缀。如果你部署在其他路径或根路径，把 `https://oneboat.io/kline` 换成你的实际地址即可。

## 通用约定

| 项 | 说明 |
|---|---|
| 请求方式 | 全部 `GET`（`/api/support/chat` 除外，本文件不涉及） |
| 语言 `lang` | `zh_cn`（简体）/ `zh_tw`（繁體）/ `en`（English），**默认 `en`** |
| 传语言方式 | query `?lang=` 或请求头 `X-Lang`。各接口优先级见单个接口说明 |
| 认证 | 上游 `TOKEN` 由服务端注入，**前端不需要带 token** |
| 缓存 | 行情类接口均设 `cache: "no-store"`，建议客户端自己缓存（页面已用 localStorage） |
| 加密 | **无加密**，明文 JSON / SSE，不需要解密，见文末「响应解析说明」 |

### 统一错误格式

```json
{ "code": 400, "msg": "code is required", "data": null, "ts": 1798169000 }
```

| HTTP | code | 场景 |
|---|---|---|
| 400 | 400 | 参数缺失 / 非法（语言、topic、page、size、code、id） |
| 500 | 500 | 服务端未配置上游 `BASE` |
| 502 | 502 | 上游不可达 / 超时（10s） |
| 上游原样 | 上游原样 | 上游返回非 200 时直接透传上游状态码和 body |

### 支持的分类 `cat` / `code`

`metals`（金属）、`energy`（能源）、`futures`（期货）、`forex`（外汇）、`crypto`（加密货币）、`northamerica`（北美）、`europe`（欧洲）、`asia`（亚洲）、`latam`（拉美）

---

## 1. 产品（市场分类）列表

`GET https://oneboat.io/kline/api/market/tabs`

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `lang` | 否 | `en` | 翻译语言（query 优先，其次 `X-Lang` 头） |

**返回**

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "lang": "zh_cn",
    "list": [
      {
        "id": 11,
        "code": "crypto",
        "name": "加密货币",
        "icon": "https://dns.oneboat.io/uploads/icon/images/crypto.png",
        "description": "加密货币市场全天 24 小时不间断交易…",
        "sort": 1,
        "is_recommend": 1
      }
    ],
    "total": 9
  },
  "ts": 1798169000
}
```

| 字段 | 类型 | 说明 |
|---|---|---|
| `list[].code` | string | 分类代码，后续接口的 `{cat}` 用它 |
| `list[].name` | string | 分类名（已按 `lang` 翻译） |
| `list[].icon` | string | 分类图标，可能为空 |
| `list[].sort` | number | 排序，升序 |
| `list[].is_recommend` | 0 \| 1 | 是否推荐 |
| `total` | number | 分类总数（9） |

---

## 2. 行情总览（9 个分类 × 每类前 N 条，一次全拿）

`GET https://oneboat.io/kline/api/market/overview`

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `lang` | 否 | `en` | 翻译语言（query 优先，其次 `X-Lang` 头） |
| `size` | 否 | `3` | 每个分类取前几个，范围 1~20，越界自动收敛 |

**返回**

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "lang": "zh_cn",
    "size": 3,
    "total": 9,
    "list": [
      {
        "id": 11,
        "code": "crypto",
        "name": "加密货币",
        "icon": "https://dns.oneboat.io/uploads/icon/images/crypto.png",
        "description": "加密货币市场全天 24 小时不间断交易…",
        "total": 55,
        "list": [
          {
            "id": 665,
            "code": "btc_usdt",
            "type": "crypto",
            "type_name": "加密货币",
            "show_name": "比特币",
            "logo": "https://…/btc.svg",
            "Price": "49050.5000",
            "Diff": "-305.8000",
            "DiffRate": "-0.0062",
            "is_deal": 0,
            "is_rise": 1
          }
        ]
      }
    ]
  },
  "ts": 1798169000
}
```

| 字段 | 类型 | 说明 |
|---|---|---|
| `data.list` | array | 9 个分类，**按分类顺序返回**（不要再排序） |
| `list[].total` | number | 该分类下行情总条数 |
| `list[].list` | array | 该分类前 `size` 条行情，字段同下方行情表 |

实测 9 个分类前 3 条：`crypto → 比特币/以太坊/Chainlink`、`matal → 白银/美铜/伦铜`、`energy → 纽约原油/布伦特原油/美国天然气`、`futures → 美国玉米/大豆/美黄豆油`、`forex → 美元人民币/美元欧元/美元港币`、`usa → 苹果/特斯拉/英伟达`、`eup → 汇丰控股/联合利华/阿斯利康`、`asia → 台积电/鸿海/台达电`、`la → 美客多/巴西石油/淡水河谷`。

---

## 3. 单个分类行情（分页 / 拉全量）

`GET https://oneboat.io/kline/api/market/quotes/{cat}`

`{cat}` 取分类 `code`（如 `crypto`、`hf_` 分类请取分类列表里的 `code` 小写），大小写不敏感。

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `lang` | 否 | `en` | 翻译语言（`X-Lang` 头优先，其次 query `lang`） |
| `page` | 否 | `1` | 页码，≥1 |
| `size` | 否 | 上游默认 | 每页条数；传 `max(total, 3)` 可一次拉全量 |

**返回**

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "list": [
      {
        "id": 665,
        "code": "btc_usdt",
        "type": "crypto",
        "type_name": "加密货币",
        "show_name": "比特币",
        "logo": "https://…/btc.svg",
        "Price": "49050.5000",
        "Diff": "-305.8000",
        "DiffRate": "-0.0062",
        "is_deal": 0,
        "is_rise": 1
      }
    ],
    "total": 55,
    "page": 1,
    "size": 3
  },
  "ts": 1798169000
}
```

### 行情条目字段（overview / quotes 共用）

| 字段 | 类型 | 说明 |
|---|---|---|
| `id` | number\|string | 行情唯一 id |
| `code` | string | 品种代码（如 `btc_usdt`、`hf_GC`），K 线接口的 `code` 用它 |
| `type` | string | 所属分类 code |
| `type_name` | string | 分类名（已翻译） |
| `show_name` | string | 品种展示名（已翻译，优先展示） |
| `logo` | string \| null | 品种图标，可能为空 |
| `Price` | string | **当前价（字符串数字）**，需 `Number()` 后使用 |
| `Diff` | string | 涨跌额（字符串数字），可能为负 |
| `DiffRate` | string | 涨跌幅**比率**（`-0.0062` = `-0.62%`），×100 才是百分比 |
| `is_deal` | 0 \| 1 | `1` = 休市（此时涨跌视为 0） |
| `is_rise` | 0 \| 1 \| 2 | 涨跌方向标记（`1` 上涨） |

---

## 4. K 线历史

`GET https://oneboat.io/kline/api/market/kline`

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `code` | **是** | — | 品种代码，如 `btc_usdt`、`hf_GC`；缺失返回 400 `code is required` |
| `interval` | 否 | 上游默认 | 周期：`1` `5` `15` `30` `60` `d`（分钟 / 日线），原样透传 |
| `num` | 否 | 上游默认（页面用 100） | 返回条数，原样透传 |

**返回**

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "list": [
      { "t": 1798168800, "o": 49100.5, "h": 49180.0, "l": 48980.0, "c": 49050.5 }
    ],
    "bar": { "t": 1798168800, "o": 49100.5, "h": 49180.0, "l": 48980.0, "c": 49050.5 }
  },
  "ts": 1798169000
}
```

| 字段 | 说明 |
|---|---|
| `list[]` | 历史 K 线，按时间升序 |
| `bar` | 可选，最新一根（可能不存在） |
| `t` | 时间戳（**秒**，JS 用需 ×1000） |
| `o / h / l / c` | 开 / 高 / 低 / 收 |

---

## 5. 最新一根 K 线

`GET https://oneboat.io/kline/api/market/latest`

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `code` | **是** | — | 品种代码，缺失返回 400 `code is required` |
| `interval` | 否 | 上游默认 | 同 K 线周期 |

**返回**：`data.bar`，结构同上。

---

## 6. K 线实时推送（SSE）

`GET https://oneboat.io/kline/api/market/sse/kline`

`Content-Type: text/event-stream`，响应头带 `Cache-Control: no-cache, no-transform`、`X-Accel-Buffering: no`（Nginx 需关 `proxy_buffering`）。

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `code` | **是** | — | 品种代码，缺失返回 400 `{ "error": "code is required" }` |
| `interval` | 否 | 上游默认 | 同上 |
| `num` | 否 | 上游默认（页面用 100） | 首包返回的条数 |
| `push` | 否 | 上游默认（页面用 2） | 推送频率档位，1~30 |

**事件**

| event | data |
|---|---|
| `snapshot` | `{ "list": [Bar, …] }` 全量快照 |
| `update` | `{ "bar": Bar }` 当前这根更新 |

```js
const stream = new EventSource("https://oneboat.io/kline/api/market/sse/kline?code=btc_usdt&interval=5&num=100&push=2");
stream.addEventListener("snapshot", (e) => console.log(JSON.parse(e.data).list));
stream.addEventListener("update", (e) => console.log(JSON.parse(e.data).bar));
```

失败返回：`400 code is required` / `503 Market API is not configured` / `502 K-line stream is unavailable`。

---

## 7. 新闻 / 资讯

`GET https://oneboat.io/kline/api/market/news`
`GET https://oneboat.io/kline/api/market/news/{lang}`（语言走路径，二选一）

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `lang` | 否 | `en` | 翻译语言。`/news` 用（`X-Lang` 头优先，其次 query）；`/news/{lang}` 用路径值 |
| `topic` | 否 | 空 | 仅支持：`stocks`、`global_stocks`、`crypto`、`forex`、`futures`、`ai`，其它返回 400 `invalid news topic` |
| `page` | 否 | `1` | 页码，正整数 |
| `size` | 否 | `20` | 每页条数，正整数，**上限 100**（超出自动收敛） |

**返回**

```json
{
  "code": 200,
  "msg": "success",
  "data": {
    "list": [
      {
        "id": 123,
        "topic": "crypto",
        "title": "…",
        "summary": "…",
        "source": "…",
        "image": "https://…",
        "published_at": "2025-12-25 08:00",
        "created_at": 1798169000
      }
    ],
    "total": 120,
    "page": 1,
    "size": 20,
    "lang": "zh_cn"
  },
  "ts": 1798169000
}
```

| 字段 | 说明 |
|---|---|
| `list[].image` | 可能为空或非 http 链接，渲染前建议校验 `^https?://` |
| `published_at` | 可直接展示的字符串 |
| `total` | 总条数，用于判断是否还有下一页（`list.length < total`） |

---

## 8. 语言列表

`GET https://oneboat.io/kline/api/market/langs`

无参数，透传上游。返回形态兼容两种：

```json
{ "code": 200, "msg": "success", "data": ["zh_cn", "zh_tw", "en"] }
```
```json
{ "code": 200, "msg": "success", "data": { "list": [ { "lang": "zh_cn", "name": "简体" } ] } }
```

解析规则（前端已实现）：`data` 是数组，或 `data.list` 是数组；元素可为字符串语言码，或对象（取 `lang`/`code`/`value` 作语言码，`name`/`label`/`title` 作显示名）。

---

## 9. 策略（学习）列表 / 详情

`GET https://oneboat.io/kline/api/market/strategies?page=1&size=10`
`GET https://oneboat.io/kline/api/market/strategies/{id}`

| 参数 | 必填 | 默认 | 说明 |
|---|---|---|---|
| `lang` | 否 | `en` | `X-Lang` 头优先，其次 query |
| `page` | 否 | `1` | 正整数 |
| `size` | 否 | `10` | 正整数，**上限 50** |
| `{id}` | 是 | — | 纯数字，非数字返回 400 `invalid strategy id` |

**列表返回**：`data.list[].{ id, title, summary, image, icon, params, risk_level }`、`data.total`（文章类内容已按 `lang` 翻译）。
**详情返回**：`data.{ id, title, summary, content(Markdown), image, params:[{ key, type, default, label }], risk_level }`。

---

## 响应解析说明（无解密）

1. **不加密**：所有接口返回明文 JSON；SSE 是标准 `text/event-stream`，每条 `data:` 行直接 `JSON.parse`，**没有 AES / Base64 / 签名解密步骤**。
2. **数字多为字符串**：`Price`、`Diff`、`DiffRate` 都是字符串数字，统一 `Number(x)` 再用；`DiffRate` 是比率，展示百分比要 `×100` 并 `toFixed(2)`。
3. **涨跌判断**：`is_deal === 1` → 休市；否则看 `DiffRate` 的符号（`NaN` 时退回 `Diff`），>0 涨、<0 跌、0 平。`Price` 为 `null`/非法时显示 `—`。
4. **时间**：`t`、`created_at`、`ts` 都是**秒**级时间戳，JS 用要 `×1000`。
5. **排序**：`overview` 的分类顺序即接口顺序；`quotes` / `kline` 的行情列表前端按 `DiffRate` 或 `t` 自行排序。
6. **错误兜底**：非 200 或 `code !== 200` 都按错误处理；`news`、`quotes` 等分页接口用 `total` 判断是否还有下一页。

## 附：curl 示例

```bash
# 产品列表（简体）
curl "https://oneboat.io/kline/api/market/tabs?lang=zh_cn"

# 行情总览（9 类 × 前 3 条）
curl "https://oneboat.io/kline/api/market/overview?lang=zh_cn&size=3"

# 单分类前 3 条
curl "https://oneboat.io/kline/api/market/quotes/crypto?page=1&size=3" -H "X-Lang: zh_cn"

# 单分类全量
curl "https://oneboat.io/kline/api/market/quotes/crypto?page=1&size=55" -H "X-Lang: zh_cn"

# K 线历史
curl "https://oneboat.io/kline/api/market/kline?code=btc_usdt&interval=5&num=100"

# 最新一根
curl "https://oneboat.io/kline/api/market/latest?code=btc_usdt&interval=5"

# K 线 SSE
curl -N "https://oneboat.io/kline/api/market/sse/kline?code=btc_usdt&interval=5&num=100&push=2"

# 新闻
curl "https://oneboat.io/kline/api/market/news?lang=zh_cn&topic=crypto&page=1&size=20"

# 语言列表
curl "https://oneboat.io/kline/api/market/langs"
```

## 声明

本项目仅用于学习与研究参考，不提供任何交易功能，也不构成投资建议。页面模板基于 v0 生成，行情数据仅供展示。
