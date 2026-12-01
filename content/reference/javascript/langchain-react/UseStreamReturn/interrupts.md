---
title: "interrupts"
kind: "property"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/interrupts"
descriptionZh: "活动线程当前可向用户呈现的根图和子图中断。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/interrupts"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L136"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# interrupts

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-interrupts-5)。

活动线程中尚未解决、可向用户展示的中断，既可能来自根图，也可能来自子图。React Hook 从根存储取得中断后会滤掉无界面工具中断。初始状态从 `thread.getState()` 恢复，后续随生命周期或输入事件更新。开始运行或调用 `respond` 恢复时，已处理的中断会先从界面移除。详见 [React Hook 源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L750-L759) 与 [SDK 中断投影](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/controller.ts#L2155-L2163)。

## 签名 {#signature}

```javascript
interrupts: Interrupt<InterruptType>[]
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L136)。
