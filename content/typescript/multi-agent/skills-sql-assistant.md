---
title: Build a SQL assistant with on-demand skills
titleZh: 用按需加载的技能构建 SQL 助手
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant
status: translated
---

> ## 文档索引
> 获取完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可先从索引中查找相关页面。

# 用按需加载的技能构建 SQL 助手

本教程介绍如何用**渐进式披露（progressive disclosure）**来实现**技能**，即以提示词编写的专门指令。渐进式披露是一种按需加载信息的上下文管理方式。这里不动态改写系统提示词，而是让智能体通过工具调用发现技能，只加载完成当前任务所需的技能。

**使用场景：**假设你要为一家大型企业构建智能体，帮助多个业务领域编写 SQL 查询。每个领域可能都有自己的数据存储，也可能共用一个包含数千张表的大型数据库。无论哪种情况，一开始就加载全部表结构都会占满上下文窗口。渐进式披露只在需要时加载相关结构，解决了这个问题。这种架构也让不同的产品负责人和其他相关人员能够独立为自己的业务领域提供和维护技能。

**你将构建：**一个具备两项技能（销售分析和库存管理）的 SQL 查询助手。智能体只能从系统提示词中看到简短的技能说明，只有当技能与用户的问题相关时，才会通过工具调用加载完整的数据库结构和业务逻辑。

