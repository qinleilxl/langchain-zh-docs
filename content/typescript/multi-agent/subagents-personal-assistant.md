---
title: Build a personal assistant with subagents
titleZh: 用子智能体构建个人助理
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents-personal-assistant
status: translated
---

> ## 文档索引
> 获取完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先从索引中查找相关页面。

# 用子智能体构建个人助理

## 概览 {#overview}

**主管模式（supervisor pattern）**是一种[多智能体](https://docs.langchain.com/oss/javascript/langchain/multi-agent.md)架构，由一个中央主管智能体协调多个专业智能体。它适合需要多种专业能力的任务。相比让一个智能体跨领域挑选所有工具，这种模式为不同领域创建专门的智能体，由了解全局工作流的主管统一协调。

本教程将通过一个贴近实际的工作流构建个人助理，展示这一模式的好处。系统会协调两个职责不同的专业智能体：

* **日历智能体**：负责日程安排、空闲时间查询和日历活动管理。
* **邮件智能体**：负责沟通、草拟消息和发送通知。

系统还会接入[人工审核](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)，用户可以按需批准、编辑或拒绝外发邮件等操作。

### 为什么使用主管？ {#why-use-a-supervisor}

多智能体架构可以把[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)分给不同的执行智能体，并给每个智能体配置独立的提示词或指令。如果让一个智能体直接访问所有日历和邮件 API，它就必须从大量相似的工具中做选择，熟悉每个 API 的精确格式，还要同时处理多个领域的需求。若运行效果变差，可以把相关工具和提示词按职责分组，也更方便逐步改进。

### 相关概念 {#concepts}

本教程涵盖以下概念：

* [多智能体系统](https://docs.langchain.com/oss/javascript/langchain/multi-agent.md)
* [人工介入审核](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)

## 准备工作 {#setup}

### 安装 {#installation}

本教程需要安装 `langchain` 包：

```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
npm install langchain
```

```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
yarn add langchain
```

```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pnpm add langchain
```

更多详情见[安装指南](https://docs.langchain.com/oss/javascript/langchain/install.md)。

### LangSmith {#langsmith}

配置 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-multi-agent-subagents-personal-assistant)，就可以查看智能体内部发生了什么。接着设置以下环境变量：

```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

```typescript TypeScript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
process.env.LANGSMITH_TRACING = "true";
process.env.LANGSMITH_API_KEY = "...";
```

### 组件 {#components}

我们需要从 LangChain 的集成中选择一个聊天模型：

> [tab] OpenAI
>
> 👉 阅读 [OpenAI 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/openai.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/openai
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/openai
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/openai
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/openai
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.OPENAI_API_KEY = "your-api-key";
>
> const model = await initChatModel("gpt-6.1-sol");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatOpenAI } from "@langchain/openai";
>
> const model = new ChatOpenAI({
>   model: "gpt-6.1-sol",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Anthropic
>
> 👉 阅读 [Anthropic 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/anthropic.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/anthropic
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/anthropic
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/anthropic
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm add @langchain/anthropic
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.ANTHROPIC_API_KEY = "your-api-key";
>
> const model = await initChatModel("claude-sonnet-4-6");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatAnthropic } from "@langchain/anthropic";
>
> const model = new ChatAnthropic({
>   model: "claude-sonnet-4-6",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Azure
>
> 👉 阅读 [Azure 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/azure.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/azure
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/azure
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/azure
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/azure
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.AZURE_OPENAI_API_KEY = "your-api-key";
> process.env.AZURE_OPENAI_ENDPOINT = "your-endpoint";
> process.env.OPENAI_API_VERSION = "your-api-version";
>
> const model = await initChatModel("azure_openai:gpt-6.1-sol");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { AzureChatOpenAI } from "@langchain/openai";
>
> const model = new AzureChatOpenAI({
>   model: "gpt-6.1-sol",
>   azureOpenAIApiKey: "your-api-key",
>   azureOpenAIApiEndpoint: "your-endpoint",
>   azureOpenAIApiVersion: "your-api-version"
> });
> ```

> [tab] Google Gemini
>
> 👉 阅读 [ChatGoogle 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/google.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/google
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/google
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/google
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/google
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> process.env.GOOGLE_API_KEY = "your-api-key";
>
> const model = await initChatModel("google:gemini-4-hydrogen");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatGoogle } from "@langchain/google/node";
>
> const model = new ChatGoogle({
>   model: "gemini-4-hydrogen",
>   apiKey: "your-api-key"
> });
> ```

> [tab] Bedrock Converse
>
> 👉 阅读 [AWS Bedrock 聊天模型集成文档](https://docs.langchain.com/oss/javascript/integrations/chat/bedrock_converse.md)
>
> ```bash npm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> npm install @langchain/aws
> ```
>
> ```bash pnpm theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pnpm install @langchain/aws
> ```
>
> ```bash yarn theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> yarn add @langchain/aws
> ```
>
> ```bash bun theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> bun add @langchain/aws
> ```
>
> ```typescript initChatModel theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { initChatModel } from "langchain";
>
> // Follow the steps here to configure your credentials:
> // https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> const model = await initChatModel("bedrock:gpt-6.1-sol");
> ```
>
> ```typescript Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { ChatBedrockConverse } from "@langchain/aws";
>
> // Follow the steps here to configure your credentials:
> // https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> const model = new ChatBedrockConverse({
>   model: "gpt-6.1-sol",
>   region: "us-east-2"
> });
> ```

## 1. 定义工具 {#1-define-tools}

首先定义接收结构化输入的工具。实际应用会调用真实 API，例如 Google Calendar 或 SendGrid。本教程使用桩函数演示这个模式。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { z } from "zod";

const createCalendarEvent = tool(
  async ({ title, startTime, endTime, attendees, location }) => {
    // Stub: In practice, this would call Google Calendar API, Outlook API, etc.
    return `Event created: ${title} from ${startTime} to ${endTime} with ${attendees.length} attendees`;
  },
  {
    name: "create_calendar_event",
    description: "Create a calendar event. Requires exact ISO datetime format.",
    schema: z.object({
      title: z.string(),
      startTime: z.string().describe("ISO format: '2024-01-15T14:00:00'"),
      endTime: z.string().describe("ISO format: '2024-01-15T15:00:00'"),
      attendees: z.array(z.string()).describe("email addresses"),
      location: z.string().optional(),
    }),
  }
);

const sendEmail = tool(
  async ({ to, subject, body, cc }) => {
    // Stub: In practice, this would call SendGrid, Gmail API, etc.
    return `Email sent to ${to.join(', ')} - Subject: ${subject}`;
  },
  {
    name: "send_email",
    description: "Send an email via email API. Requires properly formatted addresses.",
    schema: z.object({
      to: z.array(z.string()).describe("email addresses"),
      subject: z.string(),
      body: z.string(),
      cc: z.array(z.string()).optional(),
    }),
  }
);

const getAvailableTimeSlots = tool(
  async ({ attendees, date, durationMinutes }) => {
    // Stub: In practice, this would query calendar APIs
    return ["09:00", "14:00", "16:00"];
  },
  {
    name: "get_available_time_slots",
    description: "Check calendar availability for given attendees on a specific date.",
    schema: z.object({
      attendees: z.array(z.string()),
      date: z.string().describe("ISO format: '2024-01-15'"),
      durationMinutes: z.number(),
    }),
  }
);
```

