---
title: "constructor"
kind: "constructor"
source: "https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/constructor"
descriptionZh: "使用错误类别、所属消息 ID 和已累积字节创建错误。"
status: "translated"
qualifiedName: "@langchain/react/MediaAssemblyError/constructor"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L50"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# constructor

所属类型：[`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError#member-constructor-0)。

使用错误类别、所属消息 ID 和已累积字节创建错误。还可指定消息文本以及含有 `cause` 的选项对象。

## 签名 {#signature}

```javascript
constructor(kind: MediaAssemblyErrorKind, messageId: string, partialBytes: Uint8Array, message?: string, options?: __type): MediaAssemblyError
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kind"></span>`kind` | `MediaAssemblyErrorKind` | 是 | 组装失败的类别。 |
| <span id="messageId"></span>`messageId` | `string` | 是 | 所属消息的 ID。 |
| <span id="partialBytes"></span>`partialBytes` | `Uint8Array` | 是 | 失败前组装好的字节。 |
| <span id="message"></span>`message` | `string` | 否 | 可选的自定义错误消息。 |
| <span id="options"></span>`options` | `{ cause?: unknown }` | 否 | 可包含原始错误原因的可选对象，形如 `{ cause?: unknown }`。 |

## 返回值 {#returns}

`MediaAssemblyError`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/client/stream/media.ts#L50)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