> [!NOTE]
>
> 如果需要包含查询执行、纠错和校验的完整 SQL 智能体示例，请参阅 [SQL 智能体教程](https://docs.langchain.com/oss/javascript/langchain/sql-agent.md)。本教程侧重于适用于任何领域的渐进式披露模式。

> [!TIP]
>
> Anthropic 推广了渐进式披露，用它来构建可扩展的智能体技能系统。该方法采用三级架构（元数据 → 核心内容 → 详细资源），让智能体只在需要时加载信息。进一步了解这项技术，可阅读[用 Agent Skills 让智能体胜任现实任务](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)。

## 工作原理 {#how-it-works}

当用户要求编写 SQL 查询时，流程如下：

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
%%{init: {'theme':'base', 'themeVariables': { 'primaryColor':'#E5F4FF','primaryTextColor':'#030710','primaryBorderColor':'#006DDD','lineColor':'#40668D','secondaryColor':'#F6FFDB','tertiaryColor':'#FDF3FF','tertiaryBorderColor':'#7E65AE','tertiaryTextColor':'#504B5F'}}}%%
flowchart TD
    Start([💬 User: Write SQL query<br/>for high-value customers]) --> SystemPrompt[📋 Agent sees skill descriptions:<br/>• sales_analytics<br/>• inventory_management]

    SystemPrompt --> Decide{🤔 Need sales schema}

    Decide --> LoadSkill[🔧 load_skill<br/>'sales_analytics']

    LoadSkill --> Schema[📊 Schema loaded:<br/>customers, orders tables<br/>+ business logic]

    Schema --> WriteQuery[✍️ Agent writes SQL query<br/>using schema knowledge]

    WriteQuery --> Response([✅ Returns valid SQL<br/>following business rules])

    %% Styling for light and dark modes
    classDef startEnd fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#FDF3FF,stroke:#7E65AE,stroke-width:2px,color:#504B5F
    classDef decision fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710
    classDef enrichment fill:#EBD0F0,stroke:#885270,stroke-width:2px,color:#441E33

    class Start,Response startEnd
    class SystemPrompt,LoadSkill,WriteQuery process
    class Decide decision
    class Schema enrichment
```

**为什么采用渐进式披露：**

* **减少上下文占用**：只加载当前任务所需的两三项技能，无需加载全部技能。
* **让团队独立工作**：不同团队可以独立开发专业技能，与其他多智能体架构的分工类似。
* **便于扩展**：可以添加数十乃至数百项技能，而不会占满上下文。
* **简化对话历史**：只需一个智能体和一条对话线程。

**什么是技能：**Claude Code 推广的技能主要基于提示词，每项都是为某类业务任务编写的一组独立专门指令。在 Claude Code 中，技能以文件系统中的目录和文件提供，通过文件操作发现。技能以提示词指导智能体，还可以说明工具怎么用，或包含供编程智能体执行的示例代码。

> [!TIP]
>
> 渐进式披露的技能也可以看成一种[检索增强生成（RAG）](https://docs.langchain.com/oss/javascript/deepagents/rag.md)：每项技能都是一个检索单元。检索不一定依靠嵌入向量或关键词搜索，也可以使用工具浏览内容，例如文件操作，或者像本教程一样直接查找。

**需要权衡的地方：**

* **延迟**：按需加载技能需要额外的工具调用，因此每项技能首次被用到时都会增加延迟。
* **工作流控制**：基础实现依靠提示词引导智能体使用技能。如需「必须先尝试技能 A，再尝试技能 B」之类的硬性约束，就要自行编写逻辑。

> [!TIP]
>
> **实现自己的技能系统**
>
> 像本教程一样自行实现技能系统时，核心是渐进式披露，也就是按需加载信息。具体实现则可以自由选择：
>
> * **存储**：数据库、S3、内存数据结构或任何其他后端。
> * **发现**：直接查找（本教程的方式）、用 RAG 检索大型技能集合、扫描文件系统，或调用 API。
> * **加载逻辑**：根据延迟需求调整加载方式，还可以加入内容搜索或相关性排序。
> * **副作用**：定义加载技能时还会触发哪些动作，例如提供该技能关联的工具（见本教程添加约束的进阶部分；原文写作第 8 节）。
>
> 这种灵活性有助于按实际需求优化性能、存储和工作流控制。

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

配置 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-multi-agent-skills-sql-assistant)，就可以查看智能体内部发生了什么。接着设置以下环境变量：

```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

```typescript TypeScript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
process.env.LANGSMITH_TRACING = "true";
process.env.LANGSMITH_API_KEY = "...";
```

### 选择大语言模型 {#select-an-llm}

请从 LangChain 的集成中选择一个聊天模型：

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

## 1. 定义技能 {#1-define-skills}

先定义技能的结构。每项技能包含名称、简短的描述（在系统提示词中展示）和完整内容（按需加载）：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { z } from "zod";

// A skill that can be progressively disclosed to the agent
const SkillSchema = z.object({  // [!code highlight]
  name: z.string(),  // Unique identifier for the skill
  description: z.string(),  // 1-2 sentence description to show in system prompt
  content: z.string(),  // Full skill content with detailed instructions
});

type Skill = z.infer<typeof SkillSchema>;
```

接下来，为 SQL 查询助手定义示例技能。**描述简短**，一开始就展示给智能体；**内容详尽**，只在需要时加载：

> [accordion] 查看完整的技能定义
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { context } from "langchain";
>
> const SKILLS: Skill[] = [
>   {
>     name: "sales_analytics",
>     description:
>       "Database schema and business logic for sales data analysis including customers, orders, and revenue.",
>     content: context`
>     # Sales Analytics Schema
>
>     ## Tables
>
>     ### customers
>     - customer_id (PRIMARY KEY)
>     - name
>     - email
>     - signup_date
>     - status (active/inactive)
>     - customer_tier (bronze/silver/gold/platinum)
>
>     ### orders
>     - order_id (PRIMARY KEY)
>     - customer_id (FOREIGN KEY -> customers)
>     - order_date
>     - status (pending/completed/cancelled/refunded)
>     - total_amount
>     - sales_region (north/south/east/west)
>
>     ### order_items
>     - item_id (PRIMARY KEY)
>     - order_id (FOREIGN KEY -> orders)
>     - product_id
>     - quantity
>     - unit_price
>     - discount_percent
>
>     ## Business Logic
>
>     **Active customers**:
>     status = 'active' AND signup_date <= CURRENT_DATE - INTERVAL '90 days'
>
>     **Revenue calculation**:
>     Only count orders with status = 'completed'.
>     Use total_amount from orders table, which already accounts for discounts.
>
>     **Customer lifetime value (CLV)**:
>     Sum of all completed order amounts for a customer.
>
>     **High-value orders**:
>     Orders with total_amount > 1000
>
>     ## Example Query
>
>     -- Get top 10 customers by revenue in the last quarter
>     SELECT
>         c.customer_id,
>         c.name,
>         c.customer_tier,
>         SUM(o.total_amount) as total_revenue
>     FROM customers c
>     JOIN orders o ON c.customer_id = o.customer_id
>     WHERE o.status = 'completed'
>     AND o.order_date >= CURRENT_DATE - INTERVAL '3 months'
>     GROUP BY c.customer_id, c.name, c.customer_tier
>     ORDER BY total_revenue DESC
>     LIMIT 10;`,
>   },
>   {
>     name: "inventory_management",
>     description:
>       "Database schema and business logic for inventory tracking including products, warehouses, and stock levels.",
>     content: context`
>     # Inventory Management Schema
>
>     ## Tables
>
>     ### products
>     - product_id (PRIMARY KEY)
>     - product_name
>     - sku
>     - category
>     - unit_cost
>     - reorder_point (minimum stock level before reordering)
>     - discontinued (boolean)
>
>     ### warehouses
>     - warehouse_id (PRIMARY KEY)
>     - warehouse_name
>     - location
>     - capacity
>
>     ### inventory
>     - inventory_id (PRIMARY KEY)
>     - product_id (FOREIGN KEY -> products)
>     - warehouse_id (FOREIGN KEY -> warehouses)
>     - quantity_on_hand
>     - last_updated
>
>     ### stock_movements
>     - movement_id (PRIMARY KEY)
>     - product_id (FOREIGN KEY -> products)
>     - warehouse_id (FOREIGN KEY -> warehouses)
>     - movement_type (inbound/outbound/transfer/adjustment)
>     - quantity (positive for inbound, negative for outbound)
>     - movement_date
>     - reference_number
>
>     ## Business Logic
>
>     **Available stock**:
>     quantity_on_hand from inventory table where quantity_on_hand > 0
>
>     **Products needing reorder**:
>     Products where total quantity_on_hand across all warehouses is less
>     than or equal to the product's reorder_point
>
>     **Active products only**:
>     Exclude products where discontinued = true unless specifically analyzing discontinued items
>
>     **Stock valuation**:
>     quantity_on_hand * unit_cost for each product
>
>     ## Example Query
>
>     -- Find products below reorder point across all warehouses
>     SELECT
>         p.product_id,
>         p.product_name,
>         p.reorder_point,
>         SUM(i.quantity_on_hand) as total_stock,
>         p.unit_cost,
>         (p.reorder_point - SUM(i.quantity_on_hand)) as units_to_reorder
>     FROM products p
>     JOIN inventory i ON p.product_id = i.product_id
>     WHERE p.discontinued = false
>     GROUP BY p.product_id, p.product_name, p.reorder_point, p.unit_cost
>     HAVING SUM(i.quantity_on_hand) <= p.reorder_point
>     ORDER BY units_to_reorder DESC;`,
>   },
> ];
> ```

## 2. 创建技能加载工具 {#2-create-skill-loading-tool}

创建一个按需加载技能完整内容的工具：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool } from "langchain";
import { z } from "zod";

