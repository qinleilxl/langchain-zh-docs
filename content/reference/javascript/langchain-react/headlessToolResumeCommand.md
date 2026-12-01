---
title: "headlessToolResumeCommand"
kind: "function"
source: "https://reference.langchain.com/javascript/langchain-react/headlessToolResumeCommand"
descriptionZh: "将单个无界面工具调用的结果转换为恢复命令。"
status: "translated"
qualifiedName: "@langchain/react/headlessToolResumeCommand"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L215"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# headlessToolResumeCommand

> `@langchain/react`

把单个工具的处理结果封装成 `HeadlessToolResumeCommand`。有工具调用 ID 时，`resume` 是以该 ID 为键的结果映射；没有时，直接使用处理结果。此函数生成的命令令 `keyedByInterruptId` 为 `false`。

## 签名 {#signature}

```javascript
headlessToolResumeCommand(result: __type): HeadlessToolResumeCommand
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|------|------|------|------|
| <span id="result"></span>`result` | `{ toolCallId: string \| undefined; value: unknown }` | 是 | 单个工具调用的处理结果，包含 `toolCallId` 和 `value`。 |

## 返回值 {#returns}

`HeadlessToolResumeCommand`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/headless-tools.ts#L215)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
