---
title: "flushPendingHeadlessToolInterrupts"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/flushPendingHeadlessToolInterrupts"
descriptionZh: "执行并恢复状态值中尚未处理的无界面工具中断。"
status: "translated"
qualifiedName: "@langchain/react/flushPendingHeadlessToolInterrupts"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L469"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# flushPendingHeadlessToolInterrupts

> `@langchain/react`

执行并恢复 `values` 负载中所有新发现的无界面工具中断。调用方维护 `handledIds` 去重集合，切换线程时应清空。函数安排后台工作，工具完成后将结果合并到一次恢复提交。

## 签名 {#signature}

```javascript
flushPendingHeadlessToolInterrupts(values: Record<string, unknown> | null | undefined, tools: HeadlessToolImplementation<unknown, unknown>[] | undefined, handledIds: Set<string>, options: FlushPendingHeadlessToolInterruptsOptions)
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="values"></span>`values` | `Record<string, unknown> \| null \| undefined` | 是 | 可能在 `__interrupt__` 中携带工具中断的图状态值。 |
| <span id="tools"></span>`tools` | `HeadlessToolImplementation<unknown, unknown>[] \| undefined` | 是 | 可用的客户端工具实现；未提供时不执行操作。 |
| <span id="handledIds"></span>`handledIds` | `Set<string>` | 是 | 调用方持有的去重集合，用于记录已处理的中断及工具调用 ID。 |
| <span id="options"></span>`options` | `FlushPendingHeadlessToolInterruptsOptions` | 是 | 恢复提交函数，以及可选的事件回调和调度器。 |

## 返回值 {#returns}

`void`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L469)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