const loadSkill = tool(  // [!code highlight]
  async ({ skillName }) => {
    // Find and return the requested skill
    const skill = SKILLS.find((s) => s.name === skillName);
    if (skill) {
      return `Loaded skill: ${skillName}\n\n${skill.content}`;  // [!code highlight]
    }

    // Skill not found
    const available = SKILLS.map((s) => s.name).join(", ");
    return `Skill '${skillName}' not found. Available skills: ${available}`;
  },
  {
    name: "load_skill",
    description: `Load the full content of a skill into the agent's context.

Use this when you need detailed information about how to handle a specific
type of request. This will provide you with comprehensive instructions,
policies, and guidelines for the skill area.`,
    schema: z.object({
      skillName: z.string().describe("The name of the skill to load"),
    }),
  }
);
```

`load_skill` 工具以字符串形式返回技能的完整内容，这些内容会作为 ToolMessage 加入对话。创建和使用工具的更多细节见[工具指南](https://docs.langchain.com/oss/javascript/langchain/tools.md)。

## 3. 构建技能中间件 {#3-build-skill-middleware}

创建能向系统提示词注入技能说明的自定义中间件。这样智能体可以发现技能，而无需提前加载完整内容。

> [!NOTE]
>
> 本指南演示如何创建自定义中间件。关于中间件概念和模式的完整介绍，请参阅[自定义中间件文档](https://docs.langchain.com/oss/javascript/langchain/middleware/custom.md)。

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createMiddleware } from "langchain";

// Build skills prompt from the SKILLS list
const skillsPrompt = SKILLS.map(
  (skill) => `- **${skill.name}**: ${skill.description}`
).join("\n");

const skillMiddleware = createMiddleware({  // [!code highlight]
  name: "skillMiddleware",
  tools: [loadSkill],  // [!code highlight]
  wrapModelCall: async (request, handler) => {
    // Build the skills addendum
    const skillsAddendum =  // [!code highlight]
      `\n\n## Available Skills\n\n${skillsPrompt}\n\n` +  // [!code highlight]
      "Use the load_skill tool when you need detailed information " +  // [!code highlight]
      "about handling a specific type of request.";  // [!code highlight]

    // Append to system prompt
    const newSystemPrompt = request.systemPrompt + skillsAddendum;

    return handler({
      ...request,
      systemPrompt: newSystemPrompt,
    });
  },
});
```

中间件将技能说明附加到系统提示词，让智能体知道有哪些技能可用，而无需加载完整内容。TypeScript 示例在 `createMiddleware` 的 `tools` 配置中注册 `loadSkill`；工具对模型显示的名字是 `load_skill`。

> [!NOTE]
>
> **生产注意事项**：为了简化示例，这里提前加载技能列表（原文提到的是 Python 的 `__init__`）。生产系统也可以在 `beforeAgent` 钩子中加载，以便定期刷新技能，例如加入新技能或反映对现有技能的修改。详见[运行前钩子文档](https://docs.langchain.com/oss/javascript/langchain/middleware/custom.md#node-style-hooks)。

## 4. 创建支持技能的智能体 {#4-create-the-agent-with-skill-support}

接下来，使用技能中间件来创建智能体，并配置检查点保存器以持久化状态：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { createAgent } from "langchain";
import { MemorySaver } from "@langchain/langgraph";

// Create the agent with skill support
const agent = createAgent({
  model,
  systemPrompt:
    "You are a SQL query assistant that helps users " +
    "write queries against business databases.",
  middleware: [skillMiddleware],  // [!code highlight]
  checkpointer: new MemorySaver(),
});
```

