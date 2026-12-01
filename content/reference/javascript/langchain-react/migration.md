---
title: "迁移到 v1"
kind: "module"
source: "https://reference.langchain.com/javascript/langchain-react/migration"
descriptionZh: "按照清单迁移旧版 useStream 的传输、选项、返回值、类型和 Suspense 接口。"
status: "translated"
qualifiedName: "@langchain/react/migration"
version: "1.2.14"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk-react/docs/v1-migration.md"
licenseSource: "https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/LICENSE"
---

# 迁移到 v1

> `@langchain/react`

本指南帮助应用开发者从 v1 之前的 `useStream` 迁移到面向**新版事件式流式传输**的 Hook。旧版先由 `@langchain/langgraph-sdk/react` 提供，后来由 `@langchain/react` 重新导出；新版随 `@langchain/react` **v1** 一起发布。

简而言之，**`useStream` 的导入名称不变，但返回结构、选项集合和协议语义都有变化。** 按下方清单操作，大部分聊天应用能在不到一小时内完成迁移。大量使用 `history`、`branch`、`fetchStateHistory` 或自定义 `UseStreamTransport` 的应用需要更多改动。

## 1. 为什么引入不兼容的变更？ {#1-why-the-breaking-change}

旧版 `useStream` 基于旧流式传输协议，逐步累积了许多可选回调（`onUpdateEvent`、`onCustomEvent`、`onMetadataEvent` 等）和派生状态（`history`、`branch`、`getMessagesMetadata`、`joinStream`）；每次渲染都要重新计算这些状态。

v1 Hook 采用新版事件式流式传输。实际变化如下：

- **通过选择器订阅。** 子智能体消息、子图工具调用和媒体等限定命名空间的数据，只在组件挂载对应的选择器 Hook 时开始传输，并在卸载时释放订阅。
- **始终启用的根投影。** 从根流始终可读取 `values`、`messages`、`toolCalls` 和 `interrupts`，不增加传输开销。
- **原生支持重新接入。** 在尚未完成的线程上重新挂载 Hook 时，它会接入实时订阅，不会从头回放。
- **可判别的选项集合。** Agent Server 与自定义适配器现在是可判别联合类型的两个分支。
- **根据智能体品牌类型推断。** `typeof agent` 决定 `values`、`toolCalls[].args` 和子智能体状态映射的类型。

## 2. 迁移速查清单 {#2-tldr-migration-checklist}

- [ ] **升级** `@langchain/react` 到 `^1.0.0`，并将 `@langchain/langgraph-sdk` 升级到匹配的新版事件式流式传输运行时。
- [ ] **导入方式不变。** `import { useStream } from "@langchain/react"` 现在取得基于新版事件式流式传输的 Hook。此包不导出 `useStreamExperimental`。
- [ ] **移除已删除的选项字段**（见第 3 节）：`onError`、`onFinish`、`onUpdateEvent`、`onCustomEvent`、`onMetadataEvent`、`onLangChainEvent`、`onDebugEvent`、`onCheckpointEvent`、`onTaskEvent`、`onToolEvent`、`onStop`、`fetchStateHistory`、`reconnectOnMount`、`throttle`、`thread`、`filterSubagentMessages`、`subagentToolNames`。
- [ ] **将 `transport: new FetchStreamTransport(...)` 替换为** `transport: new HttpAgentServerAdapter(...)`（见第 9 节）。
- [ ] **移除已迁移或删除的返回字段**（见第 4 节）：`branch`、`setBranch`、`history`、`experimental_branchTree`、`getMessagesMetadata`、`toolProgress`、`joinStream`、`switchThread`、`queue`、`activeSubagents`、`getSubagent`、`getSubagentsByType`、`getSubagentsByMessage`。
- [ ] **将 `getMessagesMetadata(msg)?.firstSeenState?.parent_checkpoint` 替换为** `useMessageMetadata(stream, msg.id)?.parentCheckpointId`（见第 6 节）。
- [ ] **将 `stream.queue` 替换为** `useSubmissionQueue(stream)`（见第 6 节）。
- [ ] **以传入新的 `threadId` 属性取代 `stream.switchThread(id)`**，让 Hook 在 ID 变化时自动重新加载（见第 4 节）。
- [ ] **在呈现子智能体的界面中**，用 `useMessages(stream, subagent)` 等选择器 Hook 读取每个子智能体的数据（见第 7 节）。
- [ ] **使用 Suspense 的应用：** `useSuspenseStream` 现在返回 v1 结构，与 `useStream` 一致，但移除了 `isLoading`、`isThreadLoading` 和 `hydrationPromise`，新增 `isStreaming`。移除 `suspenseCache`、`createSuspenseCache` 和 `fetchStateHistory` 属性（见第 11 节）。
- [ ] **用 `stream.stop()` 或 `stream.disconnect()` 取代 `submit(..., { onDisconnect, streamResumable })`**，分别用于取消运行或断开后重新接入（见第 5.3 节）。
- [ ] **重新运行 `tsc`。** 选项集合和返回值使用可判别的强类型。

## 3. 迁移选项 {#3-option-bag-migration}

### 3.1 继续支持，语义不变 {#31-still-supported--same-meaning}

`assistantId`、`client`、`apiUrl`、`apiKey`、`callerOptions`、`defaultHeaders`、`threadId`、`onThreadId`、`initialValues`、`messagesKey`、`onCreated`、`tools`、`onTool` 仍可照常使用。

### 3.2 新选项 {#32-new-options}

| 选项 | 说明 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `transport` | `"sse"` / `"websocket"` 选择内置传输；传入 `AgentServerAdapter` 实例则切换到自定义分支。 |
| `fetch` | 仅适用于 Agent Server 分支，转交给内置 SSE 传输。 |
| `webSocketFactory` | 仅适用于 Agent Server 分支，转交给内置 WebSocket 传输。 |
| `onCompleted` | 活动流结束时以 `{ runId?, reason }` 调用。重新接入进行中的运行时可能没有 `runId`。 |
| `optimistic` | 控制是否在客户端立即回显 `submit()` 输入。默认为 `true`；设为 `false` 后只显示服务端确认的状态。 |

### 3.3 已移除的选项及替代方案 {#33-removed--with-replacements}

