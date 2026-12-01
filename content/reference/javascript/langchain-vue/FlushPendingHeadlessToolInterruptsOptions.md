---
title: FlushPendingHeadlessToolInterruptsOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/FlushPendingHeadlessToolInterruptsOptions
descriptionZh: 为 flushPendingHeadlessToolInterrupts 配置恢复提交函数，并可选设置工具事件回调与延迟调度。
status: translated
qualifiedName: @langchain/vue/FlushPendingHeadlessToolInterruptsOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L429
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# FlushPendingHeadlessToolInterruptsOptions

> `@langchain/vue` 接口

为 `flushPendingHeadlessToolInterrupts` 配置恢复提交函数，并可选设置工具事件回调与延迟调度。

## 签名 {#signature}

```javascript
interface FlushPendingHeadlessToolInterruptsOptions
```

## 属性 {#properties}

### `defer` {#member-defer-0}

`defer?: (run: () => void) => void`

可选函数，用于安排调用工具中断处理逻辑的时机。

### `onTool` {#member-onTool-1}

`onTool?: OnToolCallback`

可选的无界面工具事件回调。

### `resumeSubmit` {#member-resumeSubmit-2}

`resumeSubmit: (command: HeadlessToolResumeCommand) => void | Promise<void>`

提交恢复命令，可以同步或异步完成。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L429)。