## 2. 创建专业子智能体 {#2-create-specialized-sub-agents}

接下来，为每个领域创建一个专业子智能体。

### 创建日历智能体 {#create-a-calendar-agent}

日历智能体能理解自然语言中的日程需求，并将其转换为精确的 API 调用。它负责解析日期、查看空闲时间和创建日历活动。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";

const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");

const CALENDAR_AGENT_PROMPT = `
Today's date is ${today}.
You are a calendar scheduling assistant.
Parse natural language scheduling requests (e.g., 'next Tuesday at 2pm')
into proper ISO datetime formats.
Use get_available_time_slots to check availability when needed.
If there is no suitable time slot, stop and confirm unavailability in your response.
Use create_calendar_event to schedule events.
Always confirm what was scheduled in your final response.
`.trim();

const calendarAgent = createAgent({
  model: llm,
  tools: [createCalendarEvent, getAvailableTimeSlots],
  systemPrompt: CALENDAR_AGENT_PROMPT,
});
```

测试日历智能体，看看它怎样处理自然语言中的日程请求：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const query = "Schedule a team meeting next Tuesday at 2pm for 1 hour";

const stream = await calendarAgent.streamEvents(
  { messages: [{ role: "user", content: query }] },
  { version: "v3" }
);

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);
```

```
================================== Ai Message ==================================
Tool Calls:
  get_available_time_slots (call_EIeoeIi1hE2VmwZSfHStGmXp)
 Call ID: call_EIeoeIi1hE2VmwZSfHStGmXp
  Args:
    attendees: []
    date: 2024-06-18
    duration_minutes: 60
================================= Tool Message =================================
Name: get_available_time_slots

["09:00", "14:00", "16:00"]
================================== Ai Message ==================================
Tool Calls:
  create_calendar_event (call_zgx3iJA66Ut0W8S3NpT93kEB)
 Call ID: call_zgx3iJA66Ut0W8S3NpT93kEB
  Args:
    title: Team Meeting
    start_time: 2024-06-18T14:00:00
    end_time: 2024-06-18T15:00:00
    attendees: []
================================= Tool Message =================================
Name: create_calendar_event

Event created: Team Meeting from 2024-06-18T14:00:00 to 2024-06-18T15:00:00 with 0 attendees
================================== Ai Message ==================================

The team meeting has been scheduled for next Tuesday, June 18th, at 2:00 PM and will last for 1 hour. If you need to add attendees or a location, please let me know!
```

