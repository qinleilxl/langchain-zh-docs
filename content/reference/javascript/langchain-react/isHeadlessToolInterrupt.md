---
title: "isHeadlessToolInterrupt"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/isHeadlessToolInterrupt"
descriptionZh: "判断未知负载是否为无界面工具中断。"
status: "translated"
qualifiedName: "@langchain/react/isHeadlessToolInterrupt"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L95"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# isHeadlessToolInterrupt

> `@langchain/react`

使用 `parseHeadlessToolInterruptPayload` 验证负载。返回 `true` 时，此类型守卫将参数收窄为 `HeadlessToolInterrupt`。

## 签名 {#signature}

```javascript
isHeadlessToolInterrupt(interrupt: unknown): interrupt is HeadlessToolInterrupt
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="interrupt"></span>`interrupt` | `unknown` | 是 | 待检查的中断负载。 |

## 返回值 {#returns}

`interrupt is HeadlessToolInterrupt`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L95)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