| 旧版选项 | v1 替代方案 |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| `onError`（Hook 级） | 直接读取 `stream.error`，或通过 `submit(input, { onError })` 为单次提交设置回调。 |
| `onFinish` | 使用 `onCompleted`，或根据 `isLoading` / `useValues(stream)` 推导渲染状态。 |
| `onUpdateEvent`、`onCustomEvent`、`onMetadataEvent`、`onLangChainEvent`、`onDebugEvent`、`onCheckpointEvent`、`onTaskEvent`、`onToolEvent` | 移除。使用 `useChannel` / `useExtension` 读取事件，或使用 `useChannelEffect` 为每个事件执行副作用。 |
| `onStop` | 移除。用 `stream.stop()` 取消运行，或用 `stream.disconnect()` 断开连接并让智能体继续在服务端运行（见第 5.3 节）。 |
| `fetchStateHistory` | 移除。分叉或编辑流程使用 `useMessageMetadata` 与 `submit({}, { forkFrom })`（见第 5 节）。 |
| `reconnectOnMount` | 移除。Hook 会自动重新接入。 |
| `throttle` | 移除。Hook 会自动批处理状态更新。 |
| `thread` | 移除。外部线程管理器应通过 `threadId` / `initialValues` 控制线程。 |
| `filterSubagentMessages` | 移除。子智能体消息由各自的选择器 Hook 提供（见第 7 节）。 |
| `subagentToolNames` | 移除。根据新版流式传输协议的生命周期事件判定子智能体。 |

乐观更新的行为见第 5.4 节，替代旧回调的选择器 Hook 见第 6 节，包括适用于埋点的 `useChannelEffect`。

```tsx
// Before
useStream({ onFinish: (state) => analytics.track("turn_finished", state) });

// After
useStream({
  assistantId,
  onCompleted: ({ runId, reason }) => analytics.track("turn_finished", { runId, reason }),
});
```

## 4. 迁移返回结构 {#4-return-shape-migration}

### 4.1 继续提供，语义不变 {#41-still-there--same-meaning}

`values`、`messages`、`toolCalls`、`interrupts` / `interrupt`、`isLoading`、`error`、`threadId`、`client`、`assistantId`、`submit`、`stop`、`respond`、`disconnect`。注意，`submit` 的参数接受更多类型（见第 5 节）；`stop(options?)` 默认取消服务端运行，`disconnect()` 只在客户端断开，之后可重新接入（见第 5.3 节）。

### 4.2 继续提供，但语义有变化 {#42-still-there--different-meaning}

| 字段 | 变更 |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `subagents` | 现在是 `ReadonlyMap<string, SubagentDiscoverySnapshot>`。快照仅包含 ID、名称、命名空间和状态；内容通过选择器 Hook 读取（见第 7 节）。 |
| `isThreadLoading` | 反映线程初次加载的生命周期，不再反映 `fetchStateHistory`。 |

### 4.3 已移除的字段及替代方案 {#43-removed--with-replacements}

| 旧版字段 | v1 替代方案 |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `branch`、`setBranch`、`experimental_branchTree` | `useMessageMetadata(stream, msg.id)` 与 `submit(input, { forkFrom })`。 |
| `history`、`fetchStateHistory` | 如有需要，显式调用 `client.threads.getHistory(threadId)`。大多数应用不需要这么做。 |
| `getMessagesMetadata(msg, i)` | `useMessageMetadata(stream, msg.id)` 返回 `{ parentCheckpointId }`（见第 6 节）。 |
| `toolProgress` | 每个 `AssembledToolCall` 都有自己的 `status`，通过 `useToolCalls(stream)` 读取。 |
| `joinStream(runId, ...)` | 使用正确的 `threadId` 重新挂载 Hook，即可自动接入。 |
| `switchThread(newThreadId)` | 通过属性传入 `threadId`。ID 变化时，Hook 会重新加载。 |
| `queue` | 使用配套 Hook `useSubmissionQueue(stream)`（见第 6 节）。 |
| `activeSubagents`、`getSubagent`、`getSubagentsByType`、`getSubagentsByMessage` | 遍历 `stream.subagents`（一个 `Map`）并就地筛选。 |

### 4.4 新字段 {#44-new-fields}

`subgraphs`（`ReadonlyMap<string, SubgraphDiscoverySnapshot>`）和 `subgraphsByNode`（`ReadonlyMap<string, SubgraphDiscoverySnapshot[]>`）。

### 4.5 示例：最少改动 {#45-worked-example--minimal-diff}

```tsx
// Before
const { messages, isLoading, error, submit, branch, setBranch, getMessagesMetadata } = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  onError: (err) => console.error(err),
  fetchStateHistory: true,
});

// After
const stream = useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
});
const { messages, isLoading, error, submit } = stream;

useEffect(() => {
  if (error) console.error(error);
}, [error]);

const { parentCheckpointId } = useMessageMetadata(stream, messages.at(-1)?.id) ?? {};
```

## 5. `submit()` 签名的变化 {#5-submit-signature-changes}

### 5.1 扩展输入类型 {#51-input-widening}

`submit()` 现在既接受线路协议格式的消息负载，也接受由 `BaseMessage` 类实例组成的数组：

```tsx
await submit({ messages: [{ role: "user", content: "hi" }] });
await submit({ messages: [new HumanMessage("hi")] });
await submit({ messages: new HumanMessage("hi") });
```

这由类型辅助工具 `WidenUpdateMessages<T>` 实现。

### 5.2 选项变更 {#52-option-changes}

| 旧版 `SubmitOptions` 字段 | v1 中对应的 `StreamSubmitOptions` 选项 |
| ----------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `context` | 合并到 `config.configurable`。 |
| `checkpoint: { checkpoint_id }` | `forkFrom: "cp_123"`（直接传入检查点 ID 字符串）。 |
| `command: { resume }` | 改用 `stream.respond()`。 |
| `interruptBefore`、`interruptAfter` | 移除。新版事件式流式传输不支持这些选项。 |
| `multitaskStrategy` | 支持 `"interrupt"`、`"rollback"`、`"reject"` 和 `"enqueue"`。固定 SDK 版本中，客户端已观察到活动运行时默认使用 `"interrupt"`。 |
| `onCompletion` | 使用 Hook 级选项 `onCompleted`。 |
| `onDisconnect`、`feedbackKeys`、`streamMode`、`runId`、`optimisticValues`、`streamSubgraphs`、`streamResumable`、`checkpointDuring` | 从提交选项移除。取消或断开策略由 `stop()` / `disconnect()` 控制（第 5.3 节）；默认自动乐观回显（第 5.4 节）。 |
| **新提交选项** `onError` | 为单次提交设置错误回调，触发后不等待回调完成。 |
| **新增** `threadId` | 为单次提交覆盖线程 ID。 |

