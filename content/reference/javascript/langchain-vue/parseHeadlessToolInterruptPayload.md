---
title: parseHeadlessToolInterruptPayload
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/parseHeadlessToolInterruptPayload
descriptionZh: 解析图中无界面工具中断的 value。
status: translated
qualifiedName: @langchain/vue/parseHeadlessToolInterruptPayload
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L24
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# parseHeadlessToolInterruptPayload

> `@langchain/vue` 函数

解析图中无界面工具中断的 `value`。同时接受 LangChain JS 使用的 `toolCall` 和 Python 或下划线命名 JSON 中的 `tool_call`。

## 签名 {#signature}

```javascript
parseHeadlessToolInterruptPayload(value: unknown): HeadlessToolInterrupt | null
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `value` | `unknown` | 是 |  |

## 返回值 {#returns}

`HeadlessToolInterrupt | null`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L24)