智能体将「下周二下午 2 点」解析成 ISO 格式（`2024-01-16T14:00:00`），计算结束时间，调用 `create_calendar_event`，再返回一条自然语言确认消息。

### 创建邮件智能体 {#create-an-email-agent}

邮件智能体负责撰写和发送消息，专门提取收件人信息、拟定合适的主题与正文，以及管理邮件沟通。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const EMAIL_AGENT_PROMPT = `
You are an email assistant.
Compose professional emails based on natural language requests.
Extract recipient information and craft appropriate subject lines and body text.
Use send_email to send the message.
Always confirm what was sent in your final response.
`.trim();

const emailAgent = createAgent({
  model: llm,
  tools: [sendEmail],
  systemPrompt: EMAIL_AGENT_PROMPT,
});
```

用自然语言请求测试邮件智能体：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const query = "Send the design team a reminder about reviewing the new mockups";

const stream = await emailAgent.streamEvents(
  { messages: [{ role: "user", content: query }] },
  { version: "v3" }
);

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);
```

```
================================== Ai Message ==================================
Tool Calls:
  send_email (call_OMl51FziTVY6CRZvzYfjYOZr)
 Call ID: call_OMl51FziTVY6CRZvzYfjYOZr
  Args:
    to: ['design-team@example.com']
    subject: Reminder: Please Review the New Mockups
    body: Hi Design Team,

This is a friendly reminder to review the new mockups at your earliest convenience. Your feedback is important to ensure that we stay on track with our project timeline.

Please let me know if you have any questions or need additional information.

Thank you!

Best regards,
================================= Tool Message =================================
Name: send_email

Email sent to design-team@example.com - Subject: Reminder: Please Review the New Mockups
================================== Ai Message ==================================

I've sent a reminder to the design team asking them to review the new mockups. If you need any further communication on this topic, just let me know!
```

智能体从非正式请求中推断出收件人，撰写专业的主题和正文，调用 `send_email`，然后返回确认消息。每个子智能体都专注于一类工作，并配有该领域专用的工具和提示词。

## 3. 将子智能体封装为工具 {#3-wrap-sub-agents-as-tools}

现在，把每个子智能体封装成主管可调用的工具。这是让系统形成层次的关键一步。主管看到的是 `schedule_event` 等高层工具，而非 `create_calendar_event` 等底层工具。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const scheduleEvent = tool(
  async ({ request }) => {
    const result = await calendarAgent.invoke({
      messages: [{ role: "user", content: request }]
    });
    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.text;
  },
  {
    name: "schedule_event",
    description: `
Schedule calendar events using natural language.

Use this when the user wants to create, modify, or check calendar appointments.
Handles date/time parsing, availability checking, and event creation.

Input: Natural language scheduling request (e.g., 'meeting with design team next Tuesday at 2pm')
    `.trim(),
    schema: z.object({
      request: z.string().describe("Natural language scheduling request"),
    }),
  }
);

