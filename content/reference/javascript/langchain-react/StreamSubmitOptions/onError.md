---
title: "onError"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/onError"
descriptionZh: "单次提交的可选错误回调。"
status: "translated"
qualifiedName: "@langchain/react/StreamSubmitOptions/onError"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L506"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# onError

所属类型：[`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions#member-onError-5)。

单次提交的可选错误回调。首条事件到达前或流式传输过程中出现的错误都会调用它。错误仍会写入根快照，可在这里显示通知或将错误转到特定组件，并让其他界面继续通过 `stream.error` 呈现错误。

## 签名 {#signature}

```javascript
onError: (error: unknown) => void
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L506)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
