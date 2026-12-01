---
title: HeadlessToolImplementation
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/HeadlessToolImplementation
descriptionZh: headlessTool.implement(...) 返回的客户端实现。
status: translated
qualifiedName: @langchain/vue/HeadlessToolImplementation
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L59
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# HeadlessToolImplementation

> `@langchain/vue` 接口

`headlessTool.implement(...)` 返回的客户端实现。

## 签名 {#signature}

```javascript
interface HeadlessToolImplementation
```

## 属性 {#properties}

### `execute` {#member-execute-0}

`execute: (args: Args) => Promise<Output>`

执行工具，并通过 Promise 返回结果。

### `tool` {#member-tool-1}

`tool: { name: string }`

待注册的工具标识，按名称匹配。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L59)。