const manageEmail = tool(
  async ({ request }) => {
    const result = await emailAgent.invoke({
      messages: [{ role: "user", content: request }]
    });
    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.text;
  },
  {
    name: "manage_email",
    description: `
Send emails using natural language.

Use this when the user wants to send notifications, reminders, or any email communication.
Handles recipient extraction, subject generation, and email composition.

Input: Natural language email request (e.g., 'send them a reminder about the meeting')
    `.trim(),
    schema: z.object({
      request: z.string().describe("Natural language email request"),
    }),
  }
);
```

工具描述帮助主管判断何时调用哪个工具，因此要写得清楚具体。我们只返回子智能体的最终回答，因为主管无需查看中间推理或工具调用。

## 4. 创建主管智能体 {#4-create-the-supervisor-agent}

接下来，创建负责协调子智能体的主管。主管只看到高层工具，只需决定把任务交给哪个领域，无需选择具体的 API。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const SUPERVISOR_PROMPT = `
You are a helpful personal assistant.
You can schedule calendar events and send emails.
Break down user requests into appropriate tool calls and coordinate the results.
When a request involves multiple actions, use multiple tools in sequence or in parallel as appropriate.
`.trim();

const supervisorAgent = createAgent({
  model: llm,
  tools: [scheduleEvent, manageEmail],
  systemPrompt: SUPERVISOR_PROMPT,
});
```

## 5. 使用主管 {#5-use-the-supervisor}

现在用需要多个领域配合的复杂请求测试整个系统：

### 示例 1：简单的单领域请求 {#example-1-simple-single-domain-request}

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const query = "Schedule a team standup for tomorrow at 9am";

const stream = await supervisorAgent.streamEvents(
  { messages: [{ role: "user", content: query }] },
  { version: "v3" }
);

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);
```

```
================================== Ai Message ==================================
Tool Calls:
  schedule_event (call_mXFJJDU8bKZadNUZPaag8Lct)
 Call ID: call_mXFJJDU8bKZadNUZPaag8Lct
  Args:
    request: Schedule a team standup for tomorrow at 9am with Alice and Bob.
================================= Tool Message =================================
Name: schedule_event

The team standup has been scheduled for tomorrow at 9:00 AM with Alice and Bob. If you need to make any changes or add more details, just let me know!
================================== Ai Message ==================================

The team standup with Alice and Bob is scheduled for tomorrow at 9:00 AM. If you need any further arrangements or adjustments, please let me know!
```

主管识别出这是日历任务，于是调用 `schedule_event`，日历智能体负责解析日期并创建活动。

> [!TIP]
>
> 在这次运行的 [LangSmith 追踪记录](https://smith.langchain.com/public/91a9a95f-fba9-4e84-aff0-371861ad2f4a/r)中，可以查看完整的信息流，包括每次聊天模型调用的提示词和回答。

### 示例 2：复杂的多领域请求 {#example-2-complex-multi-domain-request}

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const query =
  "Schedule a meeting with the design team next Tuesday at 2pm for 1 hour, " +
  "and send them an email reminder about reviewing the new mockups.";

const stream = await supervisorAgent.streamEvents(
  { messages: [{ role: "user", content: query }] },
  { version: "v3" }
);

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);
```

```
================================== Ai Message ==================================
Tool Calls:
  schedule_event (call_YA68mqF0koZItCFPx0kGQfZi)
 Call ID: call_YA68mqF0koZItCFPx0kGQfZi
  Args:
    request: meeting with the design team next Tuesday at 2pm for 1 hour
  manage_email (call_XxqcJBvVIuKuRK794ZIzlLxx)
 Call ID: call_XxqcJBvVIuKuRK794ZIzlLxx
  Args:
    request: send the design team an email reminder about reviewing the new mockups
================================= Tool Message =================================
Name: schedule_event

Your meeting with the design team is scheduled for next Tuesday, June 18th, from 2:00pm to 3:00pm. Let me know if you need to add more details or make any changes!
================================= Tool Message =================================
Name: manage_email

I've sent an email reminder to the design team requesting them to review the new mockups. If you need to include more information or recipients, just let me know!
================================== Ai Message ==================================

Your meeting with the design team is scheduled for next Tuesday, June 18th, from 2:00pm to 3:00pm.

I've also sent an email reminder to the design team, asking them to review the new mockups.

Let me know if you'd like to add more details to the meeting or include additional information in the email!
```

主管判断需要同时处理日历和邮件，于是调用 `schedule_event` 安排会议，再调用 `manage_email` 处理提醒。各子智能体完成各自的任务后，主管将结果整合成一个连贯的回答。

