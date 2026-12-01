---
title: StreamStopOptions
kind: interface
source: https://reference.langchain.com/javascript/langchain-vue/StreamStopOptions
descriptionZh: 传给 StreamController.stop 或框架 stop() 的选项。
status: translated
qualifiedName: @langchain/vue/StreamStopOptions
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L54
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE
---

# StreamStopOptions

> `@langchain/vue` 接口

传给 `StreamController.stop` 或框架 `stop()` 的选项。

## 签名 {#signature}

```javascript
interface StreamStopOptions
```

## 属性 {#properties}

### `cancel` {#member-cancel-0}

`cancel?: boolean`

为 `true`（默认）时，在断开客户端传输前，会通过 `client.runs.cancel` 取消当前的服务器运行。若界面允许加入或重新加入，且客户端断开后智能体仍应运行，请设为 `false`。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L54)。
