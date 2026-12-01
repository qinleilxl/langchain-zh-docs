---
title: "respondAll"
kind: "method"
source: "https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/respondAll"
descriptionZh: "用一条命令恢复同一个检查点上的多条待处理中断。"
status: "translated"
qualifiedName: "@langchain/react/UseStreamReturn/respondAll"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L365"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# respondAll

所属类型：[`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn#member-respondAll-3)。

用一条命令恢复同一个检查点上的多条待处理中断。一次运行因多条中断暂停时，例如并行请求批准多个工具调用，必须按批恢复：逐条调用 `respond` 会在第一条恢复时启动新的运行，后续请求就没有已中断的运行可以恢复。

`responsesById` 将每个待处理的 `interruptId` 映射到对应的回复。每条中断可接收不同负载；若要发送相同负载，可将每个 ID 对应到同一个值，例如 `Object.fromEntries(ids.map((id) => [id, response]))`。

同 `submit()` 一样，`options.config` 和 `options.metadata` 会并入处理本批中断的同一次运行。

## 签名 {#signature}

```javascript
respondAll(responsesById: Record<string, unknown>, options?: StreamRespondAllOptions<ConfigurableType>): Promise<void>
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="responsesById"></span>`responsesById` | `Record<string, unknown>` | 是 | 以待处理中断 ID 为键的回复映射。 |
| <span id="options"></span>`options` | `StreamRespondAllOptions<ConfigurableType>` | 否 | 随本次批量恢复传入的运行配置和元数据。 |

## 返回值 {#returns}

`Promise<void>`

## 示例 {#examples}

### 示例 1：为每条中断发送不同的回复 {#example-1}

```tsx
// Distinct payloads per interrupt
await stream.respondAll({
  [interruptA.id]: { approved: true },
  [interruptB.id]: { approved: false },
});
```

### 示例 2：向所有待处理中断发送相同的回复 {#example-2}

```tsx
// Same payload to every pending interrupt
await stream.respondAll(
  Object.fromEntries(stream.interrupts.map((i) => [i.id!, { approved: true }])),
);
```

[在 GitHub 查看固定版本源码](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/src/use-stream.ts#L365)。
