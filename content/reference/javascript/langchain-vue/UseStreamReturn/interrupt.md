---
title: interrupt
kind: property
source: https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn/interrupt
descriptionZh: 读取根命名空间的首个待处理的中断。
status: translated
qualifiedName: @langchain/vue/UseStreamReturn.interrupt
version: 1.2.14
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L164
licenseSource: https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/LICENSE
---

# interrupt

> `UseStreamReturn` 的属性，见 [`@langchain/vue`](https://reference.langchain.com/javascript/langchain-vue)。

根命名空间中 `interrupts[0]` 的便捷访问方式。界面只需处理一个中断时，通常读取此属性即可。没有活动中断时，值为 `undefined`。

## 签名 {#signature}

```typescript
readonly interrupt: ComputedRef<Interrupt<InterruptType> | undefined>
```

## 相关指南 {#related-guides}

- [在 Deep Agents 中引入人工参与](https://docs.langchain.com/oss/javascript/deepagents/human-in-the-loop)
- [在界面中实现人工参与](https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop)
- [LangGraph 中断](https://docs.langchain.com/oss/javascript/langgraph/interrupts)
- [使用智能体管理的中断向 Slack 用户发出提示](https://docs.langchain.com/langsmith/managed-deep-agents-agent-owned-interrupts)
- [使用子图](https://docs.langchain.com/oss/javascript/langgraph/use-subgraphs)

返回 [UseStreamReturn 的成员列表](https://reference.langchain.com/javascript/langchain-vue/UseStreamReturn#member-interrupt-4)。

## 相关类型 {#related-types}

[`Interrupt`](https://reference.langchain.com/javascript/langchain-langgraph-sdk/index/Interrupt)。

[在 GitHub 上查看源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-vue/src/use-stream.ts#L164)。