```tsx
// Before
await submit(
  { messages: [new HumanMessage("retry")] },
  {
    checkpoint: { checkpoint_id: "cp_123" },
    multitaskStrategy: "rollback",
    optimisticValues: (prev) => ({
      messages: [...prev.messages, new HumanMessage("retry")],
    }),
  },
);

// After
await submit(
  { messages: [new HumanMessage("retry")] },
  { forkFrom: "cp_123", multitaskStrategy: "rollback" },
);
```

### 5.3 停止或断开连接 {#53-stop--disconnect}

旧版 `stop()` 只中止客户端传输，智能体是否继续运行由各次提交的 `onDisconnect` 决定。v1 在流句柄上明确区分这两种操作：

| 旧版用法 | v1 替代方案 |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------- |
| 普通聊天中的停止按钮（取消智能体运行） | `await stream.stop()`：默认 `{ cancel: true }`，先调用 `client.runs.cancel`，再断开连接。 |
| 接入或重新接入，让智能体保持运行 | `await stream.disconnect()` 或 `await stream.stop({ cancel: false })`。 |
| `submit(..., { onDisconnect: "cancel" })` | 用户取消时调用 `stream.stop()`。 |
| `submit(..., { onDisconnect: "continue", streamResumable: true })` | 离开页面时调用 `stream.disconnect()`，再以相同 `threadId` 重新挂载来接入。 |

```tsx
// Before — disconnect policy lived on submit.
await submit(input, { onDisconnect: "continue", streamResumable: true });

// After — explicit stop vs. disconnect.
await submit(input);
await stream.stop(); // chat cancel (server + client)
await stream.disconnect(); // join/rejoin (client only)
```

### 5.4 乐观更新（取代 `optimisticValues`） {#54-optimistic-updates-replaces-optimisticvalues}

旧版 `optimisticValues` 允许在运行返回流式结果前手动合并可见的 `values`，最常见的用途是让用户立即看到自己发送的消息。v1 会自动完成这一步：`submit()` 的输入立即反映在 `values` 和 `messages` 中；收到服务端的权威状态后，再与本地状态对齐。

```tsx
// Legacy: manually echo the user's message via a callback.
await submit(
  { messages: [new HumanMessage("hi")] },
  {
    optimisticValues: (prev) => ({
      messages: [...prev.messages, new HumanMessage("hi")],
    }),
  },
);

// v1: just submit. The human message appears at once.
await submit({ messages: [new HumanMessage("hi")] });
```

工作过程如下：

- **消息**会立即追加到列表。没有 `id` 的消息会分配稳定的客户端 ID，并连同消息一起发送到服务端。服务端回传时按 ID 匹配，不会重复添加。
- **输入的其他键**会浅合并到 `values`，并在收到第一条 `values` 事件时与服务端状态同步；若运行在收到任何回显前失败，则回滚。
- **每条消息的状态**由 `useMessageMetadata(stream, message.id).optimisticStatus` 提供（从 `"pending"` 变为 `"sent"`，消息回显前运行出错则变为 `"failed"`）。

```tsx
function Bubble({ stream, message }: { stream: AnyStream; message: BaseMessage }) {
  const { optimisticStatus } = useMessageMetadata(stream, message.id) ?? {};
  return (
    <div data-pending={optimisticStatus === "pending"}>
      {message.text}
      {optimisticStatus === "failed" && <RetryButton />}
    </div>
  );
}
```

如果只想呈现由服务端确认的状态，可为 Hook 设置 `optimistic: false`。例如，为了保证 SSR 或测试结果可复现，或处理非聊天状态图：

```tsx
const stream = useStream({ assistantId: "agent", optimistic: false });
```

## 6. 配套选择器 Hook 的工作方式 {#6-companion-selector-hooks--the-new-mental-model}

旧版 `useStream` 把所有内容放在同一个返回对象里。v1 只在根返回值上保留始终可用的数据，其余数据由按引用计数管理服务端订阅的**配套选择器 Hook** 提供。

| Hook | 取代的接口 |
| -------------------------------------------------- | ------------------------------------ |
| `useValues(stream)` | `stream.values` |
| `useMessages(stream)` | `stream.messages` |
| `useToolCalls(stream)` | `stream.toolCalls` |
| `useMessageMetadata(stream, msgId)` | `stream.getMessagesMetadata(msg, i)` |
| `useSubmissionQueue(stream)` | `stream.queue` |
| `useExtension(stream, name)` | 逐事件回调 |
| `useChannel(stream, channels)` | 原始事件回调 |
| `useChannelEffect(stream, channels, { onEvent })` | `onLangChainEvent`、`onCustomEvent` |
| `useAudio` / `useImages` / `useVideo` / `useFiles` | 无旧版对应接口 |

```tsx
// Before: everything on the root
const { messages, toolCalls, getMessagesMetadata, queue } = useStream({ assistantId });

// After: always-on stays on the root; rest moves to selectors
const stream = useStream({ assistantId });
const messages = useMessages(stream); // or just stream.messages
const metadata = useMessageMetadata(stream, messages.at(-1)?.id);
const { entries, size, cancel, clear } = useSubmissionQueue(stream);
```

### 6.1 从消息分叉（旧版 `branch` 流程） {#61-fork-from-message-the-old-branch-flow}

用 `useMessageMetadata` 读取与消息关联的检查点，再把检查点 ID 作为下一次提交的 `forkFrom`：

```tsx
function EditButton({ stream, message }: { stream: UseStreamReturn; message: BaseMessage }) {
  const metadata = useMessageMetadata(stream, message.id);

  return (
    <button
      disabled={!metadata?.parentCheckpointId}
      onClick={() => {
        const forkFrom = metadata?.parentCheckpointId;
        if (!forkFrom) return;
        void stream.submit({ messages: [new HumanMessage("...revised prompt...")] }, { forkFrom });
      }}
    >
      Edit from here
    </button>
  );
}
```

### 6.2 排队与取消（旧版 `queue` 流程） {#62-enqueue-and-cancel-the-old-queue-flow}

`multitaskStrategy: "enqueue"` 会在客户端记录待提交的请求。用 `useSubmissionQueue(stream)` 渲染及管理队列：

