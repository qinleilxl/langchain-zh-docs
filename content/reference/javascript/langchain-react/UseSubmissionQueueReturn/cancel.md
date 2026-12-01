---
title: "cancel"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/cancel"
descriptionZh: "按稳定 ID 取消一个待派发条目。"
status: "translated"
qualifiedName: "@langchain/react/UseSubmissionQueueReturn/cancel"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L567"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# cancel

所属类型：[`UseSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn#member-cancel-0)。

按稳定 ID 取消一个待派发条目。成功移除时兑现为 `true`；没有符合条件的条目时为 `false`。不会取消已在进行中的运行。

## 签名 {#signature}

```javascript
cancel(id: string): Promise<boolean>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="id"></span>`id` | `string` | 是 | 待取消条目的稳定 ID。 |

## 返回值 {#returns}

`Promise<boolean>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L567)。
