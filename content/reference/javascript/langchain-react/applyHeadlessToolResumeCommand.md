---
title: "applyHeadlessToolResumeCommand"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/applyHeadlessToolResumeCommand"
descriptionZh: "通过新版命令传输发送无界面工具的恢复负载。"
status: "translated"
qualifiedName: "@langchain/react/applyHeadlessToolResumeCommand"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L287"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# applyHeadlessToolResumeCommand

> `@langchain/react`

通过 v1 命令传输恢复一批无界面工具中断。

`headlessToolsBatchResumeCommand` 仍为旧版运行与流 API 的调用方返回旧式 `{ resume }` 命令。在 v1 `StreamController` 上，必须通过 `HeadlessToolResumeController.respond` 或 `HeadlessToolResumeController.respondAll` 发送该负载。不要改用 `submit(null, { command })`，那会派发不带恢复值的 `run.start`。

## 签名 {#signature}

```javascript
applyHeadlessToolResumeCommand(controller: HeadlessToolResumeController, command: HeadlessToolResumeCommand): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="controller"></span>`controller` | `HeadlessToolResumeController` | 是 | 提供 `respond` 和 `respondAll` 的流控制器。 |
| <span id="command"></span>`command` | `HeadlessToolResumeCommand` | 是 | 包含恢复负载及其键类型标记的命令。 |

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L287)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
