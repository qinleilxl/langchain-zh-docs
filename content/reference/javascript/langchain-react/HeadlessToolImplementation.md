---
title: "HeadlessToolImplementation"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/HeadlessToolImplementation"
descriptionZh: "由无界面工具定义返回的客户端实现，包含工具名和异步执行函数。"
status: "translated"
qualifiedName: "@langchain/react/HeadlessToolImplementation"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L59"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# HeadlessToolImplementation

> `@langchain/react`

由 `headlessTool.implement(...)` 返回的客户端实现。用 `Args` 和 `Output` 指定执行函数的参数和异步返回值，两个泛型均默认为 `unknown`。

## 签名 {#signature}

```javascript
interface HeadlessToolImplementation
```

## 属性 {#properties}

### `execute` {#member-execute-0}

类型：`(args: Args) => Promise<Output>`。

用工具参数调用客户端实现，返回结果的 Promise。

### `tool` {#member-tool-1}

类型：`{ name: string }`。

用于匹配中断的工具标识对象，形如 `{ name: string }`。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L59)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
