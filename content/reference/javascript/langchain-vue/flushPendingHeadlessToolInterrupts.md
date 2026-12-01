---
title: flushPendingHeadlessToolInterrupts
kind: function
source: https://reference.langchain.com/javascript/langchain-vue/flushPendingHeadlessToolInterrupts
descriptionZh: 从 values 载荷中找出新出现的无界面工具中断，执行工具并恢复运行。
status: translated
qualifiedName: @langchain/vue/flushPendingHeadlessToolInterrupts
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L469
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# flushPendingHeadlessToolInterrupts

> `@langchain/vue` 函数

从 `values` 载荷中找出新出现的无界面工具中断，执行工具并恢复运行。`handledIds` 由调用方维护；切换线程时应清空它。

## 签名 {#signature}

```javascript
flushPendingHeadlessToolInterrupts(values: Record<string, unknown> | null | undefined, tools: HeadlessToolImplementation<unknown, unknown>[] | undefined, handledIds: Set<string>, options: FlushPendingHeadlessToolInterruptsOptions)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|----------|-------------|
| `values` | `Record<string, unknown> \| null \| undefined` | 是 |  |
| `tools` | `HeadlessToolImplementation<unknown, unknown>[] \| undefined` | 是 |  |
| `handledIds` | `Set<string>` | 是 |  |
| `options` | `FlushPendingHeadlessToolInterruptsOptions` | 是 |  |

## 返回值 {#returns}

`void`

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L469)