> [!NOTE]
>
> 默认情况下，主管按顺序给子智能体分派任务，每次工具调用完成后才开始下一次。不过，许多大语言模型会在一次响应中发出多个工具调用。比如，上面的追踪中就同时发出了 `schedule_event` 和 `manage_email`，由运行时并行执行。也可以显式配置并行分派。详见 [`create_supervisor` API 参考](https://reference.langchain.com/python/langgraph-supervisor/supervisor/create_supervisor)。

> [!TIP]
>
> 查看这次运行的 [LangSmith 追踪记录](https://smith.langchain.com/public/95cd00a3-d1f9-4dba-9731-7bf733fb6a3c/r)，可以了解详细的信息流，包括各次聊天模型调用的提示词和回答。

### 完整可运行示例 {#complete-working-example}

下面将所有代码组合成一份可直接运行的脚本：

**查看完整代码**

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
/**
 * Personal Assistant Supervisor Example
 *
 * This example demonstrates the tool calling pattern for multi-agent systems.
 * A supervisor agent coordinates specialized sub-agents (calendar and email)
 * that are wrapped as tools.
 */

import { tool, createAgent } from "langchain";
import { ChatAnthropic } from "@langchain/anthropic";
import { z } from "zod";

// ============================================================================
// Step 1: Define low-level API tools (stubbed)
// ============================================================================

const createCalendarEvent = tool(
  async ({ title, startTime, endTime, attendees, location }) => {
    // Stub: In practice, this would call Google Calendar API, Outlook API, etc.
    return `Event created: ${title} from ${startTime} to ${endTime} with ${attendees.length} attendees`;
  },
  {
    name: "create_calendar_event",
    description: "Create a calendar event. Requires exact ISO datetime format.",
    schema: z.object({
      title: z.string(),
      startTime: z.string().describe("ISO format: '2024-01-15T14:00:00'"),
      endTime: z.string().describe("ISO format: '2024-01-15T15:00:00'"),
      attendees: z.array(z.string()).describe("email addresses"),
      location: z.string().optional().default(""),
    }),
  }
);

const sendEmail = tool(
  async ({ to, subject, body, cc }) => {
    // Stub: In practice, this would call SendGrid, Gmail API, etc.
    return `Email sent to ${to.join(", ")} - Subject: ${subject}`;
  },
  {
    name: "send_email",
    description:
      "Send an email via email API. Requires properly formatted addresses.",
    schema: z.object({
      to: z.array(z.string()).describe("email addresses"),
      subject: z.string(),
      body: z.string(),
      cc: z.array(z.string()).optional().default([]),
    }),
  }
);

const getAvailableTimeSlots = tool(
  async ({ attendees, date, durationMinutes }) => {
    // Stub: In practice, this would query calendar APIs
    return ["09:00", "14:00", "16:00"];
  },
  {
    name: "get_available_time_slots",
    description:
      "Check calendar availability for given attendees on a specific date.",
    schema: z.object({
      attendees: z.array(z.string()),
      date: z.string().describe("ISO format: '2024-01-15'"),
      durationMinutes: z.number(),
    }),
  }
);

// ============================================================================
// Step 2: Create specialized sub-agents
// ============================================================================

const llm = new ChatAnthropic({
  model: "gpt-6.1-sol",
});

const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, "0"),
  String(now.getDate()).padStart(2, "0"),
].join("-");

const calendarAgent = createAgent({
  model: llm,
  tools: [createCalendarEvent, getAvailableTimeSlots],
  systemPrompt: `
Today's date is ${today}.
You are a calendar scheduling assistant.
Parse natural language scheduling requests (e.g., 'next Tuesday at 2pm')
into proper ISO datetime formats.
Use get_available_time_slots to check availability when needed.
If there is no suitable time slot, stop and confirm unavailability in your response.
Use create_calendar_event to schedule events.
Always confirm what was scheduled in your final response.
  `.trim(),
});

const emailAgent = createAgent({
  model: llm,
  tools: [sendEmail],
  systemPrompt: `
You are an email assistant.
Compose professional emails based on natural language requests.
Extract recipient information and craft appropriate subject lines and body text.
Use send_email to send the message.
Always confirm what was sent in your final response.
  `.trim(),
});

// ============================================================================
// Step 3: Wrap sub-agents as tools for the supervisor
// ============================================================================

const scheduleEvent = tool(
  async ({ request }) => {
    const result = await calendarAgent.invoke({
      messages: [{ role: "user", content: request }],
    });
    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.text;
  },
  {
    name: "schedule_event",
    description: `
Schedule calendar events using natural language.

Use this when the user wants to create, modify, or check calendar appointments.
Handles date/time parsing, availability checking, and event creation.

Input: Natural language scheduling request (e.g., 'meeting with design team next Tuesday at 2pm')
    `.trim(),
    schema: z.object({
      request: z.string().describe("Natural language scheduling request"),
    }),
  }
);