```tsx
function Composer({ stream }: { stream: UseStreamReturn }) {
  const { entries, cancel, clear } = useSubmissionQueue(stream);

  return (
    <>
      <button
        onClick={() =>
          stream.submit({ messages: [new HumanMessage("go")] }, { multitaskStrategy: "enqueue" })
        }
      >
        Queue turn
      </button>
      <ol>
        {entries.map((entry) => (
          <li key={entry.id}>
            pending... <button onClick={() => cancel(entry.id)}>cancel</button>
          </li>
        ))}
      </ol>
      {entries.length > 0 && <button onClick={clear}>Clear queue</button>}
    </>
  );
}
```

## 7. 子智能体与子图 {#7-subagents--subgraphs}

### 7.1 发现 {#71-discovery}

子智能体和子图现在会**主动发现，按需传输**。发现映射（`stream.subagents`、`stream.subgraphs`、`stream.subgraphsByNode`）保持同步，不产生额外传输开销；快照仅公开用于标识的字段：

```ts
interface SubagentDiscoverySnapshot {
  readonly id: string; // tool-call id that spawned it
  readonly name: string; // "researcher", "writer", ...
  readonly namespace: readonly string[];
  readonly parentId: string | null;
  readonly depth: number;
  readonly status: "pending" | "running" | "complete" | "error";
  // No messages / toolCalls / values. Use selector hooks below.
}
```

### 7.2 读取各子智能体的内容 {#72-per-subagent-content}

将读取 `subagent.messages`、`subagent.toolCalls` 和 `subagent.values` 的代码替换成对应的选择器，并将发现快照作为 `target` 传入：

```tsx
// Before
{
  [...stream.subagents.values()].map((s) => (
    <SubagentCard key={s.id} messages={s.messages} toolCalls={s.toolCalls} />
  ));
}

// After
{
  [...stream.subagents.values()].map((s) => (
    <SubagentCard key={s.id} stream={stream} subagent={s} />
  ));
}

function SubagentCard({ stream, subagent }) {
  const messages = useMessages(stream, subagent);
  const toolCalls = useToolCalls(stream, subagent);
  const values = useValues<ResearcherState>(stream, subagent);
}
```

第一个调用 `useMessages(stream, subagent)` 的组件挂载时，会开启仅覆盖 `subagent.namespace` 的 `messages` 通道订阅。最后一个使用者卸载时自动释放订阅。视图如果不渲染某个子智能体的消息，就不会产生该子智能体消息的传输开销。

### 7.3 已移除的辅助方法 {#73-removed-helpers}

`activeSubagents`、`getSubagent(id)`、`getSubagentsByType(name)`、`getSubagentsByMessage(msg)` 已移除。可就地推导等价结果：

```ts
const active = [...stream.subagents.values()].filter((subagent) => subagent.status === "running");

const researcher = [...stream.subagents.values()].find(
  (subagent) => subagent.name === "researcher",
);

const byType = new Map<string, SubagentDiscoverySnapshot[]>();
for (const subagent of stream.subagents.values()) {
  const bucket = byType.get(subagent.name) ?? [];
  bucket.push(subagent);
  byType.set(subagent.name, bucket);
}
```

## 8. 无界面工具（`tools` + `onTool`） {#8-headless-tools-tools--ontool}

旧版的 `tools` / `onTool` 选项原样保留。已经使用这组 API 的应用无需迁移。仍可从 `@langchain/react` 导入 `flushPendingHeadlessToolInterrupts`、`findHeadlessTool`、`handleHeadlessToolInterrupt` 等辅助函数。

## 9. 自定义传输：从 `UseStreamTransport` 迁移到 `AgentServerAdapter` {#9-custom-transports-usestreamtransport--agentserveradapter}

`AgentServerAdapter` 取代旧版 `UseStreamTransport` 接口和 `FetchStreamTransport` 类。它管理命令和事件流的整个传输过程，并与新版事件式流式传输协议的请求格式一致。便捷实现 `HttpAgentServerAdapter` 可满足常见场景，支持 SSE 和 WebSocket，也可以注入 `fetch`、`webSocketFactory` 和 `defaultHeaders`。

### 9.1 大多数应用：直接使用 `HttpAgentServerAdapter` {#91-most-apps-drop-in-httpagentserveradapter}

```tsx
// Before
import { FetchStreamTransport, useStream } from "@langchain/react";
const transport = new FetchStreamTransport({ apiUrl: "/api/chat" });
const stream = useStream({ transport });

// After
import { HttpAgentServerAdapter, useStream } from "@langchain/react";
const transport = new HttpAgentServerAdapter({
  apiUrl: "/api/chat",
  threadId: "thread-123", // required: the adapter is bound to a thread
  defaultHeaders: { Authorization: `Bearer ${token}` },
  // Optional: fetch override or webSocketFactory for WebSocket transports
  fetch: myAuthedFetch,
});
const stream = useStream({ transport });
```

### 9.2 自定义实现 {#92-custom-implementations}

如果曾自行实现 `UseStreamTransport`，请迁移至 `AgentServerAdapter`：

```ts
interface AgentServerAdapter {
  readonly threadId: string;
  open(): Promise<void>;
  send(command: Command): Promise<CommandResponse | ErrorResponse | void>;
  events(): AsyncIterable<Message>;
  openEventStream?(params: SubscribeParams): EventStreamHandle;
  close(): Promise<void>;

  // Optional — implement if your server supports them:
  getState?(): Promise<{
    values: unknown;
    checkpoint?: { checkpoint_id?: string } | null;
  } | null>;
  getHistory?(options?: { limit?: number }): Promise<
    Array<{
      values: unknown;
      checkpoint?: { checkpoint_id?: string } | null;
    }>
  >;
}
```

适配器会原样使用。传入自定义适配器时不会构造 Agent Server 的 `Client`，只使用自定义适配器的应用可通过 tree shaking 移除内置 SSE / WebSocket 传输实现。

### 9.3 可判别的选项 {#93-discriminated-options}

