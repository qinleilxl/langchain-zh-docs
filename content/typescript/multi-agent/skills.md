---
title: "Skills"
titleZh: "技能"
source: https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills
status: translated
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 技能

在**技能**架构中，专门的能力被封装为可调用的「技能」，用来扩展[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)的行为。技能主要由提示词定义，智能体可按需调用这些专门能力。
如需内置技能支持，请参阅 [Deep Agents](https://docs.langchain.com/oss/javascript/deepagents/skills.md)。

> [!TIP]
>
> 从概念上说，此模式与 [Agent Skills](https://agentskills.io/) 以及 Jeremy Howard 提出的 [llms.txt](https://llmstxt.org/) 一致。后者通过工具调用逐步提供文档。技能模式将逐步提供信息的方式扩展到专门的提示词和领域知识，而不只限于文档页面。
>
> 如果需要可直接使用的技能来改善智能体处理 LangChain 生态系统任务的表现，请参阅 [LangChain Skills](https://github.com/langchain-ai/langchain-skills) 仓库。

```mermaid theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
graph LR
    A[User] --> B[Agent]
    B --> C[Skill A]
    B --> D[Skill B]
    B --> E[Skill C]
    B --> A

    classDef trigger fill:#F6FFDB,stroke:#6E8900,stroke-width:2px,color:#2E3900
    classDef process fill:#E5F4FF,stroke:#006DDD,stroke-width:2px,color:#030710

    class A trigger
    class B,C,D,E process
```

## 主要特点 {#key-characteristics}

* 由提示词定义专门能力：技能主要通过专用提示词定义。
* 按需提供：根据上下文或用户需求，让智能体访问相关技能。
* 团队可独立开发：不同团队可以独立开发和维护技能。
* 易于组合：技能比完整的子智能体更简单。
* 可引用资源：技能可以引用脚本、模板及其他资源。

## 适用场景 {#when-to-use}

如果想让单个[智能体](https://docs.langchain.com/oss/javascript/langchain/agents.md)具备多种专门能力、不需要在技能之间强制实施特定约束，或需要不同团队独立开发能力，适合采用技能模式。常见例子有编程助手（按语言或任务划分技能）、知识库（按领域划分技能）和创意助手（按格式划分技能）。

## 基本实现 {#basic-implementation}

```typescript theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import { tool, createAgent } from "langchain";
import * as z from "zod";

const loadSkill = tool(
  async ({ skillName }) => {
    // Load skill content from file/database
    return "";
  },
  {
    name: "load_skill",
    description: `Load a specialized skill.

Available skills:
- write_sql: SQL query writing expert
- review_legal_doc: Legal document reviewer

Returns the skill's prompt and context.`,
    schema: z.object({
      skillName: z
        .string()
        .describe("Name of skill to load")
    })
  }
);

const agent = createAgent({
  model: "gpt-6.1-sol",
  tools: [loadSkill],
  systemPrompt: (
    "You are a helpful assistant. " +
    "You have access to two skills: " +
    "write_sql and review_legal_doc. " +
    "Use load_skill to access them."
  ),
});
```

完整实现见下方教程。

> [card] [教程：构建按需加载技能的 SQL 助手](https://docs.langchain.com/oss/javascript/langchain/multi-agent/skills-sql-assistant.md)
>
> 学习如何实现按需提供信息的技能，让智能体需要时再加载专门的提示词和模式，而不用事先全部加载。

## 扩展模式 {#extending-the-pattern}

实现自定义版本时，可以通过以下方式扩展基础技能模式：

* **动态注册工具**：结合按需提供信息和状态管理，在加载技能时注册新的[工具](https://docs.langchain.com/oss/javascript/langchain/tools.md)。例如，加载 `database_admin` 技能可以同时添加专门的上下文，并注册数据库专用工具（备份、恢复、迁移）。它与其他多智能体模式一样，通过工具更新状态，从而动态改变智能体的能力。

* **技能分层**：技能可以用树形结构定义其他技能，形成多层专门能力。例如，加载 `data_science` 技能后，可以使用 `pandas_expert`、`visualization` 和 `statistical_analysis` 等子技能。每个子技能可按需独立加载，便于细粒度地按需提供领域知识。这种方式可将大量知识划分成逻辑清晰的组，并按需发现和加载。

* **引用相关资源**：每个技能只有一个提示词，但提示词可以记录其他资源的位置，并说明智能体应该何时使用这些资源。
  当这些资源与任务相关时，智能体就会知道相关文件的存在，并根据需要将其读入内存以完成任务。
  这样同样能按需提供信息，并限制上下文窗口中的信息量。

***

通过 MCP 将[这些文档连接](https://docs.langchain.com/use-these-docs.md)到你选用的智能体，实时获取解答。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/skills.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
