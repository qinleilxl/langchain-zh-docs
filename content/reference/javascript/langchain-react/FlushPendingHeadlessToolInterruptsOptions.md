---
title: "FlushPendingHeadlessToolInterruptsOptions"
kind: "interface"
source: "https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions"
descriptionZh: "指定无界面工具批处理的生命周期回调、恢复提交方式和延迟调度。"
status: "translated"
qualifiedName: "@langchain/react/FlushPendingHeadlessToolInterruptsOptions"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L429"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# FlushPendingHeadlessToolInterruptsOptions

> `@langchain/react`

`flushPendingHeadlessToolInterrupts` 的选项：规定如何提交恢复命令，也可设置工具事件回调，或将执行推迟到调用方的调度周期。

## 签名 {#signature}

```javascript
interface FlushPendingHeadlessToolInterruptsOptions
```

## 属性 {#properties}

### `defer` {#member-defer-0}

类型：`(run: () => void) => void | undefined`。

可选的执行调度器；未提供时直接调用收到的任务。

### `onTool` {#member-onTool-1}

类型：`OnToolCallback | undefined`。

可选的工具生命周期事件回调。

### `resumeSubmit` {#member-resumeSubmit-2}

类型：`(command: HeadlessToolResumeCommand) => void | Promise<void>`。

接收批量工具结果生成的恢复命令，可同步或异步返回。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L429)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
