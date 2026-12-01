---
status: translated
---

# 技能（Skills）

在 Skills 架构中，可以把特定能力封装为可调用的 Skill（技能），以扩展 [Agent（智能体）](/oss/python/langchain/agents) 的行为。Skill 通常以面向特定任务的提示词定义，Agent 可按需加载。若要使用内置的技能支持，请参阅 [Deep Agents 的 Skills 文档](/oss/python/deepagents/skills)。

> [!TIP]
> 这一模式和 [Agent Skills](https://agentskills.io/) 及 Jeremy Howard 提出的 [llms.txt](https://llmstxt.org/) 在理念上一致：都可以用工具调用逐步提供信息。区别在于，Skills 模式以这种方式提供的不只是文档，还包括面向具体任务的提示词和领域知识。
>
> [LangChain Skills](https://github.com/langchain-ai/langchain-skills) 提供了现成的 Skill，可用于提升 Agent 处理 LangChain 生态任务的表现。

用户与同一个 Agent 交互，Agent 可根据需求选择 Skill A、Skill B 或 Skill C，处理后再向用户返回结果。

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

## 主要特点（Key characteristics）

- **用提示词定义专门能力：** Skill 主要由针对特定任务的提示词定义。
- **渐进式披露（Progressive disclosure）：** 根据当前上下文或用户需要，按需提供相关 Skill。
- **团队独立维护：** 不同团队可以独立开发和维护各自的 Skill。
- **组合轻量：** Skill 比完整的子智能体（Subagent）更简单。
- **可引用其他资源：** Skill 可以引用脚本、模板和其他资源。

## 何时使用（When to use）

当一个 Agent 需要多种专门能力、各 Skill 之间不需要强制隔离，或者由不同团队分别开发能力时，可以采用这一模式。例如：让编程助手支持不同语言或任务，让知识库覆盖不同领域，或让创作助手针对不同内容形式工作。

## 基本实现（Basic implementation）

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool
from langchain.agents import create_agent

@tool
def load_skill(skill_name: str) -> str:
    """Load a specialized skill prompt.

    Available skills:
    - write_sql: SQL query writing expert
    - review_legal_doc: Legal document reviewer

    Returns the skill's prompt and context.
    """
    # Load skill content from file/database
    ...

agent = create_agent(
    model="gpt-6.1-sol",
    tools=[load_skill],
    system_prompt=(
        "You are a helpful assistant. "
        "You have access to two skills: "
        "write_sql and review_legal_doc. "
        "Use load_skill to access them."
    ),
)
```

完整实现请参阅[教程：用按需加载的 Skills 构建 SQL 助手](/oss/python/langchain/multi-agent/skills-sql-assistant)。教程演示渐进式披露：Agent 只在需要时加载专用提示词和数据模式，而不是一开始全部放入上下文。

## 扩展这一模式（Extending the pattern）

- **动态注册工具（Dynamic tool registration）：** 将渐进式披露与状态管理结合，在加载 Skill 时注册新的[工具](/oss/python/langchain/tools)。例如，加载 database_admin 技能，可以在补充数据库管理上下文的同时注册备份、还原和迁移工具。原理与其他多智能体模式的工具和状态机制相同：工具更新状态，从而动态改变 Agent 的能力。
- **分层技能（Hierarchical skills）：** Skill 可以按树形结构关联其他 Skill。例如，加载 data_science 后，可以提供 pandas_expert、visualization 和 statistical_analysis 等子技能。每项子技能都能按需独立加载，便于组织大型知识库。
- **引用外部资源（Reference awareness）：** 每项 Skill 只包含一个提示词，但可在其中说明资源位于何处，以及什么时候、怎样使用。需要时再读取资源，同样符合渐进式披露原则，也能减少占用的上下文窗口。

如需让智能体实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/skills.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
