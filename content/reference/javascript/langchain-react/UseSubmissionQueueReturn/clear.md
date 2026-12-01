---
title: "clear"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/clear"
descriptionZh: "清空提交队列中的待派发条目，不停止当前运行。"
status: "translated"
qualifiedName: "@langchain/react/UseSubmissionQueueReturn/clear"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L568"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# clear

所属类型：[`UseSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn#member-clear-1)。

清空提交队列中的待派发条目，不停止当前运行。如果也要中止已运行的工作，请调用 `stream.stop()`。

## 签名 {#signature}

```javascript
clear(): Promise<void>
```

## 返回值 {#returns}

`Promise<void>`

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/selectors.ts#L568)。
