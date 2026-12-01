---
title: "multitaskStrategy"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/multitaskStrategy"
descriptionZh: "当前线程已有运行时的处理策略。"
status: "translated"
qualifiedName: "@langchain/react/StreamSubmitOptions/multitaskStrategy"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L487"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE"
---

# multitaskStrategy

所属类型：[`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions#member-multitaskStrategy-4)。

当前线程已有运行时的处理策略。可选值含义如下：

- `"interrupt"`（所核对 SDK 版本的默认值）：取消服务端当前运行、保留它已完成的步骤，并启动新运行。
- `"rollback"`：取消当前运行并让服务端移除该运行及其检查点，然后派发新运行。
- `"enqueue"`：让当前运行继续。新提交进入队列，当前运行终止后再派发。
- `"reject"`：客户端发现已有运行时报告错误。

客户端没有看到活动运行时，只有显式传入的策略会发送给服务端。否则，服务端默认将新运行排到客户端未观察到的正在运行项之后。

## 签名 {#signature}

```javascript
multitaskStrategy: "interrupt" | "rollback" | "enqueue" | "reject"
```

此属性在固定版本中为可选；上方生成的签名省略了可选标记。

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/types.ts#L487)。

实现源码采用 [LangGraph SDK 的 MIT 许可](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/LICENSE)。
