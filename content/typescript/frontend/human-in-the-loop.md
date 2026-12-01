---
title: "Human-in-the-Loop"
titleZh: "人工介入"
descriptionZh: "利用中断和检查点，构建支持审批、拒绝、编辑和直接回复的前端工作流。"
source: https://docs.langchain.com/oss/javascript/langchain/frontend/human-in-the-loop
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 人工介入

> 通过中断和人工审核添加审批工作流

并非智能体的每项操作都适合无人监管地执行。发送邮件、删除记录、执行金融交易或进行其他不可撤销的操作前，都需要人工先审核并批准。人工介入（Human-in-the-Loop，HITL）模式让智能体暂停执行，向用户展示待处理的操作，并在收到明确批准后才恢复。

HITL 建立在 LangGraph 的中断和检查点之上，因此暂停状态可以持久保存。即使用户刷新页面，或者审核者从另一个组件作出决定，智能体也能从执行停止的确切位置恢复，无需重放整个运行。

> [!NOTE]
>
> 本页使用默认的批量中断模式。若要为每次工具调用分别中断（`interruptMode: "per_call"`），请参阅[每次工具调用暂停一次](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md#pause-once-per-tool-call)。

## 中断的工作原理 {#how-interrupts-work}

LangGraph 智能体支持**中断**：智能体会在明确的暂停点把控制权交还给客户端。遇到中断时：

1. 智能体停止执行，并发出中断载荷
2. [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) Hook 通过 `stream.interrupt` 暴露中断
3. 界面渲染一张审核卡片，提供批准、拒绝和编辑选项
4. 用户作出决定
5. 代码通过 `stream.submit()` 发送恢复命令
6. 智能体从暂停处继续执行

前端 SDK 把中断与线程的其他状态一同保存，因此可以把它渲染在任何合适的位置：聊天记录中、审核队列中、管理面板中，或一个在作出决定前阻止用户继续操作的模态框中。

## 设置 `useStream` {#setting-up-usestream}

将 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 接入支持人工介入的智能体。图遇到中断时，Hook 会通过 `stream.interrupt` 暴露待处理的载荷。只要该值存在，就渲染审批卡片；待用户批准、拒绝或编辑操作后，用 `stream.submit(null, { command: { resume: response } })` 恢复执行。

> [!NOTE]
>
> 代码示例使用 `useStream<typeof myAgent>` 来保证流式状态的类型安全。Python 或 JavaScript 后端的用法请分别参阅 [Python](https://docs.langchain.com/oss/python/langchain/frontend/overview.md#type-inference) 或 [JavaScript](https://docs.langchain.com/oss/javascript/langchain/frontend/overview.md#type-inference) 的类型推断说明。

> [tab] React
>
> ```tsx React theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { useStream } from "@langchain/react";
>
> const AGENT_URL = "http://localhost:2024";
>
> export function Chat() {
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "human_in_the_loop",
>   });
>
>   const interrupt = stream.interrupt;
>
>   return (
>     <div>
>       {stream.messages.map((msg) => (
>         <Message key={msg.id} message={msg} />
>       ))}
>       {interrupt && (
>         <ApprovalCard
>           interrupt={interrupt}
>           onRespond={(response) =>
>             stream.submit(null, { command: { resume: response } })
>           }
>         />
>       )}
>     </div>
>   );
> }
> ```

> [tab] Vue
>
> ```vue Vue theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script setup lang="ts">
> import { useStream } from "@langchain/vue";
>
> const AGENT_URL = "http://localhost:2024";
>
> const stream = useStream<typeof myAgent>({
>   apiUrl: AGENT_URL,
>   assistantId: "human_in_the_loop",
> });
>
> function handleRespond(response: HITLResponse) {
>   stream.submit(null, { command: { resume: response } });
> }
> </script>
>
> <template>
>   <div>
>     <Message
>       v-for="msg in stream.messages.value"
>       :key="msg.id"
>       :message="msg"
>     />
>     <ApprovalCard
>       v-if="stream.interrupt.value"
>       :interrupt="stream.interrupt.value"
>       @respond="handleRespond"
>     />
>   </div>
> </template>
> ```

> [tab] Svelte
>
> ```svelte Svelte theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> <script lang="ts">
>   import { useStream } from "@langchain/svelte";
>
>   const AGENT_URL = "http://localhost:2024";
>
>   const stream = useStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "human_in_the_loop",
>   });
>
>   function handleRespond(response: HITLResponse) {
>     stream.submit(null, { command: { resume: response } });
>   }
> </script>
>
> <div>
>   {#each stream.messages as msg (msg.id)}
>     <Message message={msg} />
>   {/each}
>
>   {#if stream.interrupt}
>     <ApprovalCard interrupt={stream.interrupt} onRespond={handleRespond} />
>   {/if}
> </div>
> ```

> [tab] Angular
>
> ```ts Angular theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { Component } from "@angular/core";
> import { injectStream } from "@langchain/angular";
> import type { HITLResponse } from "langchain";
>
> const AGENT_URL = "http://localhost:2024";
>
> @Component({
>   selector: "app-chat",
>   template: `
>     @for (msg of stream.messages(); track msg.id) {
>       <app-message [message]="msg" />
>     }
>     @if (stream.interrupt()) {
>       <app-approval-card
>         [interrupt]="stream.interrupt()"
>         (respond)="handleRespond($event)"
>       />
>     }
>   `,
> })
> export class ChatComponent {
>   stream = injectStream<typeof myAgent>({
>     apiUrl: AGENT_URL,
>     assistantId: "human_in_the_loop",
>   });
>
>   handleRespond(response: HITLResponse) {
>     this.stream.submit(null, { command: { resume: response } });
>   }
> }
> ```

## 中断载荷 {#the-interrupt-payload}

智能体暂停时，`stream.interrupt` 包含一个 [`HITLRequest`](https://reference.langchain.com/javascript/langchain/index/HITLRequest)，结构如下：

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
| `actionRequests` | 智能体打算执行的待处理操作数组 |
| `actionRequests[].name` | 操作名称，例如 `"send_email"`、`"delete_record"` |
| `actionRequests[].args` | 操作的结构化参数 |
| `actionRequests[].description` | 可选的人类可读操作说明 |
| `reviewConfigs` | 每项操作允许哪些决定的配置 |
| `reviewConfigs[].allowedDecisions` | 要显示的按钮：`"approve"`、`"reject"`、`"edit"`、`"respond"` |

## 决定类型 {#decision-types}

HITL 模式支持四种决定：

### 批准 {#approve}

用户确认按原样执行操作：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response: HITLResponse = {
  decisions: [{ type: "approve" }],
};

stream.submit(null, { command: { resume: response } });
```

### 拒绝 {#reject}

用户拒绝该操作，并可提供理由。工具不会执行：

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
> 操作遭到拒绝时，智能体会收到拒绝理由，并可决定下一步怎么做。如果省略 `message`，后端会使用默认消息，告诉模型工具没有执行，除非用户要求，否则不要重试同一工具调用。对于会产生外部影响的工具，请写明应放弃操作、向用户追问，还是尝试更安全的替代方法。

### 编辑 {#edit}

用户修改操作参数后再批准：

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

### 直接回复 {#respond}

对于用于向用户提问的工具，用户可以直接回复。`message` 会成为工具结果，而工具本身不会执行：

```ts theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const response: HITLResponse = {
  decisions: [{ type: "respond", message: "Blue." }],
};

stream.submit(null, { command: { resume: response } });
```

> [!NOTE]
>
> 如果工具专门用来接收人工输入，例如提示智能体向用户收集信息的 `ask_user`，请使用 `respond`。不要用 `respond` 拒绝拟执行的操作，因为它会作为成功的工具结果返回给模型。

## 构建 ApprovalCard {#building-the-approvalcard}

以下是审批卡片提交决定的方式。界面可为每项操作显示一张卡片，但恢复执行时应提交一个 `HITLResponse`，其中每项待处理操作各对应一条决定：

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

用户作出决定后，完整流程如下：

1. 调用 `stream.submit(null, { command: { resume: hitlResponse } })`
2. [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) Hook 将恢复命令发送给 LangGraph 后端
3. 智能体收到 `HITLResponse` 并继续执行。`decisions` 中的每项都可以是：
   * `{ type: "approve" }`：智能体继续执行操作
   * `{ type: "reject", message }`：工具不执行；智能体先收到拒绝消息，再决定下一步
   * `{ type: "edit", editedAction }`：智能体用修改后的参数运行工具
   * `{ type: "respond", message }`：直接把人工回复作为工具结果返回，无需执行工具
4. 智能体恢复流式传输时，`interrupt` 属性重置为 `null`

> [!TIP]
>
> 单次智能体运行可以串联多个 HITL 检查点。例如，智能体先请求批准搜索，再在发送包含搜索结果的邮件前请求批准。各次中断独立处理。

## 处理多个待审批操作 {#handling-multiple-pending-actions}

当智能体想同时执行多项操作时，一次中断可以包含多个 `actionRequests`。为每项操作渲染一张卡片，在收齐所有决定后再恢复执行：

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

[恢复流程](#the-resume-flow)使用 `humanInTheLoopMiddleware`，给工具配上一张通用的批准、拒绝、编辑和直接回复卡片。但有时一组通用按钮不够：预订航班、批准退款和审核社交媒体帖子各需要不同的表单字段、验证逻辑和文案。遇到这类情况，可以**在工具内部**调用 `interrupt()`，用载荷描述界面应该渲染的表单。这样，每个工具都能呈现完全不同的界面。

### 在中断载荷中描述表单 {#describe-the-form-in-the-interrupt-payload}

`interrupt()` 接受任何可序列化为 JSON 的值，因此可以提供一张前端能够渲染的“卡片”，例如表单类型、标题、供人工审核的上下文以及要收集的字段。`interrupt()` 的输入类型和返回类型都是泛型参数（`interrupt<I, R>(value: I): R`），因此可以为发出的卡片（`InterruptCard`）和用户提交的决定（`ReviewDecision`）指定类型。将这些类型导出，供前端导入，以便保持一致：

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

给每个工具指定不同的 `formType`，例如 `"refund-approval"` 或 `"content-review"`，这样前端就可以按类型渲染相应的表单。

### 为不同的工具渲染不同的表单 {#render-a-different-form-per-tool}

在客户端，卡片通过 `stream.interrupt.value` 到达。从智能体模块导入 `InterruptCard` 和 `ReviewDecision` 类型，让表单与载荷保持一致；根据 `formType` 选择对应表单，再用 `fields` 填充输入控件：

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

### 使用 `respond(decision, { update })` 保留卡片 {#keep-the-card-on-screen-with-respond-decision--update-}

普通中断一解决，卡片就会在中断清除时消失，只返回工具结果。这会让详细的审核卡片在运行中途突然消失。如果希望继续显示卡片，请在**同一个**超步中解决中断，并通过 [`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 的 `respond` 将携带卡片的消息提交到状态：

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

`respond(response, { update })` 会**乐观地**应用 `update`：卡片立即显示，恢复的运行回传同一条消息后，再按 ID 对齐状态。后端不会重新发出卡片，因此即便工具运行较慢，卡片也会继续显示而不闪烁。要渲染已处理的卡片，从消息中读取即可：

```tsx theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
{stream.messages.map((msg) => {
  const card = (msg.response_metadata as { cards?: InterruptCard })?.cards;
  if (card) return <InterruptForm key={msg.id} card={card} readOnly />;
  return <Message key={msg.id} message={msg} />;
})}
```

> [!TIP]
>
> 已处理的卡片保存在消息历史中，因此刷新页面也不会丢失，读取该线程的所有组件都能看到。人工决定会成为持久对话记录的一部分，而不只是临时的界面状态。

## 最佳实践 {#best-practices}

实现 HITL 工作流时，请参考以下建议：

* **提供清楚的上下文**。说明智能体要做什么以及为什么，包括操作描述和完整参数。
* **简化批准流程**。操作没问题时，用户点一次就能批准。把多步流程留给拒绝或编辑。
* **验证修改过的参数**。用户编辑操作参数后，先验证 JSON 结构，再发送。有格式错误就在对应位置提示。
* **持久保存中断状态**。用户刷新页面后仍应能看到中断。[`useStream`](https://reference.langchain.com/javascript/langchain-react/index/useStream) 通过线程的检查点处理这一点。
* **记录所有决定**。为便于审计，记录每次批准、拒绝或编辑的时间，以及作出决定的用户。
* **合理设置超时**。不要让长时间运行的智能体无限期地等待人工审核。可在界面中显示智能体已等待多久。

***

通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs.md)到你选择的智能体，实时获取答案。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/frontend/human-in-the-loop.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
