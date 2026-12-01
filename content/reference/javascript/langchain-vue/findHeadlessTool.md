---
title: findHeadlessTool
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/findHeadlessTool
descriptionZh: 按照工具名称查找已注册的客户端实现；找不到时返回 undefined。
status: translated
qualifiedName: @langchain/vue/findHeadlessTool
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L101
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# findHeadlessTool

> `@langchain/vue` 函数

按照工具名称查找已注册的客户端实现；找不到时返回 `undefined`。

## 签名 {#signature}

```javascript
findHeadlessTool<Args = unknown, Output = unknown>(tools: HeadlessToolImplementation<unknown, unknown>[], name: string): HeadlessToolImplementation<Args, Output> | undefined
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `tools` | `HeadlessToolImplementation<unknown, unknown>[]` | 是 |  |
| `name` | `string` | 是 |  |

## 返回值 {#returns}

`HeadlessToolImplementation<Args, Output> | undefined`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L101)
