---
title: "Human-in-the-Loop"
titleZh: "人在回路"
source: https://docs.langchain.com/oss/python/langchain/frontend/human-in-the-loop
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找其他页面。

# 人在回路

> 通过中断加入人工审批流程

有些智能体操作不适合自动执行。智能体准备发送电子邮件、删除记录、执行金融交易或采取其他不可逆操作时，应先由人审核并批准。人在回路（HITL）模式会暂停智能体，把待处理的操作展示给用户，等用户明确批准后才继续执行该操作。

HITL 依赖 LangGraph 的中断和检查点，因此暂停状态能够持久保存。即使用户刷新页面，或者审核者从另一个组件作出决定，智能体也能从原来的暂停位置继续，而不必重跑整个流程。

> [!NOTE]
>
> 本页使用默认的批量中断模式。若要按调用分别中断（`interrupt_mode="per_call"`），请参阅[每次工具调用暂停一次](https://docs.langchain.com/oss/python/langchain/human-in-the-loop.md#pause-once-per-tool-call)。

## 中断如何工作 {#how-interrupts-work}

LangGraph 智能体支持**中断**。这是事先明确的暂停点，执行到这里时，智能体会将控制权交还给客户端。触发中断后：

1. 智能体停止执行，并发出中断数据。
2. [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 钩子通过 `stream.interrupt` 提供中断信息。
3. 界面渲染审核卡片，提供批准、拒绝或编辑选项。
4. 用户作出决定。
5. 代码调用 `stream.submit()`，发送恢复命令。
6. 智能体从暂停处继续运行。

前端 SDK 会将中断信息与其余线程状态一起保存。界面可以按需要把审核卡片放进聊天记录、审核队列或管理面板，也可以使用模态窗口，在作出决定前阻止用户执行下一步操作。

## 设置 `useStream` {#setting-up-usestream}

将 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接入支持人在回路的智能体。图触发中断后，钩子通过 `stream.interrupt` 提供待处理的数据。该值存在时渲染审批卡片；用户批准、拒绝或编辑操作后，调用 `stream.submit(null, { command: { resume: response } })` 恢复运行。

> [!NOTE]
>
> 示例使用 `useStream<typeof myAgent>` 获得类型安全的流式状态。有关类型推断，请参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 后端的说明。

```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";

const AGENT_URL = "http://localhost:2024";

export function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "human_in_the_loop",
  });

  const interrupt = stream.interrupt;

  return (
    <div>
      {stream.messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
      {interrupt && (
        <ApprovalCard
          interrupt={interrupt}
          onRespond={(response) =>
            stream.submit(null, { command: { resume: response } })
          }
        />
      )}
    </div>
  );
}
```

```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script setup lang="ts">
import { useStream } from "@langchain/vue";

const AGENT_URL = "http://localhost:2024";

const stream = useStream<typeof myAgent>({
  apiUrl: AGENT_URL,
  assistantId: "human_in_the_loop",
});

function handleRespond(response: HITLResponse) {
  stream.submit(null, { command: { resume: response } });
}
</script>

<template>
  <div>
    <Message
      v-for="msg in stream.messages.value"
      :key="msg.id"
      :message="msg"
    />
    <ApprovalCard
      v-if="stream.interrupt.value"
      :interrupt="stream.interrupt.value"
      @respond="handleRespond"
    />
  </div>
</template>
```

```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
<script lang="ts">
  import { useStream } from "@langchain/svelte";

  const AGENT_URL = "http://localhost:2024";

  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "human_in_the_loop",
  });

  function handleRespond(response: HITLResponse) {
    stream.submit(null, { command: { resume: response } });
  }
</script>

<div>
  {#each stream.messages as msg (msg.id)}
    <Message message={msg} />
  {/each}

  {#if stream.interrupt}
    <ApprovalCard interrupt={stream.interrupt} onRespond={handleRespond} />
  {/if}
</div>
```

```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Component } from "@angular/core";
import { injectStream } from "@langchain/angular";
import type { HITLResponse } from "langchain";

const AGENT_URL = "http://localhost:2024";

@Component({
  selector: "app-chat",
  template: `
    @for (msg of stream.messages(); track msg.id) {
      <app-message [message]="msg" />
    }
    @if (stream.interrupt()) {
      <app-approval-card
        [interrupt]="stream.interrupt()"
        (respond)="handleRespond($event)"
      />
    }
  `,
})
export class ChatComponent {
  stream = injectStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "human_in_the_loop",
  });

  handleRespond(response: HITLResponse) {
    this.stream.submit(null, { command: { resume: response } });
  }
}
```

## 中断数据 {#the-interrupt-payload}

智能体暂停时，`stream.interrupt` 包含一个 [HITLRequest](https://reference.langchain.com/python/langchain/agents/middleware/human_in_the_loop/HITLRequest)，结构如下：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
interface HITLRequest {
  actionRequests: ActionRequest[];
  reviewConfigs: ReviewConfig[];
}

interface ActionRequest {
  name: string;
  args: Record<string, unknown>;
  description?: string;
}

interface ReviewConfig {
  allowedDecisions: ("approve" | "reject" | "edit" | "respond")[];
}
```

| 属性 | 说明 |
| - | - |
| `actionRequests` | 智能体希望执行的待审操作数组 |
| `actionRequests[].name` | 操作名称，例如 `"send_email"` 或 `"delete_record"` |
| `actionRequests[].args` | 操作的结构化参数 |
| `actionRequests[].description` | 可选的文字说明，解释操作的用途 |
| `reviewConfigs` | 每个操作的审核配置，决定可用的选项 |
| `reviewConfigs[].allowedDecisions` | 要显示的按钮：`"approve"`、`"reject"`、`"edit"`、`"respond"` |

## 决定类型 {#decision-types}

人在回路模式支持四种决定：

### 批准 {#approve}

用户确认按原样执行操作：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response: HITLResponse = {
  decisions: [{ type: "approve" }],
};

stream.submit(null, { command: { resume: response } });
```

### 拒绝 {#reject}

用户拒绝操作，可附上拒绝理由。工具不会执行：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response: HITLResponse = {
  decisions: [
    {
      type: "reject",
      message: "The email tone is too aggressive. Do not send it.",
    },
  ],
};

stream.submit(null, { command: { resume: response } });
```

> [!NOTE]
>
> 操作被拒绝时，智能体会收到拒绝理由，并据此决定下一步。如果省略 `message`，后端会发送默认消息，说明工具未执行，除非用户要求，否则不要重试同一次工具调用。如果工具会产生外部影响，请清楚说明智能体应放弃该操作、追问，还是尝试更安全的替代方案。

### 编辑 {#edit}

用户修改操作参数，再予以批准：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response: HITLResponse = {
  decisions: [
    {
      type: "edit",
      editedAction: {
        name: actionRequest.name,
        args: {
          ...actionRequest.args,
          subject: "Updated subject line",
          body: "Revised email body with softer language.",
        },
      },
    },
  ],
};

stream.submit(null, { command: { resume: response } });
```

### 回复 {#respond}

用户直接回答用于向人提问的工具。`message` 会作为工具结果返回，工具本身不执行：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response: HITLResponse = {
  decisions: [{ type: "respond", message: "Blue." }],
};

stream.submit(null, { command: { resume: response } });
```

> [!NOTE]
>
> 如果工具只是等待人提供输入的占位符，例如 `ask_user`，可以用 `respond`。不要用 `respond` 拒绝提议的操作，因为它会被当作成功的工具结果返回给模型。

## 构建 `ApprovalCard` {#building-the-approvalcard}

以下展示审批卡片如何处理审核决定。界面可为每个操作分别显示一张卡片，但用于恢复运行的数据是一个 `HITLResponse`，其中每个待审操作各有一条决定：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
async function approveAll() {
  const resume: HITLResponse = {
    decisions: actionRequests.map(() => ({ type: "approve" })),
  };
  await stream.submit(null, { command: { resume } });
}

async function rejectOne(index: number, message: string) {
  const resume: HITLResponse = {
    decisions: actionRequests.map((_, i) =>
      i === index
        ? { type: "reject", message }
        : { type: "reject", message: "Rejected along with other actions" },
    ),
  };
  await stream.submit(null, { command: { resume } });
}

async function editOne(index: number, editedArgs: Record<string, unknown>) {
  const originalAction = actionRequests[index];
  const resume: HITLResponse = {
    decisions: actionRequests.map((_, i) =>
      i === index
        ? {
            type: "edit",
            editedAction: { name: originalAction.name, args: editedArgs },
          }
        : { type: "approve" },
    ),
  };
  await stream.submit(null, { command: { resume } });
}
```

## 恢复流程 {#the-resume-flow}

用户作出决定后，完整的处理过程如下：

1. 调用 `stream.submit(null, { command: { resume: hitlResponse } })`。
2. [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 钩子把 `HITLResponse` 发送给 LangGraph 后端。
3. 智能体收到 `HITLResponse` 并继续执行。`decisions` 中的每个条目可以是：
   * `{ type: "approve" }`：智能体继续执行该操作。
   * `{ type: "reject", message }`：不执行工具。智能体收到拒绝理由后决定下一步。
   * `{ type: "edit", editedAction }`：智能体使用编辑过的参数运行工具。
   * `{ type: "respond", message }`：不执行工具，直接返回人工提供的消息作为工具结果。
4. 智能体恢复流式输出时，`interrupt` 属性重置为 `null`。

> [!TIP]
>
> 智能体的一次运行可包含多个审核点。例如，智能体可以先请用户批准执行搜索，再请用户批准把搜索结果通过电子邮件发送出去。各次中断独立处理。

## 处理多个待审操作 {#handling-multiple-pending-actions}

智能体希望同时执行多个操作时，一次中断中可以包含多个 `actionRequests`。为每个操作渲染一张卡片，收齐所有决定后再恢复运行：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
function MultiActionReview({
  interrupt,
  onRespond,
}: {
  interrupt: { value: HITLRequest };
  onRespond: (response: HITLResponse) => void;
}) {
  const [decisions, setDecisions] = useState<Record<number, HITLResponse["decisions"][number]>>({});
  const request = interrupt.value;

  const allDecided =
    Object.keys(decisions).length === request.actionRequests.length;

  return (
    <div className="space-y-4">
      {request.actionRequests.map((action, i) => (
        <SingleActionCard
          key={i}
          action={action}
          config={request.reviewConfigs[i]}
          onDecide={(response) =>
            setDecisions((prev) => ({ ...prev, [i]: response }))
          }
        />
      ))}
      {allDecided && (
        <button
          className="rounded bg-green-600 px-4 py-2 text-white"
          onClick={() =>
            onRespond({
              decisions: request.actionRequests.map((_, i) => decisions[i]),
            })
          }
        >
          Submit All Decisions
        </button>
      )}
    </div>
  );
}
```

## 自定义中断表单 {#custom-interrupt-forms}

[恢复流程](#the-resume-flow)使用 `humanInTheLoopMiddleware`，用一个通用卡片为工具提供批准、拒绝、编辑和回复选项。有时一组通用按钮并不够：预订机票、审批退款、审核社交媒体帖子需要不同的表单，各自有不同的字段、校验规则和提示文字。在这种情况下，可在**工具内部**调用 `interrupt()`，并让中断数据描述界面应渲染的表单。每个工具都可以定义一套不同的界面。

### 在中断数据中描述表单 {#describe-the-form-in-the-interrupt-payload}

`interrupt()` 接受任何可序列化为 JSON 的值。你可以用一份卡片描述表单类型、标题、供审核者判断的上下文，以及需要填写的字段。`interrupt()` 的输入和返回值支持泛型（`interrupt<I, R>(value: I): R`），因此可以为卡片（`InterruptCard`）和用户决定（`ReviewDecision`）定义类型。导出这些类型，前端即可导入并与智能体保持一致：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, tool } from "langchain";
import { interrupt } from "@langchain/langgraph";
import { z } from "zod";

export interface FormField {
  name: string;
  label: string;
  type: "select" | "checkbox" | "textarea" | "currency";
  options?: string[];
  default?: unknown;
}

/** What the user resolves the interrupt with. */
export interface ReviewDecision {
  approved: boolean;
  /** Edited / collected form values the tool should act on. */
  values?: Record<string, unknown>;
}

/** The form spec ("card") an interrupt hands to the frontend. */
export interface InterruptCard {
  formType: "flight-booking" | "refund-approval" | "content-review";
  tool: string;
  title: string;
  context: Record<string, unknown>;
  fields: FormField[];
  /** Populated by the frontend when it commits the resolved card to state. */
  resolved?: boolean;
  decision?: ReviewDecision;
}

const bookFlight = tool(
  async ({ origin, destination, date, passengers }) => {
    // Pause the tool and hand the frontend a typed form spec; the typed return
    // is whatever the UI resolves the interrupt with.
    const decision = interrupt<InterruptCard, ReviewDecision>({
      formType: "flight-booking",
      tool: "book_flight",
      title: "Confirm flight booking",
      context: { origin, destination, date, passengers },
      fields: [
        {
          name: "seatClass",
          label: "Seat class",
          type: "select",
          options: ["Economy", "Premium Economy", "Business"],
          default: "Economy",
        },
        { name: "insurance", label: "Add trip insurance", type: "checkbox", default: false },
      ],
    });

    if (!decision.approved) {
      return `Booking cancelled. No flight from ${origin} to ${destination} was reserved.`;
    }

    // Run the real (possibly slow) work with the values the human confirmed.
    const seatClass = String(decision.values?.seatClass ?? "Economy");
    return `Flight booked from ${origin} to ${destination} in ${seatClass}.`;
  },
  {
    name: "book_flight",
    description: "Book a flight. Requires human confirmation of trip details.",
    schema: z.object({
      origin: z.string(),
      destination: z.string(),
      date: z.string(),
      passengers: z.number().int().min(1),
    }),
  },
);
```

给每个工具定义不同的 `formType`，例如 `"refund-approval"` 或 `"content-review"`。前端可以按 `formType` 选择相应的表单。

### 按工具渲染不同表单 {#render-a-different-form-per-tool}

客户端通过 `stream.interrupt.value` 收到卡片。从智能体模块导入 `InterruptCard` 和 `ReviewDecision` 类型，让表单与数据结构保持一致；然后根据 `formType` 选择表单，并将 `fields` 传给相应的输入组件：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { useStream } from "@langchain/react";
import type { InterruptCard, ReviewDecision } from "./agent";

function Chat() {
  const stream = useStream<typeof myAgent>({
    apiUrl: AGENT_URL,
    assistantId: "hitl_interrupt_forms",
  });

  const card = stream.interrupt?.value as InterruptCard | undefined;

  return (
    <div>
      {stream.messages.map((msg) => (
        <Message key={msg.id} message={msg} />
      ))}
      {card && <InterruptForm card={card} onResolve={handleResolve} />}
    </div>
  );
}

// `InterruptForm` renders a flight / refund / content card based on
// `card.formType`, collects `card.fields`, and calls `onResolve` with the
// user's decision and edited values.
```

### 用 `respond(decision, { update })` 让卡片留在界面上 {#keep-the-card-on-screen-with-respond-decision--update-}

普通中断一旦恢复，卡片会随中断状态清除而消失，只留下工具结果。这会让包含审核信息的卡片在执行过程中突然消失。要保留卡片，可以用 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 的 `respond` 方法在**同一个超步**中恢复运行，并将一条携带卡片的消息写入状态：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { AIMessage } from "langchain";

function handleResolve(decision: ReviewDecision) {
  // Snapshot the card with the decision baked in so it renders read-only.
  const resolvedCard = { ...card, resolved: true, decision };
  const cardMessage = new AIMessage({
    content: `Review ${decision.approved ? "approved" : "declined"}.`,
    response_metadata: { cards: resolvedCard },
  });

  // Resume the interrupt AND push the card into state atomically. Maps to
  // LangGraph's `Command(resume, update)`: one checkpoint, no extra state write.
  stream.respond(decision, { update: { messages: [cardMessage] } });
}
```

`respond(response, { update })` 会**先在界面上应用** `update`：卡片立刻显示，后端在恢复运行后返回同一条消息时，前端再按 ID 对齐。后端不会重复发出卡片，所以即使工具运行较慢，卡片也不会闪烁或消失。要渲染已处理的卡片，可从消息中读取它：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{stream.messages.map((msg) => {
  const card = (msg.response_metadata as { cards?: InterruptCard })?.cards;
  if (card) return <InterruptForm key={msg.id} card={card} readOnly />;
  return <Message key={msg.id} message={msg} />;
})}
```

> [!TIP]
>
> 处理完的卡片保存在消息历史中，刷新后仍会显示，且读取该线程的所有组件都能看到。人工决定也随之进入持久保存的对话记录，而不会只留在临时界面状态里。

## 最佳实践 {#best-practices}

实现人在回路流程时，可以参考以下做法：

* **提供明确的上下文。** 说明智能体想做什么、为什么要做，显示操作说明及完整参数。
* **简化批准。** 操作没有问题时，一次点击就能批准。需要多步交互的流程可留给拒绝和编辑。
* **校验编辑后的参数。** 发送前先校验参数是否符合工具的输入架构。若输入有误，在对应字段旁显示错误信息。
* **持久保存中断状态。** 用户刷新页面后，仍应看到中断及其详情。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 通过线程的检查点处理这一点。
* **记录所有决定。** 为便于审计，记录每次批准、拒绝和编辑的时间及作出决定的用户。
* **合理设置超时。** 长时间运行的智能体不应无限期等待审核。可以显示已等待的时长。

***

可通过 MCP 将[这些文档](https://docs.langchain.com/use-these-docs.md)接入你使用的智能体，获取实时回答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/human-in-the-loop.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
