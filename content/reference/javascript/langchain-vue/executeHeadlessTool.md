---
title: executeHeadlessTool
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/executeHeadlessTool
descriptionZh: 执行一个客户端无界面工具，并返回带成功或错误状态的执行结果。
status: translated
qualifiedName: @langchain/vue/executeHeadlessTool
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L110
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# executeHeadlessTool

> `@langchain/vue` 函数

执行一个客户端无界面工具，并返回带成功或错误状态的执行结果。

## 签名 {#signature}

```javascript
executeHeadlessTool<Args = unknown, Output = unknown>(implementation: HeadlessToolImplementation<Args, Output>, args: Args, onTool?: OnToolCallback): Promise<__type | __type>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `implementation` | `HeadlessToolImplementation<Args, Output>` | 是 |  |
| `args` | `Args` | 是 |  |
| `onTool` | `OnToolCallback` | 否 |  |

## 返回值 {#returns}

`Promise<__type | __type>`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L110)