const manageEmail = tool(
  async ({ request }) => {
    const result = await emailAgent.invoke({
      messages: [{ role: "user", content: request }],
    });
    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.text;
  },
  {
    name: "manage_email",
    description: `
Send emails using natural language.

Use this when the user wants to send notifications, reminders, or any email communication.
Handles recipient extraction, subject generation, and email composition.

Input: Natural language email request (e.g., 'send them a reminder about the meeting')
    `.trim(),
    schema: z.object({
      request: z.string().describe("Natural language email request"),
    }),
  }
);

// ============================================================================
// Step 4: Create the supervisor agent
// ============================================================================

const supervisorAgent = createAgent({
  model: llm,
  tools: [scheduleEvent, manageEmail],
  systemPrompt: `
You are a helpful personal assistant.
You can schedule calendar events and send emails.
Break down user requests into appropriate tool calls and coordinate the results.
When a request involves multiple actions, use multiple tools in sequence.
  `.trim(),
});

// ============================================================================
// Step 5: Use the supervisor
// ============================================================================

// Example: User request requiring both calendar and email coordination
const userRequest =
  "Schedule a meeting with the design team next Tuesday at 2pm for 1 hour, " +
  "and send them an email reminder about reviewing the new mockups.";

console.log("User Request:", userRequest);
console.log(`\n${"=".repeat(80)}\n`);

const stream = await supervisorAgent.streamEvents(
  { messages: [{ role: "user", content: userRequest }] },
  { version: "v3" }
);

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
      console.log(`Tool result: ${await call.output}`);
    }
  })(),
]);
```

### 理解架构 {#understanding-the-architecture}

系统分为三层。底层是对格式要求严格的 API 工具。中间层是子智能体，负责把自然语言转成结构化 API 调用，再用自然语言返回确认。顶层是主管，负责调用各领域的高层功能并汇总结果。

职责分开后，每层都能专注于自己的工作。你可以添加新领域而不影响已有领域，也可以独立测试和改进每一层。

## 6. 添加人工审核 {#6-add-human-in-the-loop-review}

对敏感操作加入[人工审核](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)是稳妥的做法。LangChain 提供用于审核工具调用的[内置中间件](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md#configuring-interrupts)，这里审核的是子智能体调用的工具。

为两个子智能体添加人工审核：

* 配置 `create_calendar_event` 和 `send_email` 工具触发中断，允许所有[响应类型](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)（`approve`、`edit`、`reject`）。
* **只为顶层智能体**添加[检查点保存器](https://docs.langchain.com/oss/javascript/langchain/short-term-memory.md)，这样才能暂停和恢复执行。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent, humanInTheLoopMiddleware } from "langchain"; // [!code highlight]
import { MemorySaver } from "@langchain/langgraph"; // [!code highlight]

const calendarAgent = createAgent({
  model: llm,
  tools: [createCalendarEvent, getAvailableTimeSlots],
  systemPrompt: CALENDAR_AGENT_PROMPT,
  middleware: [ // [!code highlight]
    humanInTheLoopMiddleware({ // [!code highlight]
      interruptOn: { create_calendar_event: true }, // [!code highlight]
      descriptionPrefix: "Calendar event pending approval", // [!code highlight]
    }), // [!code highlight]
  ], // [!code highlight]
});

const emailAgent = createAgent({
  model: llm,
  tools: [sendEmail],
  systemPrompt: EMAIL_AGENT_PROMPT,
  middleware: [ // [!code highlight]
    humanInTheLoopMiddleware({ // [!code highlight]
      interruptOn: { send_email: true }, // [!code highlight]
      descriptionPrefix: "Outbound email pending approval", // [!code highlight]
    }), // [!code highlight]
  ], // [!code highlight]
});

const supervisorAgent = createAgent({
  model: llm,
  tools: [scheduleEvent, manageEmail],
  systemPrompt: SUPERVISOR_PROMPT,
  checkpointer: new MemorySaver(), // [!code highlight]
});
```

再执行一次查询。注意，我们把中断事件收集到列表中，供后续步骤读取：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const query =
  "Schedule a meeting with the design team next Tuesday at 2pm for 1 hour, " +
  "and send them an email reminder about reviewing the new mockups.";

const config = { configurable: { thread_id: "6" } };

const interrupts: any[] = [];
const stream = await supervisorAgent.streamEvents(
  { messages: [{ role: "user", content: query }] },
  { ...config, version: "v3" }
);

