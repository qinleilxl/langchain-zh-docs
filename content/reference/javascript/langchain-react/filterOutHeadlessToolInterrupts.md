---
title: "filterOutHeadlessToolInterrupts"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/filterOutHeadlessToolInterrupts"
descriptionZh: "从面向用户展示的中断列表中移除无界面工具中断。"
status: "translated"
qualifiedName: "@langchain/react/filterOutHeadlessToolInterrupts"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L86"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# filterOutHeadlessToolInterrupts

> `@langchain/react`

筛掉负载可识别为无界面工具中断的条目，用于生成面向用户的中断列表。没有 `value` 的条目和其他类型的中断均保留。

## 签名 {#signature}

```javascript
filterOutHeadlessToolInterrupts<T extends __type>(interrupts: readonly T[]): T[]
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="interrupts"></span>`interrupts` | `readonly T[]` | 是 | 可能包含无界面工具中断的只读列表。 |

## 返回值 {#returns}

`T[]`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L86)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
