---
title: "findHeadlessTool"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/findHeadlessTool"
descriptionZh: "按工具的注册名称查找客户端实现。"
status: "translated"
qualifiedName: "@langchain/react/findHeadlessTool"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L101"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# findHeadlessTool

> `@langchain/react`

返回 `tool.name` 与所给名称相同的第一个客户端实现；没有匹配项时返回 `undefined`。

## 签名 {#signature}

```javascript
findHeadlessTool<Args = unknown, Output = unknown>(tools: HeadlessToolImplementation<unknown, unknown>[], name: string): HeadlessToolImplementation<Args, Output> | undefined
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="tools"></span>`tools` | `HeadlessToolImplementation<unknown, unknown>[]` | 是 | 已注册的客户端工具实现列表。 |
| <span id="name"></span>`name` | `string` | 是 | 待查找的工具名。 |

## 返回值 {#returns}

`HeadlessToolImplementation<Args, Output> | undefined`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L101)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