现在，智能体可以从系统提示词中看到技能说明，必要时调用 `load_skill` 取得完整技能内容。检查点保存器会跨轮次保留对话历史。

## 5. 测试渐进式披露 {#5-test-progressive-disclosure}

用一个需要技能领域知识的问题测试智能体：

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { uuid7 } from "langsmith";
// Configuration for this conversation thread
const threadId = uuid7();
const config = { configurable: { thread_id: threadId } };

// Ask for a SQL query
const result = await agent.invoke(  // [!code highlight]
  {
    messages: [
      {
        role: "user",
        content:
          "Write a SQL query to find all customers " +
          "who made orders over $1000 in the last month",
      },
    ],
  },
  config
);

// Print the conversation
for (const message of result.messages) {
  console.log(`${message._getType()}: ${message.content}`);
}
```

预期输出：

```
================================ Human Message =================================

Write a SQL query to find all customers who made orders over $1000 in the last month
================================== Ai Message ==================================
Tool Calls:
  load_skill (call_abc123)
 Call ID: call_abc123
  Args:
    skill_name: sales_analytics
================================= Tool Message =================================
Name: load_skill

Loaded skill: sales_analytics

# Sales Analytics Schema

## Tables

### customers
- customer_id (PRIMARY KEY)
- name
- email
- signup_date
- status (active/inactive)
- customer_tier (bronze/silver/gold/platinum)

### orders
- order_id (PRIMARY KEY)
- customer_id (FOREIGN KEY -> customers)
- order_date
- status (pending/completed/cancelled/refunded)
- total_amount
- sales_region (north/south/east/west)

[... rest of schema ...]

## Business Logic

**High-value orders**: Orders with `total_amount > 1000`
**Revenue calculation**: Only count orders with `status = 'completed'`

================================== Ai Message ==================================

Here's a SQL query to find all customers who made orders over $1000 in the last month:

\`\`\`sql
SELECT DISTINCT
    c.customer_id,
    c.name,
    c.email,
    c.customer_tier
FROM customers c
JOIN orders o ON c.customer_id = o.customer_id
WHERE o.total_amount > 1000
  AND o.status = 'completed'
  AND o.order_date >= CURRENT_DATE - INTERVAL '1 month'
ORDER BY c.customer_id;
\`\`\`

This query:
- Joins customers with their orders
- Filters for high-value orders (>$1000) using the total_amount field
- Only includes completed orders (as per the business logic)
- Restricts to orders from the last month
- Returns distinct customers to avoid duplicates if they made multiple qualifying orders
```

智能体看到系统提示词中的简短技能说明，判断这个问题需要了解销售数据库，于是调用 `load_skill("sales_analytics")` 获取完整表结构和业务逻辑，并据此编写符合数据库约定的正确查询。

## 6. 进阶：通过自定义状态添加约束 {#6-advanced-add-constraints-with-custom-state}