await Promise.all([
  (async () => {
    for await (const message of stream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of stream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
    }
  })(),
]);
if (stream.interrupted) {
  for (const interrupt of stream.interrupts) {
    interrupts.push(interrupt);
    console.log(`\nINTERRUPTED: ${interrupt.interruptId}`);
  }
}
```

```
================================== Ai Message ==================================
Tool Calls:
  schedule_event (call_t4Wyn32ohaShpEZKuzZbl83z)
 Call ID: call_t4Wyn32ohaShpEZKuzZbl83z
  Args:
    request: Schedule a meeting with the design team next Tuesday at 2pm for 1 hour.
  manage_email (call_JWj4vDJ5VMnvkySymhCBm4IR)
 Call ID: call_JWj4vDJ5VMnvkySymhCBm4IR
  Args:
    request: Send an email reminder to the design team about reviewing the new mockups before our meeting next Tuesday at 2pm.

INTERRUPTED: 4f994c9721682a292af303ec1a46abb7

INTERRUPTED: 2b56f299be313ad8bc689eff02973f16
```

这次执行已经中断。来看看中断事件：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
for (const interrupt of interrupts) {
  for (const request of interrupt.payload.actionRequests) {
    console.log(`INTERRUPTED: ${interrupt.interruptId}`);
    console.log(`${request.description}\n`);
  }
}
```

```
INTERRUPTED: 4f994c9721682a292af303ec1a46abb7
Calendar event pending approval

Tool: create_calendar_event
Args: {'title': 'Meeting with the Design Team', 'start_time': '2024-06-18T14:00:00', 'end_time': '2024-06-18T15:00:00', 'attendees': ['design team']}

INTERRUPTED: 2b56f299be313ad8bc689eff02973f16
Outbound email pending approval

Tool: send_email
Args: {'to': ['designteam@example.com'], 'subject': 'Reminder: Review New Mockups Before Meeting Next Tuesday at 2pm', 'body': "Hello Team,\n\nThis is a reminder to review the new mockups ahead of our meeting scheduled for next Tuesday at 2pm. Your feedback and insights will be valuable for our discussion and next steps.\n\nPlease ensure you've gone through the designs and are ready to share your thoughts during the meeting.\n\nThank you!\n\nBest regards,\n[Your Name]"}
```

