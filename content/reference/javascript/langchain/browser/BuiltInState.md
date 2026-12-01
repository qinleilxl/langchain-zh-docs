---
title: BuiltInState
kind: interface
source: https://reference.langchain.com/javascript/langchain/browser/BuiltInState
descriptionZh: "保存智能体的内置状态，包括消息、中断和可选的跳转目标。"
status: translated
qualifiedName: "langchain/browser/BuiltInState"
version: 1.6.6
since: 1.6
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/src/agents/types.ts#L475
licenseSource: https://github.com/langchain-ai/langchainjs/blob/7704471213953c590c50deaa0ae8e9a34b66003d/libs/langchain/LICENSE
---

保存智能体的内置状态，包括消息、中断和可选的跳转目标。

## 签名 {#signature}

```typescript
export interface BuiltInState<
  TMessageStructure extends MessageStructure = MessageStructure,
> {
  messages: BaseMessage<TMessageStructure>[];
  __interrupt__?: Interrupt[];
  jumpTo?: JumpToTarget;
}
```

可在 `stateSchema` 上补充应用所需的状态字段。内置消息仍由 LangChain 消息类型表示。

## 属性 {#properties}

### `__interrupt__` {#member-__interrupt__-0}

类型：`Interrupt[]`。可选。记录调用结果中的中断信息。

### `jumpTo` {#member-jumpTo-1}

类型：`JumpToTarget`。可选。中间件可返回这个字段改变默认路由，使用后会自动清除。值见 [`JumpToTarget`](https://reference.langchain.com/javascript/langchain/browser/JumpToTarget)：`"model"` 进入模型调用，`"tools"` 进入工具执行（须有工具可用），`"end"` 结束。内部目标中的 `"model_request"` 不是公开字段接受的值。

### `messages` {#member-messages-2}

类型：`BaseMessage<TMessageStructure>[]`。智能体状态中的消息数组，消息类型受 `TMessageStructure` 约束。