> [accordion] 可选：追踪已加载的技能并限制工具使用
>
> 可以设定约束，让部分工具只有在特定技能加载后才可用。为此，需要在智能体的自定义状态中记录已经加载的技能。
>
> ### 定义自定义状态 {#define-custom-state}
>
> 先扩展智能体的状态，记录已加载的技能：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { StateSchema } from "@langchain/langgraph";
> import { z } from "zod";
>
> const CustomState = new StateSchema({
>   skillsLoaded: z.array(z.string()).optional(),  // Track which skills have been loaded  // [!code highlight]
> });
> ```
>
> ### 更新 `load_skill`，使其修改状态 {#update-load_skill-to-modify-state}
>
> 修改 `load_skill` 工具，让它加载技能后更新状态：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import { tool, ToolMessage, type ToolRuntime } from "langchain";
> import { Command } from "@langchain/langgraph";  // [!code highlight]
> import { z } from "zod";
>
> const loadSkill = tool(  // [!code highlight]
>   async ({ skillName }, runtime: ToolRuntime<typeof CustomState.State>) => {
>     // Find and return the requested skill
>     const skill = SKILLS.find((s) => s.name === skillName);
>
>     if (skill) {
>       const skillContent = `Loaded skill: ${skillName}\n\n${skill.content}`;
>
>       // Update state to track loaded skill
>       return new Command({  // [!code highlight]
>         update: {  // [!code highlight]
>           messages: [  // [!code highlight]
>             new ToolMessage({  // [!code highlight]
>               content: skillContent,  // [!code highlight]
>               tool_call_id: runtime.toolCallId,  // [!code highlight]
>             }),  // [!code highlight]
>           ],  // [!code highlight]
>           skillsLoaded: [skillName],  // [!code highlight]
>         },  // [!code highlight]
>       });  // [!code highlight]
>     }
>
>     // Skill not found
>     const available = SKILLS.map((s) => s.name).join(", ");
>     return new Command({
>       update: {
>         messages: [
>           new ToolMessage({
>             content: `Skill '${skillName}' not found. Available skills: ${available}`,
>             tool_call_id: runtime.toolCallId,
>           }),
>         ],
>       },
>     });
>   },
>   {
>     name: "load_skill",
>     description: `Load the full content of a skill into the agent's context.`,
>     schema: z.object({
>       skillName: z.string().describe("The name of the skill to load"),
>     }),
>   }
> );
> ```
>
> ### 创建受限工具 {#create-constrained-tool}
>
> 创建一个仅在特定技能加载后才可使用的工具：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const writeSqlQuery = tool(  // [!code highlight]
>   async ({ query, vertical }, runtime: ToolRuntime<typeof CustomState.State>) => {
>     // Check if the required skill has been loaded
>     const skillsLoaded = runtime.state.skillsLoaded ?? [];  // [!code highlight]
>
>     if (!skillsLoaded.includes(vertical)) {  // [!code highlight]
>       return (  // [!code highlight]
>         `Error: You must load the '${vertical}' skill first ` +  // [!code highlight]
>         `to understand the database schema before writing queries. ` +  // [!code highlight]
>         `Use load_skill('${vertical}') to load the schema.`  // [!code highlight]
>       );  // [!code highlight]
>     }
>
>     // Validate and format the query
>     return (
>       `SQL Query for ${vertical}:\n\n` +
>       `\`\`\`sql\n${query}\n\`\`\`\n\n` +
>       `✓ Query validated against ${vertical} schema\n` +
>       `Ready to execute against the database.`
>     );
>   },
>   {
>     name: "write_sql_query",
>     description: `Write and validate a SQL query for a specific business vertical.
>
> This tool helps format and validate SQL queries. You must load the
> appropriate skill first to understand the database schema.`,
>     schema: z.object({
>       query: z.string().describe("The SQL query to write"),
>       vertical: z.string().describe("The business vertical (sales_analytics or inventory_management)"),
>     }),
>   }
> );
> ```
>
> ### 更新中间件和智能体 {#update-middleware-and-agent}
>
> 更新中间件，使其使用自定义状态结构：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const skillMiddleware = createMiddleware({  // [!code highlight]
>   name: "skillMiddleware",
>   stateSchema: CustomState,  // [!code highlight]
>   tools: [loadSkill, writeSqlQuery],  // [!code highlight]
>   // ... rest of the middleware implementation stays the same
> });
> ```
>
> 用注册了受限工具的中间件创建智能体：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> const agent = createAgent({
>   model,
>   systemPrompt:
>     "You are a SQL query assistant that helps users " +
>     "write queries against business databases.",
>   middleware: [skillMiddleware],  // [!code highlight]
>   checkpointer: new MemorySaver(),
> });
> ```
>
> 现在，如果智能体在加载必要技能前尝试使用 `write_sql_query`，它将收到错误信息，提示先加载对应的技能（例如 `sales_analytics` 或 `inventory_management`）。这样，智能体在尝试校验查询前就已经掌握必要的表结构。

## 完整示例 {#complete-example}

> [accordion] 查看完整的可运行脚本
>
> 下面将本教程的各部分组合成一个完整的可运行实现：
>
> ```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import {
>   tool,
>   createAgent,
>   createMiddleware,
>   ToolMessage,
>   context,
>   type ToolRuntime,
> } from "langchain";
> import { MemorySaver, Command } from "@langchain/langgraph";
> import { ChatOpenAI } from "@langchain/openai";
> import { z } from "zod";
> import { uuid7 } from "langsmith";
>
> // A skill that can be progressively disclosed to the agent
> const SkillSchema = z.object({
>   name: z.string(), // Unique identifier for the skill
>   description: z.string(), // 1-2 sentence description to show in system prompt
>   content: z.string(), // Full skill content with detailed instructions
> });
>
> type Skill = z.infer<typeof SkillSchema>;
>
> const SKILLS: Skill[] = [
>   {
>     name: "sales_analytics",
>     description:
>       "Database schema and business logic for sales data analysis including customers, orders, and revenue.",
>     content: context`
>     # Sales Analytics Schema
>
>     ## Tables
>
>     ### customers
>     - customer_id (PRIMARY KEY)
>     - name
>     - email
>     - signup_date
>     - status (active/inactive)
>     - customer_tier (bronze/silver/gold/platinum)
>
>     ### orders
>     - order_id (PRIMARY KEY)
>     - customer_id (FOREIGN KEY -> customers)
>     - order_date
>     - status (pending/completed/cancelled/refunded)
>     - total_amount
>     - sales_region (north/south/east/west)
>
>     ### order_items
>     - item_id (PRIMARY KEY)
>     - order_id (FOREIGN KEY -> orders)
>     - product_id
>     - quantity
>     - unit_price
>     - discount_percent
>
>     ## Business Logic
>
>     **Active customers**: status = 'active' AND signup_date <= CURRENT_DATE - INTERVAL '90 days'
>
>     **Revenue calculation**:
>     Only count orders with status = 'completed'. Use total_amount from orders table,
>     which already accounts for discounts.
>
>     **Customer lifetime value (CLV)**:
>     Sum of all completed order amounts for a customer.
>
>     **High-value orders**:
>     Orders with total_amount > 1000
>
>     ## Example Query
>     -- Get top 10 customers by revenue in the last quarter
>     SELECT
>         c.customer_id,
>         c.name,
>         c.customer_tier,
>         SUM(o.total_amount) as total_revenue
>     FROM customers c
>     JOIN orders o ON c.customer_id = o.customer_id
>     WHERE o.status = 'completed'
>     AND o.order_date >= CURRENT_DATE - INTERVAL '3 months'
>     GROUP BY c.customer_id, c.name, c.customer_tier
>     ORDER BY total_revenue DESC
>     LIMIT 10;`,
>   },
>   {
>     name: "inventory_management",
>     description:
>       "Database schema and business logic for inventory tracking including products, warehouses, and stock levels.",
>     content: context`
>     # Inventory Management Schema
>
>     ## Tables
>
>     ### products
>     - product_id (PRIMARY KEY)
>     - product_name
>     - sku
>     - category
>     - unit_cost
>     - reorder_point (minimum stock level before reordering)
>     - discontinued (boolean)
>
>     ### warehouses
>     - warehouse_id (PRIMARY KEY)
>     - warehouse_name
>     - location
>     - capacity
>
>     ### inventory
>     - inventory_id (PRIMARY KEY)
>     - product_id (FOREIGN KEY -> products)
>     - warehouse_id (FOREIGN KEY -> warehouses)
>     - quantity_on_hand
>     - last_updated
>
>     ### stock_movements
>     - movement_id (PRIMARY KEY)
>     - product_id (FOREIGN KEY -> products)
>     - warehouse_id (FOREIGN KEY -> warehouses)
>     - movement_type (inbound/outbound/transfer/adjustment)
>     - quantity (positive for inbound, negative for outbound)
>     - movement_date
>     - reference_number
>
>     ## Business Logic
>
>     **Available stock**:
>     quantity_on_hand from inventory table where quantity_on_hand > 0
>
>     **Products needing reorder**:
>     Products where total quantity_on_hand across all warehouses is
>     less than or equal to the product's reorder_point
>
>     **Active products only**:
>     Exclude products where discontinued = true unless specifically
>     analyzing discontinued items
>
>     **Stock valuation**:
>     quantity_on_hand * unit_cost for each product
>
>     ## Example Query
>
>     -- Find products below reorder point across all warehouses
>     SELECT
>         p.product_id,
>         p.product_name,
>         p.reorder_point,
>         SUM(i.quantity_on_hand) as total_stock,
>         p.unit_cost,
>         (p.reorder_point - SUM(i.quantity_on_hand)) as units_to_reorder
>     FROM products p
>     JOIN inventory i ON p.product_id = i.product_id
>     WHERE p.discontinued = false
>     GROUP BY p.product_id, p.product_name, p.reorder_point, p.unit_cost
>     HAVING SUM(i.quantity_on_hand) <= p.reorder_point
>     ORDER BY units_to_reorder DESC;`,
>   },
> ];
>
> // const loadSkill = tool(
> //   async ({ skillName }) => {
> //     // Find and return the requested skill
> //     const skill = SKILLS.find((s) => s.name === skillName);
> //     if (skill) {
> //       return `Loaded skill: ${skillName}\n\n${skill.content}`;
> //     }
>
> //     // Skill not found
> //     const available = SKILLS.map((s) => s.name).join(", ");
> //     return `Skill '${skillName}' not found. Available skills: ${available}`;
> //   },
> //   {
> //     name: "load_skill",
> //     description: `Load the full content of a skill into the agent's context.
>
> // Use this when you need detailed information about how to handle a specific
> // type of request. This will provide you with comprehensive instructions,
> // policies, and guidelines for the skill area.`,
> //     schema: z.object({
> //       skillName: z.string().describe("The name of the skill to load"),
> //     }),
> //   }
> // );
>
> // Build skills prompt from the SKILLS list
> const skillsPrompt = SKILLS.map(
>   (skill) => `- **${skill.name}**: ${skill.description}`
> ).join("\n");
>
> const skillMiddleware = createMiddleware({
>   name: "skillMiddleware",
>   tools: [loadSkill],
>   wrapModelCall: async (request, handler) => {
>     // Build the skills addendum
>     const skillsAddendum =
>       `\n\n## Available Skills\n\n${skillsPrompt}\n\n` +
>       "Use the load_skill tool when you need detailed information " +
>       "about handling a specific type of request.";
>
>     // Append to system prompt
>     const newSystemPrompt = request.systemPrompt + skillsAddendum;
>
>     return handler({
>       ...request,
>       systemPrompt: newSystemPrompt,
>     });
>   },
> });
>
> const model = new ChatOpenAI({
>   model: "gpt-5.4-mini",
>   temperature: 0,
> });
>
> // Create the agent with skill support
> const agent = createAgent({
>   model,
>   systemPrompt:
>     "You are a SQL query assistant that helps users " +
>     "write queries against business databases.",
>   middleware: [skillMiddleware],
>   checkpointer: new MemorySaver(),
> });
>
> // Configuration for this conversation thread
> const threadId = uuid7();
> const config = { configurable: { thread_id: threadId } };
>
> // Ask for a SQL query
> const result = await agent.invoke(
>   {
>     messages: [
>       {
>         role: "user",
>         content:
>           "Write a SQL query to find all customers " +
>           "who made orders over $1000 in the last month",
>       },
>     ],
>   },
>   config
> );
>
> // Print the conversation
> for (const message of result.messages) {
>   console.log(`${message.type}: ${message.content}`);
> }
> ```
>
> 完整示例包括：
>
> * 带完整数据库结构的技能定义
> * 用于按需加载的 `load_skill` 工具
> * 将技能说明注入系统提示词的 `SkillMiddleware`
> * 通过中间件和检查点保存器创建智能体
> * 演示智能体如何加载技能、编写 SQL 查询的用法示例
>
> 运行示例前，需要：
>
> 1. 安装所需依赖。原文提供了 Python 命令 `pip install langchain langchain-openai langgraph`；对于上面的 TypeScript 完整示例，需安装代码导入的 npm 包：`npm install langchain @langchain/openai @langchain/langgraph zod langsmith`。
> 2. 设置 API 密钥，例如 `export OPENAI_API_KEY=...`
> 3. 将模型初始化代码替换成你想用的大语言模型供应商的初始化代码。

## 不同的实现方式 {#implementation-variations}

> [accordion] 查看实现选项和取舍
>
> 本教程用可通过工具调用加载的内存数据结构来实现技能。原文提到的是 Python 字典，上面的 TypeScript 示例使用数组。使用技能实现渐进式披露，还有以下几种方式：
>
> **存储后端：**
>
> * **内存**（本教程的方式）：技能定义为语言内置的数据结构，访问速度快，没有 I/O 开销。
> * **文件系统**（Claude Code 的做法）：以目录形式保存技能，通过 `read_file` 等文件操作发现技能。
> * **远程存储**：把技能保存到 S3、数据库、Notion 或 API 后端，并按需获取。
>
> **技能发现**（智能体如何知道有哪些可用的技能）：
>
> * **在系统提示词中列出**：在系统提示词中添加技能说明（本教程的方式）。
> * **基于文件**：扫描目录以发现技能（Claude Code 的做法）。
> * **基于注册表**：查询技能注册服务或 API。
> * **动态查找**：通过工具调用列出可用技能。
>
> **渐进式披露策略**（怎样加载技能内容）：
>
> * **一次加载**：通过一次工具调用加载整个技能（本教程的方式）。
> * **分页加载**：较大的技能按多页或多块加载。
> * **按搜索加载**：搜索技能中相关的部分，例如对技能文件执行 grep 或读取操作。
> * **分层加载**：先加载技能概览，再深入具体小节。
>
> **内容大小建议**（仅为粗略估算，请根据实际系统调整）：
>
> * **小型技能**（少于 1,000 个词元，约 750 词）：可直接放入系统提示词，通过提示词缓存节省成本、缩短响应时间。
> * **中型技能**（1,000–10,000 个词元，约 750–7,500 词）：建议按需加载，以免占用过多上下文（本教程的方式）。
> * **大型技能**（超过 10,000 个词元、约 7,500 词，或超过上下文窗口的 5–10%）：应采用分页、按搜索加载或分层浏览等渐进式披露手段，避免占用大量上下文。
>
> 具体选择取决于你的需求。内存方案最快，但更新技能时必须重新部署；基于文件或远程存储的方案可以动态管理技能，无需改动代码。

## 渐进式披露与上下文工程 {#progressive-disclosure-and-context-engineering}

> [accordion] 结合少样本提示和其他方法
>
> 渐进式披露本质上是一种**[上下文工程](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)方法**，让你掌控智能体能获得什么信息，以及何时获得。本教程侧重加载数据库结构，但相同原理也适用于其他上下文。
>
> ### 与少样本提示结合 {#combining-with-few-shot-prompting}
>
> 在 SQL 查询场景中，可以进一步扩展渐进式披露，动态加载和用户查询匹配的**少样本示例**：
>
> **示例流程：**
>
> 1. 用户问：「找出过去 6 个月没有下单的客户。」
> 2. 智能体加载 `sales_analytics` 的结构（如本教程所示）。
> 3. 智能体还会通过语义搜索或标签查找加载两三个相关查询示例：
>    * 查询不活跃的客户。
>    * 按日期过滤的查询。
>    * 连接客户表与订单表的查询。
> 4. 智能体根据数据库结构和示例写法编写查询。
>
> 将渐进式披露（按需加载结构）与动态少样本提示（加载相关示例）相结合，就能把这种上下文工程模式扩展到大型知识库，同时获得有依据的高质量输出。

## 后续步骤 {#next-steps}

* 了解[中间件](https://docs.langchain.com/oss/javascript/langchain/middleware.md)，为智能体实现更灵活的行为。
* 探索用于管理智能体上下文的[上下文工程](https://docs.langchain.com/oss/javascript/langchain/context-engineering.md)方法。
* 探索适用于顺序工作流的[交接模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent/handoffs-customer-support.md)。
* 阅读用于并行分派任务的[子智能体模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent/subagents-personal-assistant.md)。
* 参阅[多智能体模式](https://docs.langchain.com/oss/javascript/langchain/multi-agent.md)，了解构建专用智能体的其他方式。
* 使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-multi-agent-skills-sql-assistant) 调试并监控技能加载。

***

将[这些文档](https://docs.langchain.com/use-these-docs.md)通过 MCP 接入你常用的智能体，即可实时查阅。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/skills-sql-assistant.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