中断 ID 每次运行都会变化。选择审核决定时，先根据操作请求的工具名称匹配对应的操作。发送 [`Command`](https://reference.langchain.com/javascript/langchain-langgraph/index/Command) 时，再用本次的中断 ID 作为恢复映射的键。更多细节见[人工介入指南](https://docs.langchain.com/oss/javascript/langchain/human-in-the-loop.md)。本示例会批准日历活动，但修改外发邮件的主题：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { Command } from "@langchain/langgraph"; // [!code highlight]

const resume: Record<string, any> = {};
for (const interrupt of interrupts) {
  const actionRequest = interrupt.payload.actionRequests[0];
  if (actionRequest.name === "send_email") {
    // Edit email
    const editedAction = {
      name: actionRequest.name,
      args: { ...actionRequest.args, subject: "Mockups reminder" },
    };
    resume[interrupt.interruptId] = {
      decisions: [{ type: "edit", editedAction }]
    };
  } else {
    resume[interrupt.interruptId] = { decisions: [{ type: "approve" }] };
  }
}

const resumeStream = await supervisorAgent.streamEvents(
  new Command({ resume }), // [!code highlight]
  { ...config, version: "v3" }
);

await Promise.all([
  (async () => {
    for await (const message of resumeStream.messages) {
      for await (const token of message.text) {
        process.stdout.write(token);
      }
    }
  })(),
  (async () => {
    for await (const call of resumeStream.toolCalls) {
      console.log(`\nTool call: ${call.name}(${JSON.stringify(call.input)})`);
    }
  })(),
]);
```

```
================================= Tool Message =================================
Name: schedule_event

Your meeting with the design team has been scheduled for next Tuesday, June 18th, from 2:00 pm to 3:00 pm.
================================= Tool Message =================================
Name: manage_email

Your email reminder to the design team has been sent. Here’s what was sent:

- Recipient: designteam@example.com
- Subject: Mockups reminder
- Body: A reminder to review the new mockups before the meeting next Tuesday at 2pm, with a request for feedback and readiness for discussion.

Let me know if you need any further assistance!
================================== Ai Message ==================================

- Your meeting with the design team has been scheduled for next Tuesday, June 18th, from 2:00 pm to 3:00 pm.
- An email reminder has been sent to the design team about reviewing the new mockups before the meeting.

Let me know if you need any further assistance!
```

运行会根据我们的输入继续执行。

## 7. 进阶：控制信息流 {#7-advanced-control-information-flow}

默认情况下，子智能体只收到主管发来的请求字符串。如果需要，也可以传入对话历史或用户偏好等额外上下文。

### 向子智能体传递额外的对话上下文 {#pass-additional-conversational-context-to-sub-agents}

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { getCurrentTaskInput } from "@langchain/langgraph";
import { type BuiltInState, HumanMessage } from "langchain";

const scheduleEvent = tool(
  async ({ request }, config) => {
    // Customize context received by sub-agent
    // Access full thread messages from the config
    const currentMessages = getCurrentTaskInput<BuiltInState>(config).messages;
    const originalUserMessage = currentMessages.find(HumanMessage.isInstance);
    const prompt = `
You are assisting with the following user inquiry:

${originalUserMessage?.content || "No context available"}

You are tasked with the following sub-request:

${request}
    `.trim();

    const result = await calendarAgent.invoke({
      messages: [{ role: "user", content: prompt }],
    });
    const lastMessage = result.messages[result.messages.length - 1];
    return lastMessage.text;
  },
  {
    name: "schedule_event",
    description: "Schedule calendar events using natural language.",
    schema: z.object({
      request: z.string().describe("Natural language scheduling request"),
    }),
  }
);
```

这样，子智能体就能看到完整的对话上下文，有助于理解「明天同一时间安排一下」这类引用前文的模糊请求。

> [!TIP]
>
> 在 LangSmith 追踪记录的[聊天模型调用](https://smith.langchain.com/public/c7d54882-afb8-4039-9c5a-4112d0f458b0/r/6803571e-af78-4c68-904a-ecf55771084d)中，可以看到子智能体收到的完整上下文。

### 控制主管收到的信息 {#control-what-supervisor-receives}

也可以自定义哪些信息会返回给主管：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
const scheduleEvent = tool(
  async ({ request }) => {
    const result = await calendarAgent.invoke({
      messages: [{ role: "user", content: request }]
    });

    const lastMessage = result.messages[result.messages.length - 1];

    // Option 1: Return just the confirmation message
    return lastMessage.text;

    // Option 2: Return structured data
    // return JSON.stringify({
    //   status: "success",
    //   event_id: "evt_123",
    //   summary: lastMessage.text
    // });
  },
  {
    name: "schedule_event",
    description: "Schedule calendar events using natural language.",
    schema: z.object({
      request: z.string().describe("Natural language scheduling request"),
    }),
  }
);
```

**重要：**子智能体的提示词要明确要求在最终消息中包含所有相关信息。一个常见问题是，子智能体调用了工具，却未在最终回答中包含工具调用结果。

> [!TIP]
>
> 要查看结合人工审核和进阶信息流控制的完整主管模式示例，请参阅 LangChain.js 示例中的 [`supervisor_complete.ts`](https://github.com/langchain-ai/langchainjs/blob/main/examples/src/createAgent/supervisor.ts)。

## 8. 要点总结 {#8-key-takeaways}

主管模式把系统分为多个抽象层，每层都有清楚的职责。设计时，先明确划分领域，为各个子智能体提供专用工具和提示词。给主管编写清楚的工具描述，在集成前独立测试每一层，并根据实际需求控制信息流。

> [!TIP]
>
> **何时使用主管模式**
>
> 当系统涉及多个不同领域（如日历、邮件、CRM、数据库），各领域有多个工具或复杂逻辑，你又希望集中控制工作流，且子智能体无需直接与用户对话时，可以使用主管模式。
>
> 如果场景简单、只有少量工具，一个智能体即可。若不同智能体都需要与用户对话，则使用[交接模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md)。对于智能体之间的对等协作，可以考虑其他多智能体模式。

## 后续步骤 {#next-steps}

了解用于智能体之间转接对话的[交接模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs.md)，探索如何用[上下文工程](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)细致控制信息流，阅读[多智能体概览](https://docs.langchain.com/oss/javascript/langchain/multi-agent.md)以比较不同模式，并使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-multi-agent-subagents-personal-assistant) 调试和监控多智能体系统。

***

将[这些文档](https://docs.langchain.com/use-these-docs.md)通过 MCP 接入你常用的智能体，即可实时查阅。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/subagents-personal-assistant.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