同时传入 `assistantId`、`apiUrl` 和 `transport: AgentServerAdapter` 会导致编译错误。完整接口参见[传输方式](https://reference.langchain.com/javascript/langchain-react/transports#custom-browser-adapter)。

```ts
useStream({
  assistantId: "agent",
  apiUrl: "http://localhost:2024",
  transport: myAdapter, // `apiUrl` is `never` on the custom-adapter branch
});
```

每个 `useStream` 实例只能选择一个分支。

## 10. `StreamProvider` / `useStreamContext` {#10-streamprovider--usestreamcontext}

提供者和使用者的调用方式未变。底层 `useStream` 有变，因此 Context 值也会变化，请按第 4 节更新解构代码。`StreamProviderProps<T>`（Agent Server 分支）和 `StreamProviderCustomProps<T>`（自定义适配器分支）分别对应选项联合类型的两个分支。

## 11. `useSuspenseStream` {#11-usesuspensestream}

`useSuspenseStream` 现在是基于 `useStream` 和控制器的 `hydrationPromise` 实现的轻量封装，与 v1 API 一致。旧版会预取 `threads.getHistory(threadId)` 到外部 `SuspenseCache`；v1 完全移除 `history`，直接使用控制器的状态恢复生命周期。

### 11.1 已移除的接口 {#111-what-was-dropped}

| 旧版接口 | v1 替代方案 |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| `SuspenseCache`、`createSuspenseCache`、`invalidateSuspenseCache` | 已移除。Hook 使用以 `(apiUrl, assistantId, threadId)` 为键的模块级缓存。 |
| `suspenseCache` 选项 | 已移除。调用方无需配置。 |
| `fetchStateHistory: { limit }` 预取选项 | 已移除。Hook 通过 `threads.getState()` 恢复状态，并在其完成前挂起渲染。 |
| 返回值中的 `branch` / `setBranch` / `history` / `getMessagesMetadata` | 与普通 `useStream` 相同，已移除。请改用配套 Hook（见第 6 节）。 |

### 11.2 返回结构 {#112-return-shape}

`UseSuspenseStreamReturn<T>` 在 `UseStreamReturn<T>` 的基础上有以下变化：

- 移除 `isLoading`、`isThreadLoading` 和 `hydrationPromise`，这些阶段由 Suspense 处理。
- 新增 `isStreaming: boolean`，因此可以用打字指示器区分流式输出和初次加载时的挂起状态。
- 非流式错误会抛给最近的错误边界，而不通过 `error` 暴露。

其他所有字段（`values`、`messages`、`toolCalls`、`interrupts`、`subagents`、`subgraphs`、`submit`、`stop`、`respond` 等）都与 `useStream` 的返回值完全一致。

### 11.3 最小用法示例 {#113-minimal-usage}

```tsx
import { Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useSuspenseStream } from "@langchain/react";

function App() {
  return (
    <ErrorBoundary fallback={<ErrorDisplay />}>
      <Suspense fallback={<Spinner />}>
        <Chat />
      </Suspense>
    </ErrorBoundary>
  );
}

function Chat() {
  const { messages, isStreaming } = useSuspenseStream({
    assistantId: "agent",
    apiUrl: "http://localhost:2024",
    threadId,
  });
  return <MessageList messages={messages} streaming={isStreaming} />;
}
```

切换线程时，只需更改 `threadId` 属性，组件会在新线程恢复状态期间再次挂起。

## 12. 类型辅助工具 {#12-type-helpers}

| 类型辅助工具 | 用途 |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `UseStreamReturn<T>`（别名：`UseStreamResult<T>`） | `useStream<T>` 完全推断后的返回类型。可以 `{ stream: UseStreamReturn<typeof agent> }` 的形式逐层传递属性。 |
| `AnyStream` | 擦除具体类型的流句柄（`UseStreamReturn<any, any, any>`）。 |
| `InferStateType<T>` | 从已编译的图、智能体品牌类型或工具数组中提取状态结构。 |
| `InferToolCalls<T>` | 推导工具调用结构的可判别联合类型。 |
| `InferSubagentStates<T>` | 根据 DeepAgent 品牌类型推导 `{ name: State, … }` 映射。 |
| `WidenUpdateMessages<T>` | 扩宽部分状态更新中 `messages` 的可接受类型。 |
| `StreamSubmitOptions<State, Configurable>` | `submit()` 接受的选项结构。 |
| `AgentServerAdapter`、`HttpAgentServerAdapter`、`HttpAgentServerAdapterOptions` | 自定义传输接口和便捷实现。 |
| `UseStreamOptions`、`AgentServerOptions`、`CustomAdapterOptions` | 可判别的选项联合类型，调用处通常不必显式使用。 |

### 12.1 已移除的旧版类型别名 {#121-legacy-type-aliases-removed}

**不兼容的变更：** 旧版由 `@langchain/react` 重新导出的部分类型别名及类，**现在不再由此包提供**：`UseStream`、`UseSuspenseStream`、`UseStreamCustom`、`UseStreamCustomOptions`、`UseStreamTransport`、`UseStreamThread`、`GetToolCallsType`、`QueueEntry`、`QueueInterface`、`SubagentStream`、`FetchStreamTransport` 等。

| 旧版名称 | v1 替代方案 |
| ------------------------------------------- | ------------------------------------------------------------------- |
| `UseStream<State, Bag>` | `UseStreamReturn<State>`（或 `UseStreamReturn<typeof agent>`）。 |
| `UseStreamOptions<State, Bag>` | `UseStreamOptions<State>`（也可由 Hook 自动推断）。 |
| `UseStreamTransport` | `AgentServerAdapter`（见第 9 节）。 |
| `FetchStreamTransport` | `HttpAgentServerAdapter`（见第 9 节）。 |
| `GetToolCallsType<State>` | `InferToolCalls<typeof agent>`。 |
| `UseSuspenseStream<…>` | `UseSuspenseStreamReturn<T>`（见第 11 节）。 |
| `QueueEntry`、`QueueInterface` | `SubmissionQueueEntry`、`UseSubmissionQueueReturn`（见第 6 节）。 |
| `SubagentStream`、`SubagentStreamInterface` | `SubagentDiscoverySnapshot` 与 `useMessages(stream, subagent)`（见第 7 节）。 |

如果无法一次迁移所有调用处，过渡期间可直接从 `@langchain/langgraph-sdk/ui` 导入旧类型。

### 12.2 同名的 `MessageMetadata` 类型 {#122-messagemetadata-collision}

**不兼容的变更：** v1 从 `@langchain/langgraph-sdk/stream` 导出形如 `{ parentCheckpointId }` 的新 `MessageMetadata`，与旧版的 `{ messageId, firstSeenState, branch, branchOptions }` 不同。旧调用处必须从 `@langchain/langgraph-sdk/ui` 导入旧类型。

## 13. 已知限制与服务端前提 {#13-known-gaps--server-side-prerequisites}

有些 v1 功能虽然接口已能接收相关选项，但并非所有服务端都支持端到端执行：

| 功能 | 当前状态 |
| ----------------------------------------- | ------------------------------------------------------------------------------- |
| `submit(input, { forkFrom })` | 类型允许该选项；通过 `run.start` 转发。 |
| `multitaskStrategy: "enqueue"` | 客户端完整支持，按顺序处理排队条目。 |
| `multitaskStrategy: "reject"` | 客户端完整支持，已有运行进行时，`submit()` 会抛出错误。 |
| `multitaskStrategy: "rollback"` | 取消当前运行，服务端移除该运行及其检查点，再派发新提交。 |
| `multitaskStrategy: "interrupt"`（默认） | 固定 SDK 版本在已观察到活动运行时使用此策略，保留已完成的步骤。见 [SDK 提交协调器](https://github.com/langchain-ai/langgraphjs/blob/572657e381fdf5c421904169b0f8c7c54f7f68d4/libs/sdk/src/stream/submit-coordinator.ts#L357-L370)。 |
| `useMessageMetadata().parentCheckpointId` | 从 `values` 事件的 `parent_checkpoint` 字段填充。 |

## 14. 常见问题 {#14-faq}

**分析系统仍需要原始事件流，应如何替换 `onLangChainEvent`、`onDebugEvent` 或 `onCustomEvent`？**

对于埋点或日志等逐事件副作用，直接替代方案是 `useChannelEffect`。它对每条事件调用一次回调，不会触发重新渲染：

```tsx
useChannelEffect(stream, ["lifecycle", "tools", "custom"], {
  replay: false,
  onEvent(event) {
    sendAnalytics(event);
  },
  onError(error) {
    logger.error(error);
  },
});
```

如果要**渲染**事件日志，请用 `useChannel(stream, channels)` 获取限定在特定命名空间且容量有上限的原始事件缓冲区，或用 `useExtension(stream, name)` 订阅指定扩展。若需采集应用级遥测，且不依赖组件是否已挂载，可用自定义 `AgentServerAdapter`（见第 9 节）传递原始事件流，再将事件同时转发给分析系统。

> 回调收到的是 v1 协议事件（`lifecycle.*`、`tools.*`、`messages.*`、`custom`），不是旧版 LangChain 事件名称（`on_chain_start`、`on_tool_end` 等）。请将协议事件映射到分析系统的结构；如果需要保留旧名称，可在后端归一化。

**后端只发送 `values` 事件，没有 `messages` 通道，流式传输还能正常工作吗？**
可以。`stream.messages` 同时合并 `messages` 通道的增量和 `values.messages` 快照。如果后端只发状态值，界面会一次呈现整轮消息，而不是逐词元显示。

**应用代码锁定了 `@langchain/langgraph-sdk` 的版本，需要升级吗？**
需要。`@langchain/react` v1 依赖 `@langchain/langgraph-sdk` 中的新版事件式流式传输运行时。

**怎么迁移显式指定多个泛型参数的 `useStream<State, Bag>` 调用？**
v1 使用三个泛型参数：`useStream<T, InterruptType, ConfigurableType>`，其中 `T` 可以是普通状态结构或智能体品牌类型。旧版 `Bag` 选项已移除。如果曾通过 `Bag` 传入 `InterruptType`，请将它移到第二个泛型参数位置。

```ts
// Before
useStream<MyState, { InterruptType: MyInterrupt }>({ ... });
// After
useStream<MyState, MyInterrupt>({ ... });
```

**旧版 `useStream` 和 `FetchStreamTransport` 接口去哪了？**

`@langchain/react` v1 已移除旧版 Hook 及旧版 `useSuspenseStream` 的实现：

- `import { FetchStreamTransport } from "@langchain/react"` 已无效，改为从同一个包导入 `HttpAgentServerAdapter`（见第 9 节）。
- 旧版类型别名（`UseStream`、`UseStreamOptions`、`UseStreamTransport`、`QueueEntry`、`SubagentStream` 等）不再重新导出，请使用第 12 节的 v1 名称。
- 仍然导出 `useSuspenseStream`，但现在是基于 `useStream` 的 v1 实现（见第 11 节）。

迁移期间仍需旧版类型的应用，可以直接从 `@langchain/langgraph-sdk/ui` 导入。`@langchain/react` 的产物已不包含 v1 之前的运行时代码。

**目前可以用 `multitaskStrategy: "enqueue"` 吗？**

可以，客户端完整支持。已有运行尚未结束时，以 `{ multitaskStrategy: "enqueue" }` 发出的提交会进入控制器的队列存储。可用 `useSubmissionQueue(stream)` 读取队列并调用 `cancel(id)` / `clear()` 管理它。活动运行结束后，按顺序派发待处理条目；切换线程会清空队列。

## 类 {#classes}

- [`HttpAgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter)
- [`MediaAssemblyError`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError)

## 函数 {#functions}

- [`applyHeadlessToolResumeCommand()`](https://reference.langchain.com/javascript/langchain-react/applyHeadlessToolResumeCommand)
- [`executeHeadlessTool()`](https://reference.langchain.com/javascript/langchain-react/executeHeadlessTool)
- [`filterOutHeadlessToolInterrupts()`](https://reference.langchain.com/javascript/langchain-react/filterOutHeadlessToolInterrupts)
- [`findHeadlessTool()`](https://reference.langchain.com/javascript/langchain-react/findHeadlessTool)
- [`flushPendingHeadlessToolInterrupts()`](https://reference.langchain.com/javascript/langchain-react/flushPendingHeadlessToolInterrupts)
- [`handleHeadlessToolInterrupt()`](https://reference.langchain.com/javascript/langchain-react/handleHeadlessToolInterrupt)
- [`headlessToolResumeCommand()`](https://reference.langchain.com/javascript/langchain-react/headlessToolResumeCommand)
- [`isHeadlessToolInterrupt()`](https://reference.langchain.com/javascript/langchain-react/isHeadlessToolInterrupt)
- [`parseHeadlessToolInterruptPayload()`](https://reference.langchain.com/javascript/langchain-react/parseHeadlessToolInterruptPayload)
- [`StreamProvider()`](https://reference.langchain.com/javascript/langchain-react/StreamProvider)
- [`useAudio()`](https://reference.langchain.com/javascript/langchain-react/useAudio)
- [`useAudioPlayer()`](https://reference.langchain.com/javascript/langchain-react/useAudioPlayer)
- [`useChannel()`](https://reference.langchain.com/javascript/langchain-react/useChannel)
- [`useChannelEffect()`](https://reference.langchain.com/javascript/langchain-react/useChannelEffect)
- [`useExtension()`](https://reference.langchain.com/javascript/langchain-react/useExtension)
- [`useFiles()`](https://reference.langchain.com/javascript/langchain-react/useFiles)
- [`useImages()`](https://reference.langchain.com/javascript/langchain-react/useImages)
- [`useMediaURL()`](https://reference.langchain.com/javascript/langchain-react/useMediaURL)
- [`useMessageMetadata()`](https://reference.langchain.com/javascript/langchain-react/useMessageMetadata)
- [`useMessages()`](https://reference.langchain.com/javascript/langchain-react/useMessages)
- [`useProjection()`](https://reference.langchain.com/javascript/langchain-react/useProjection)
- [`useStream()`](https://reference.langchain.com/javascript/langchain-react/useStream)
- [`useStreamContext()`](https://reference.langchain.com/javascript/langchain-react/useStreamContext)
- [`useSubmissionQueue()`](https://reference.langchain.com/javascript/langchain-react/useSubmissionQueue)
- [`useSuspenseStream()`](https://reference.langchain.com/javascript/langchain-react/useSuspenseStream)
- [`useToolCalls()`](https://reference.langchain.com/javascript/langchain-react/useToolCalls)
- [`useValues()`](https://reference.langchain.com/javascript/langchain-react/useValues)
- [`useVideo()`](https://reference.langchain.com/javascript/langchain-react/useVideo)
- [`useVideoPlayer()`](https://reference.langchain.com/javascript/langchain-react/useVideoPlayer)

## 接口 {#interfaces}

- [`AgentServerAdapter`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter)
- [`AssembledToolCall`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall)
- [`AudioMedia`](https://reference.langchain.com/javascript/langchain-react/AudioMedia)
- [`AudioPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle)
- [`FileMedia`](https://reference.langchain.com/javascript/langchain-react/FileMedia)
- [`FlushPendingHeadlessToolInterruptsOptions`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions)
- [`HeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolImplementation)
- [`HeadlessToolInterrupt`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolInterrupt)
- [`HttpAgentServerAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions)
- [`ImageMedia`](https://reference.langchain.com/javascript/langchain-react/ImageMedia)
- [`MediaBase`](https://reference.langchain.com/javascript/langchain-react/MediaBase)
- [`MessageMetadata`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata)
- [`StreamStopOptions`](https://reference.langchain.com/javascript/langchain-react/StreamStopOptions)
- [`StreamSubmitOptions`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions)
- [`SubagentDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot)
- [`SubgraphDiscoverySnapshot`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot)
- [`SubmissionQueueEntry`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry)
- [`ToolEvent`](https://reference.langchain.com/javascript/langchain-react/ToolEvent)
- [`UseAudioPlayerOptions`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions)
- [`UseChannelEffectOptions`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions)
- [`UseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn)
- [`UseSubmissionQueueReturn`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn)
- [`UseVideoPlayerOptions`](https://reference.langchain.com/javascript/langchain-react/UseVideoPlayerOptions)
- [`VideoMedia`](https://reference.langchain.com/javascript/langchain-react/VideoMedia)
- [`VideoPlayerHandle`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle)

## 类型 {#types}

- [`AgentServerOptions`](https://reference.langchain.com/javascript/langchain-react/AgentServerOptions)
- [`AnyHeadlessToolImplementation`](https://reference.langchain.com/javascript/langchain-react/AnyHeadlessToolImplementation)
- [`AnyMediaHandle`](https://reference.langchain.com/javascript/langchain-react/AnyMediaHandle)
- [`AnyStream`](https://reference.langchain.com/javascript/langchain-react/AnyStream)
- [`CustomAdapterOptions`](https://reference.langchain.com/javascript/langchain-react/CustomAdapterOptions)
- [`DefaultToolCall`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall)
- [`InferStateType`](https://reference.langchain.com/javascript/langchain-react/InferStateType)
- [`InferSubagentStates`](https://reference.langchain.com/javascript/langchain-react/InferSubagentStates)
- [`InferToolCalls`](https://reference.langchain.com/javascript/langchain-react/InferToolCalls)
- [`InferToolOutput`](https://reference.langchain.com/javascript/langchain-react/InferToolOutput)
- [`MediaAssemblyErrorKind`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyErrorKind)
- [`MediaBlockType`](https://reference.langchain.com/javascript/langchain-react/MediaBlockType)
- [`MessageMetadataMap`](https://reference.langchain.com/javascript/langchain-react/MessageMetadataMap)
- [`OnToolCallback`](https://reference.langchain.com/javascript/langchain-react/OnToolCallback)
- [`PlayerStatus`](https://reference.langchain.com/javascript/langchain-react/PlayerStatus)
- [`SelectorTarget`](https://reference.langchain.com/javascript/langchain-react/SelectorTarget)
- [`StreamProviderCustomProps`](https://reference.langchain.com/javascript/langchain-react/StreamProviderCustomProps)
- [`StreamProviderProps`](https://reference.langchain.com/javascript/langchain-react/StreamProviderProps)
- [`SubmissionQueueSnapshot`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueSnapshot)
- [`ToolCallFromTool`](https://reference.langchain.com/javascript/langchain-react/ToolCallFromTool)
- [`ToolCallsFromTools`](https://reference.langchain.com/javascript/langchain-react/ToolCallsFromTools)
- [`ToolCallState`](https://reference.langchain.com/javascript/langchain-react/ToolCallState)
- [`ToolCallStatus`](https://reference.langchain.com/javascript/langchain-react/ToolCallStatus)
- [`ToolCallWithResult`](https://reference.langchain.com/javascript/langchain-react/ToolCallWithResult)
- [`UseStreamOptions`](https://reference.langchain.com/javascript/langchain-react/UseStreamOptions)
- [`UseStreamResult`](https://reference.langchain.com/javascript/langchain-react/UseStreamResult)
- [`UseSuspenseStreamReturn`](https://reference.langchain.com/javascript/langchain-react/UseSuspenseStreamReturn)
- [`WidenUpdateMessages`](https://reference.langchain.com/javascript/langchain-react/WidenUpdateMessages)

## 常量 {#constants}

- [`apiUrl`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/apiUrl)
- [`getState`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/getState)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapter/threadId)
- [`cause`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/cause)
- [`kind`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/kind)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/messageId)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/MediaAssemblyError/partialBytes)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/AgentServerAdapter/threadId)
- [`args`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/args)
- [`callId`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/callId)
- [`error`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/id)
- [`input`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/input)
- [`name`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/name)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/namespace)
- [`output`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/output)
- [`status`](https://reference.langchain.com/javascript/langchain-react/AssembledToolCall/status)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/stream)
- [`transcript`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/transcript)
- [`type`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/AudioMedia/url)
- [`currentTime`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/currentTime)
- [`duration`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/duration)
- [`error`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/error)
- [`level`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/level)
- [`status`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/status)
- [`strategy`](https://reference.langchain.com/javascript/langchain-react/AudioPlayerHandle/strategy)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/FileMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/FileMedia/error)
- [`filename`](https://reference.langchain.com/javascript/langchain-react/FileMedia/filename)
- [`id`](https://reference.langchain.com/javascript/langchain-react/FileMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/FileMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/FileMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/FileMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/FileMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/FileMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/FileMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/FileMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/FileMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-react/FileMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/FileMedia/url)
- [`defer`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/defer)
- [`onTool`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/onTool)
- [`resumeSubmit`](https://reference.langchain.com/javascript/langchain-react/FlushPendingHeadlessToolInterruptsOptions/resumeSubmit)
- [`execute`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolImplementation/execute)
- [`tool`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolImplementation/tool)
- [`toolCall`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolInterrupt/toolCall)
- [`type`](https://reference.langchain.com/javascript/langchain-react/HeadlessToolInterrupt/type)
- [`apiUrl`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/apiUrl)
- [`asyncCaller`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/asyncCaller)
- [`defaultHeaders`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/defaultHeaders)
- [`fetch`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/fetch)
- [`onRequest`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/onRequest)
- [`paths`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/paths)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/threadId)
- [`webSocketFactory`](https://reference.langchain.com/javascript/langchain-react/HttpAgentServerAdapterOptions/webSocketFactory)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/error)
- [`height`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/height)
- [`id`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/url)
- [`width`](https://reference.langchain.com/javascript/langchain-react/ImageMedia/width)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/MediaBase/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/MediaBase/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/MediaBase/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/MediaBase/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/MediaBase/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/MediaBase/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/MediaBase/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/MediaBase/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/MediaBase/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/MediaBase/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/MediaBase/stream)
- [`url`](https://reference.langchain.com/javascript/langchain-react/MediaBase/url)
- [`optimisticStatus`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata/optimisticStatus)
- [`parentCheckpointId`](https://reference.langchain.com/javascript/langchain-react/MessageMetadata/parentCheckpointId)
- [`cancel`](https://reference.langchain.com/javascript/langchain-react/StreamStopOptions/cancel)
- [`_stateType`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/_stateType)
- [`config`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/config)
- [`forkFrom`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/forkFrom)
- [`metadata`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/metadata)
- [`multitaskStrategy`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/multitaskStrategy)
- [`onError`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/onError)
- [`signal`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/signal)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/StreamSubmitOptions/threadId)
- [`completedAt`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/completedAt)
- [`depth`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/depth)
- [`error`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/id)
- [`name`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/name)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/namespace)
- [`output`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/output)
- [`parentId`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/parentId)
- [`startedAt`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/startedAt)
- [`status`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/status)
- [`taskInput`](https://reference.langchain.com/javascript/langchain-react/SubagentDiscoverySnapshot/taskInput)
- [`completedAt`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/completedAt)
- [`id`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/id)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/namespace)
- [`nodeName`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/nodeName)
- [`startedAt`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/startedAt)
- [`status`](https://reference.langchain.com/javascript/langchain-react/SubgraphDiscoverySnapshot/status)
- [`createdAt`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/createdAt)
- [`id`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/id)
- [`options`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/options)
- [`runId`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/runId)
- [`values`](https://reference.langchain.com/javascript/langchain-react/SubmissionQueueEntry/values)
- [`args`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/args)
- [`duration`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/duration)
- [`error`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/error)
- [`name`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/name)
- [`phase`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/phase)
- [`result`](https://reference.langchain.com/javascript/langchain-react/ToolEvent/result)
- [`autoPlay`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/autoPlay)
- [`pcm`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/pcm)
- [`pcmMimePrefixes`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/pcmMimePrefixes)
- [`strategy`](https://reference.langchain.com/javascript/langchain-react/UseAudioPlayerOptions/strategy)
- [`bufferSize`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/bufferSize)
- [`enabled`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/enabled)
- [`onError`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/onError)
- [`onEvent`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/onEvent)
- [`replay`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/replay)
- [`target`](https://reference.langchain.com/javascript/langchain-react/UseChannelEffectOptions/target)
- [`assistantId`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/assistantId)
- [`client`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/client)
- [`error`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/error)
- [`hydrationPromise`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/hydrationPromise)
- [`interrupt`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/interrupt)
- [`interrupts`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/interrupts)
- [`isLoading`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/isLoading)
- [`isThreadLoading`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/isThreadLoading)
- [`messages`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/messages)
- [`subagents`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subagents)
- [`subgraphs`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subgraphs)
- [`subgraphsByNode`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/subgraphsByNode)
- [`threadId`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/threadId)
- [`toolCalls`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/toolCalls)
- [`values`](https://reference.langchain.com/javascript/langchain-react/UseStreamReturn/values)
- [`entries`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/entries)
- [`size`](https://reference.langchain.com/javascript/langchain-react/UseSubmissionQueueReturn/size)
- [`autoPlay`](https://reference.langchain.com/javascript/langchain-react/UseVideoPlayerOptions/autoPlay)
- [`blob`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/blob)
- [`error`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/error)
- [`id`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/id)
- [`messageId`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/messageId)
- [`mimeType`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/mimeType)
- [`monotonic`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/monotonic)
- [`namespace`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/namespace)
- [`node`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/node)
- [`objectURL`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/objectURL)
- [`partialBytes`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/partialBytes)
- [`stream`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/stream)
- [`type`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/type)
- [`url`](https://reference.langchain.com/javascript/langchain-react/VideoMedia/url)
- [`currentTime`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/currentTime)
- [`duration`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/duration)
- [`error`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/error)
- [`status`](https://reference.langchain.com/javascript/langchain-react/VideoPlayerHandle/status)
- [`args`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/args)
- [`id`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/id)
- [`name`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/name)
- [`type`](https://reference.langchain.com/javascript/langchain-react/DefaultToolCall/type)
- [`STREAM_CONTROLLER`](https://reference.langchain.com/javascript/langchain-react/STREAM_CONTROLLER)
