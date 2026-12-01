---
title: Build a SQL assistant with on-demand skills
titleZh: 用按需加载的技能构建 SQL 助手
source: https://docs.langchain.com/oss/python/langchain/multi-agent/skills-sql-assistant
status: translated
---

> ## 文档索引
> 完整文档索引见：[llms.txt](https://docs.langchain.com/llms.txt)。
> 可从索引查找上游文档的所有页面。

# 用按需加载的技能构建 SQL 助手

本教程展示如何使用**渐进式披露（progressive disclosure）**实现**技能（skills）**，即面向特定任务的提示词指令。渐进式披露是一种上下文管理方法：用到信息时才加载，而不是一开始就全部提供。智能体通过调用工具发现并加载当前任务需要的技能，无需动态改写系统提示词。

**适用场景：**假设要为一家大型企业构建智能体，帮助不同业务领域编写 SQL 查询。各领域可能有各自的数据存储，也可能共用一个包含数千张表的数据库。无论哪种情况，一开始就加载所有表结构都会占满上下文窗口。用渐进式披露，可以只在需要时加载相关表结构。这种架构也让各产品负责人和相关团队能够独立贡献和维护自己领域的技能。

**将要构建的应用：**一个有两项技能的 SQL 查询助手，分别用于销售分析和库存管理。智能体在系统提示词里只看到简短的技能说明；用户的问题涉及某项技能时，才调用工具加载完整数据库结构（schema）和业务逻辑。

> [!NOTE]
>
> 如果需要包含查询执行、纠错和验证的完整示例，请参阅 [SQL 智能体教程](https://docs.langchain.com/oss/python/langchain/sql-agent.md)。本教程关注的是可用于任何领域的渐进式披露模式。

> [!TIP]
>
> Anthropic 将渐进式披露推广为一种构建可扩展智能体技能系统的方法。这套方法分三层：元数据 → 核心内容 → 详细资源，智能体只在需要时加载对应内容。详见[用 Agent Skills 让智能体处理实际任务](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills)。

## 工作原理 {#how-it-works}

用户请求生成 SQL 查询时，流程如下：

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

**为什么采用渐进式披露？**

- **减少上下文占用**：只加载任务所需的两三项技能，无需加载所有技能。
- **便于团队独立开发**：不同团队可以独立开发自己的专用技能，和其他多智能体架构类似。
- **便于扩展**：可添加数十甚至数百项技能，而不会占满上下文窗口。
- **简化对话历史**：只需一个智能体和一条对话线程。

**什么是技能？**Claude Code 推广的技能主要由提示词组成，每项技能都是面向特定业务任务的独立指令集合。在 Claude Code 中，技能以文件目录的形式存放在文件系统里，通过文件操作发现。技能可以通过提示词指导行为、说明工具用法，也可以包含供编程智能体执行的示例代码。

> [!TIP]
>
> 使用渐进式披露的技能也可以看作一种[检索增强生成（RAG）](https://docs.langchain.com/oss/python/deepagents/rag.md)，其中每项技能都是一个检索单元。检索未必依赖嵌入向量或关键词搜索，也可以使用浏览内容的工具，如文件操作，或本教程使用的直接查找。

**取舍：**

- **延迟**：按需加载技能需要额外调用工具，因此首次用到某项技能的请求会有额外延迟。
- **工作流控制**：基础实现用提示词指导技能的使用；没有自定义逻辑，就无法强制执行“先试技能 A，再试技能 B”之类的约束。

> [!TIP]
>
> **实现自己的技能系统**
>
> 按本教程自行构建技能系统时，核心原则是渐进式披露，即按需加载信息。除此之外，可以自由选择实现方式：
>
> - **存储**：数据库、S3、内存数据结构或其他后端。
> - **发现**：直接查找（本教程的做法）、在大型技能集合中使用 RAG、扫描文件系统，或调用 API。
> - **加载逻辑**：根据需要调整延迟特性，并加入搜索技能内容或按相关性排序的逻辑。
> - **附带操作**：定义技能加载时还要做什么，例如提供该技能关联的工具（见第 8 节）。
>
> 这些选择让你能按实际需要优化性能、存储方式和工作流控制。

## 准备工作 {#setup}

### 安装 {#installation}

本教程需要 `langchain` 软件包：

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install langchain
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langchain
```

```bash conda theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
conda install langchain -c conda-forge
```

详见[安装指南](https://docs.langchain.com/oss/python/langchain/install.md)。

### LangSmith {#langsmith}

配置 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-multi-agent-skills-sql-assistant)，以便查看智能体的内部执行过程。然后设置以下环境变量：

```bash Shell theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_TRACING="true"
export LANGSMITH_API_KEY="..."
```

```python Python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import getpass
import os

os.environ["LANGSMITH_TRACING"] = "true"
os.environ["LANGSMITH_API_KEY"] = getpass.getpass()
```

### 选择大语言模型 {#select-an-llm}

从 LangChain 的各项集成中选择一个聊天模型：

> [tab] OpenAI
>
> 参阅 [OpenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/openai/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[openai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[openai]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["OPENAI_API_KEY"] = "sk-..."
>
> model = init_chat_model("gpt-6.1-sol")
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openai import ChatOpenAI
>
> os.environ["OPENAI_API_KEY"] = "sk-..."
>
> model = ChatOpenAI(model="gpt-6.1-sol")
> ```

> [tab] Anthropic
>
> 参阅 [Anthropic 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/anthropic/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[anthropic]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[anthropic]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["ANTHROPIC_API_KEY"] = "sk-..."
>
> model = init_chat_model("claude-sonnet-4-6")
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_anthropic import ChatAnthropic
>
> os.environ["ANTHROPIC_API_KEY"] = "sk-..."
>
> model = ChatAnthropic(model="claude-sonnet-4-6")
> ```

> [tab] Azure
>
> 参阅 [Azure 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/azure_chat_openai/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[openai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[openai]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["AZURE_OPENAI_API_KEY"] = "..."
> os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
> os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"
>
> model = init_chat_model(
>     "azure_openai:gpt-6.1-sol",
>     azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"],
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openai import AzureChatOpenAI
>
> os.environ["AZURE_OPENAI_API_KEY"] = "..."
> os.environ["AZURE_OPENAI_ENDPOINT"] = "..."
> os.environ["OPENAI_API_VERSION"] = "2025-03-01-preview"
>
> model = AzureChatOpenAI(
>     model="gpt-6.1-sol",
>     azure_deployment=os.environ["AZURE_OPENAI_DEPLOYMENT_NAME"]
> )
> ```

> [tab] Google Gemini
>
> 参阅 [Google GenAI 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/google_generative_ai/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[google-genai]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[google-genai]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["GOOGLE_API_KEY"] = "..."
>
> model = init_chat_model("google_genai:gemini-4-hydrogen")
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_google_genai import ChatGoogleGenerativeAI
>
> os.environ["GOOGLE_API_KEY"] = "..."
>
> model = ChatGoogleGenerativeAI(model="gemini-4-hydrogen")
> ```

> [tab] AWS Bedrock
>
> 参阅 [AWS Bedrock 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/bedrock/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[aws]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[aws]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.chat_models import init_chat_model
>
> # Follow the steps here to configure your credentials:
> # https://docs.aws.amazon.com/bedrock/latest/userguide/getting-started.html
>
> model = init_chat_model(
>     "us.anthropic.claude-sonnet-4-6",
>     model_provider="bedrock_converse",
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_aws import ChatBedrock
>
> model = ChatBedrock(model="us.anthropic.claude-sonnet-4-6")
> ```

> [tab] HuggingFace
>
> 参阅 [HuggingFace 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/huggingface/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain[huggingface]"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain[huggingface]"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."
>
> model = init_chat_model(
>     "microsoft/Phi-3-mini-4k-instruct",
>     model_provider="huggingface",
>     temperature=0.7,
>     max_tokens=1024,
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_huggingface import ChatHuggingFace, HuggingFaceEndpoint
>
> os.environ["HUGGINGFACEHUB_API_TOKEN"] = "hf_..."
>
> llm = HuggingFaceEndpoint(
>     repo_id="microsoft/Phi-3-mini-4k-instruct",
>     temperature=0.7,
>     max_length=1024,
> )
> model = ChatHuggingFace(llm=llm)
> ```

> [tab] OpenRouter
>
> 参阅 [OpenRouter 聊天模型集成文档](https://docs.langchain.com/oss/python/integrations/chat/openrouter/)。
>
> ```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install -U "langchain-openrouter"
> ```
>
> ```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add "langchain-openrouter"
> ```
>
> ```python init_chat_model theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain.chat_models import init_chat_model
>
> os.environ["OPENROUTER_API_KEY"] = "sk-..."
>
> model = init_chat_model(
>     "auto",
>     model_provider="openrouter",
> )
> ```
>
> ```python Model Class theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from langchain_openrouter import ChatOpenRouter
>
> os.environ["OPENROUTER_API_KEY"] = "sk-..."
>
> model = ChatOpenRouter(model="auto")
> ```

## 1. 定义技能 {#1-define-skills}

首先定义技能的结构。每项技能包含名称、简短说明（显示在系统提示词中）和完整内容（按需加载）：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from typing import TypedDict

class Skill(TypedDict):  # [!code highlight]
    """A skill that can be progressively disclosed to the agent."""
    name: str  # Unique identifier for the skill
    description: str  # 1-2 sentence description to show in system prompt
    content: str  # Full skill content with detailed instructions
```

接下来为 SQL 查询助手定义两项示例技能。**简短说明**会预先展示给智能体，**详细内容**只在需要时加载：

> [accordion] 查看完整的技能定义
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> SKILLS: list[Skill] = [
>     {
>         "name": "sales_analytics",
>         "description": "Database schema and business logic for sales data analysis including customers, orders, and revenue.",
>         "content": """# Sales Analytics Schema
>
> ## Tables
>
> ### customers
> - customer_id (PRIMARY KEY)
> - name
> - email
> - signup_date
> - status (active/inactive)
> - customer_tier (bronze/silver/gold/platinum)
>
> ### orders
> - order_id (PRIMARY KEY)
> - customer_id (FOREIGN KEY -> customers)
> - order_date
> - status (pending/completed/cancelled/refunded)
> - total_amount
> - sales_region (north/south/east/west)
>
> ### order_items
> - item_id (PRIMARY KEY)
> - order_id (FOREIGN KEY -> orders)
> - product_id
> - quantity
> - unit_price
> - discount_percent
>
> ## Business Logic
>
> **Active customers**: status = 'active' AND signup_date <= CURRENT_DATE - INTERVAL '90 days'
>
> **Revenue calculation**: Only count orders with status = 'completed'. Use total_amount from orders table, which already accounts for discounts.
>
> **Customer lifetime value (CLV)**: Sum of all completed order amounts for a customer.
>
> **High-value orders**: Orders with total_amount > 1000
>
> ## Example Query
>
> -- Get top 10 customers by revenue in the last quarter
> SELECT
>     c.customer_id,
>     c.name,
>     c.customer_tier,
>     SUM(o.total_amount) as total_revenue
> FROM customers c
> JOIN orders o ON c.customer_id = o.customer_id
> WHERE o.status = 'completed'
>   AND o.order_date >= CURRENT_DATE - INTERVAL '3 months'
> GROUP BY c.customer_id, c.name, c.customer_tier
> ORDER BY total_revenue DESC
> LIMIT 10;
> """,
>     },
>     {
>         "name": "inventory_management",
>         "description": "Database schema and business logic for inventory tracking including products, warehouses, and stock levels.",
>         "content": """# Inventory Management Schema
>
> ## Tables
>
> ### products
> - product_id (PRIMARY KEY)
> - product_name
> - sku
> - category
> - unit_cost
> - reorder_point (minimum stock level before reordering)
> - discontinued (boolean)
>
> ### warehouses
> - warehouse_id (PRIMARY KEY)
> - warehouse_name
> - location
> - capacity
>
> ### inventory
> - inventory_id (PRIMARY KEY)
> - product_id (FOREIGN KEY -> products)
> - warehouse_id (FOREIGN KEY -> warehouses)
> - quantity_on_hand
> - last_updated
>
> ### stock_movements
> - movement_id (PRIMARY KEY)
> - product_id (FOREIGN KEY -> products)
> - warehouse_id (FOREIGN KEY -> warehouses)
> - movement_type (inbound/outbound/transfer/adjustment)
> - quantity (positive for inbound, negative for outbound)
> - movement_date
> - reference_number
>
> ## Business Logic
>
> **Available stock**: quantity_on_hand from inventory table where quantity_on_hand > 0
>
> **Products needing reorder**: Products where total quantity_on_hand across all warehouses is less than or equal to the product's reorder_point
>
> **Active products only**: Exclude products where discontinued = true unless specifically analyzing discontinued items
>
> **Stock valuation**: quantity_on_hand * unit_cost for each product
>
> ## Example Query
>
> -- Find products below reorder point across all warehouses
> SELECT
>     p.product_id,
>     p.product_name,
>     p.reorder_point,
>     SUM(i.quantity_on_hand) as total_stock,
>     p.unit_cost,
>     (p.reorder_point - SUM(i.quantity_on_hand)) as units_to_reorder
> FROM products p
> JOIN inventory i ON p.product_id = i.product_id
> WHERE p.discontinued = false
> GROUP BY p.product_id, p.product_name, p.reorder_point, p.unit_cost
> HAVING SUM(i.quantity_on_hand) <= p.reorder_point
> ORDER BY units_to_reorder DESC;
> """,
>     },
> ]
> ```

## 2. 创建技能加载工具 {#2-create-skill-loading-tool}

创建一个按需加载完整技能内容的工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.tools import tool

@tool  # [!code highlight]
def load_skill(skill_name: str) -> str:
    """Load the full content of a skill into the agent's context.

    Use this when you need detailed information about how to handle a specific
    type of request. This will provide you with comprehensive instructions,
    policies, and guidelines for the skill area.

    Args:
        skill_name: The name of the skill to load (e.g., "expense_reporting", "travel_booking")
    """
    # Find and return the requested skill
    for skill in SKILLS:
        if skill["name"] == skill_name:
            return f"Loaded skill: {skill_name}\n\n{skill['content']}"  # [!code highlight]

    # Skill not found
    available = ", ".join(s["name"] for s in SKILLS)
    return f"Skill '{skill_name}' not found. Available skills: {available}"
```

`load_skill` 工具以字符串形式返回完整技能内容，并作为一条工具消息（ToolMessage）加入对话。有关工具的创建和使用，详见[工具指南](https://docs.langchain.com/oss/python/langchain/tools.md)。

## 3. 构建技能中间件 {#3-build-skill-middleware}

创建自定义中间件（middleware），把技能说明加入系统提示词。这样，智能体无需预先加载完整内容，就能发现可用技能。

> [!NOTE]
>
> 本指南演示如何创建自定义中间件。有关中间件的概念和模式，详见[自定义中间件文档](https://docs.langchain.com/oss/python/langchain/middleware/custom.md)。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents.middleware import ModelRequest, ModelResponse, AgentMiddleware
from langchain.messages import SystemMessage
from typing import Callable

class SkillMiddleware(AgentMiddleware):  # [!code highlight]
    """Middleware that injects skill descriptions into the system prompt."""

    # Register the load_skill tool as a class variable
    tools = [load_skill]  # [!code highlight]

    def __init__(self):
        """Initialize and generate the skills prompt from SKILLS."""
        # Build skills prompt from the SKILLS list
        skills_list = []
        for skill in SKILLS:
            skills_list.append(
                f"- **{skill['name']}**: {skill['description']}"
            )
        self.skills_prompt = "\n".join(skills_list)

    def wrap_model_call(
        self,
        request: ModelRequest,
        handler: Callable[[ModelRequest], ModelResponse],
    ) -> ModelResponse:
        """Sync: Inject skill descriptions into system prompt."""
        # Build the skills addendum
        skills_addendum = ( # [!code highlight]
            f"\n\n## Available Skills\n\n{self.skills_prompt}\n\n" # [!code highlight]
            "Use the load_skill tool when you need detailed information " # [!code highlight]
            "about handling a specific type of request." # [!code highlight]
        )

        # Append to system message content blocks
        new_content = list(request.system_message.content_blocks) + [
            {"type": "text", "text": skills_addendum}
        ]
        new_system_message = SystemMessage(content=new_content)
        modified_request = request.override(system_message=new_system_message)
        return handler(modified_request)
```

中间件把技能说明追加到系统提示词，使智能体不加载完整内容也能知道有哪些技能可用。`load_skill` 工具注册为类变量，可供智能体调用。

> [!NOTE]
>
> **生产环境注意事项**：本教程为简化示例，在 `__init__` 中加载技能列表。在生产系统中，可以改在 `before_agent` 钩子中加载，以便定期刷新列表，反映新增或修改的技能。详见 [`before_agent` 钩子文档](https://docs.langchain.com/oss/python/langchain/middleware/custom.md#node-style-hooks)。

## 4. 创建支持技能的智能体 {#4-create-the-agent-with-skill-support}

使用技能中间件创建智能体，并加入检查点记录器（checkpointer）以持久保存状态：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langgraph.checkpoint.memory import InMemorySaver

# Create the agent with skill support
agent = create_agent(
    model,
    system_prompt=(
        "You are a SQL query assistant that helps users "
        "write queries against business databases."
    ),
    middleware=[SkillMiddleware()],  # [!code highlight]
    checkpointer=InMemorySaver(),
)
```

现在，智能体可以在系统提示词中看到技能说明，需要时也可以调用 `load_skill` 取得完整内容。检查点记录器会将对话历史保留到后续轮次。

## 5. 测试渐进式披露 {#5-test-progressive-disclosure}

用一个需要特定技能知识的问题测试智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain_core.utils.uuid import uuid7

# Configuration for this conversation thread
thread_id = str(uuid7())
config = {"configurable": {"thread_id": thread_id}}

# Ask for a SQL query
result = agent.invoke(  # [!code highlight]
    {
        "messages": [
            {
                "role": "user",
                "content": (
                    "Write a SQL query to find all customers "
                    "who made orders over $1000 in the last month"
                ),
            }
        ]
    },
    config
)

# Print the conversation
for message in result["messages"]:
    if hasattr(message, 'pretty_print'):
        message.pretty_print()
    else:
        print(f"{message.type}: {message.content}")
```

预期输出如下：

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

智能体看到系统提示词中的简短技能说明后，识别出问题需要销售数据库的知识。它调用 `load_skill("sales_analytics")` 获取完整表结构和业务逻辑，再根据这些信息编写出符合数据库惯例的查询。

## 6. 进阶：通过自定义状态施加约束 {#6-advanced-add-constraints-with-custom-state}

> [accordion] 可选：跟踪已加载的技能并限制工具调用
>
> 可以设置约束，让某些工具只有在特定技能加载后才能使用。为此，需要在自定义智能体状态中跟踪已加载的技能。
>
> ### 定义自定义状态 {#define-custom-state}
>
> 首先扩展智能体状态，用来跟踪已加载的技能：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain.agents.middleware import AgentState
>
> class CustomState(AgentState):  # [!code highlight]
>     skills_loaded: NotRequired[list[str]]  # Track which skills have been loaded  # [!code highlight]
> ```
>
> ### 更新 load_skill，使其修改状态 {#update-load_skill-to-modify-state}
>
> 修改 `load_skill` 工具，让它在加载技能时更新状态：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langgraph.types import Command  # [!code highlight]
> from langchain.tools import tool, ToolRuntime
> from langchain.messages import ToolMessage  # [!code highlight]
>
> @tool
> def load_skill(skill_name: str, runtime: ToolRuntime) -> Command:  # [!code highlight]
>     """Load the full content of a skill into the agent's context.
>
>     Use this when you need detailed information about how to handle a specific
>     type of request. This will provide you with comprehensive instructions,
>     policies, and guidelines for the skill area.
>
>     Args:
>         skill_name: The name of the skill to load
>     """
>     # Find and return the requested skill
>     for skill in SKILLS:
>         if skill["name"] == skill_name:
>             skill_content = f"Loaded skill: {skill_name}\n\n{skill['content']}"
>
>             # Update state to track loaded skill
>             return Command(  # [!code highlight]
>                 update={  # [!code highlight]
>                     "messages": [  # [!code highlight]
>                         ToolMessage(  # [!code highlight]
>                             content=skill_content,  # [!code highlight]
>                             tool_call_id=runtime.tool_call_id,  # [!code highlight]
>                         )  # [!code highlight]
>                     ],  # [!code highlight]
>                     "skills_loaded": [skill_name],  # [!code highlight]
>                 }  # [!code highlight]
>             )  # [!code highlight]
>
>     # Skill not found
>     available = ", ".join(s["name"] for s in SKILLS)
>     return Command(
>         update={
>             "messages": [
>                 ToolMessage(
>                     content=f"Skill '{skill_name}' not found. Available skills: {available}",
>                     tool_call_id=runtime.tool_call_id,
>                 )
>             ]
>         }
>     )
> ```
>
> ### 创建受限工具 {#create-constrained-tool}
>
> 创建一个只能在加载指定技能后使用的工具：
>
> ````python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> @tool
> def write_sql_query(  # [!code highlight]
>     query: str,
>     vertical: str,
>     runtime: ToolRuntime,
> ) -> str:
>     """Write and validate a SQL query for a specific business vertical.
>
>     This tool helps format and validate SQL queries. You must load the
>     appropriate skill first to understand the database schema.
>
>     Args:
>         query: The SQL query to write
>         vertical: The business vertical (sales_analytics or inventory_management)
>     """
>     # Check if the required skill has been loaded
>     skills_loaded = runtime.state.get("skills_loaded", [])  # [!code highlight]
>
>     if vertical not in skills_loaded:  # [!code highlight]
>         return (  # [!code highlight]
>             f"Error: You must load the '{vertical}' skill first "  # [!code highlight]
>             f"to understand the database schema before writing queries. "  # [!code highlight]
>             f"Use load_skill('{vertical}') to load the schema."  # [!code highlight]
>         )  # [!code highlight]
>
>     # Validate and format the query
>     return (
>         f"SQL Query for {vertical}:\n\n"
>         f"```sql\n{query}\n```\n\n"
>         f"✓ Query validated against {vertical} schema\n"
>         f"Ready to execute against the database."
>     )
> ````
>
> ### 更新中间件和智能体 {#update-middleware-and-agent}
>
> 更新中间件，使用自定义状态结构：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> class SkillMiddleware(AgentMiddleware[CustomState]):  # [!code highlight]
>     """Middleware that injects skill descriptions into the system prompt."""
>
>     state_schema = CustomState  # [!code highlight]
>     tools = [load_skill, write_sql_query]  # [!code highlight]
>
>     # ... rest of the middleware implementation stays the same
> ```
>
> 创建智能体，通过中间件注册受限工具：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> agent = create_agent(
>     model,
>     system_prompt=(
>         "You are a SQL query assistant that helps users "
>         "write queries against business databases."
>     ),
>     middleware=[SkillMiddleware()],  # [!code highlight]
>     checkpointer=InMemorySaver(),
> )
> ```
>
> 现在，如果智能体在加载所需技能之前尝试调用 `write_sql_query`，就会收到错误信息，提示它先加载 `sales_analytics` 或 `inventory_management` 等相应技能。这确保智能体在尝试验证查询前，已掌握必要的表结构信息。

## 完整示例 {#complete-example}

> [accordion] 查看完整的可运行脚本
>
> 以下是将教程中各部分整合起来的完整可运行实现：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langchain_core.utils.uuid import uuid7
> from typing import TypedDict, NotRequired
> from langchain.tools import tool
> from langchain.agents import create_agent
> from langchain.agents.middleware import ModelRequest, ModelResponse, AgentMiddleware
> from langchain.messages import SystemMessage
> from langgraph.checkpoint.memory import InMemorySaver
> from typing import Callable
>
> # Define skill structure
> class Skill(TypedDict):
>     """A skill that can be progressively disclosed to the agent."""
>     name: str
>     description: str
>     content: str
>
> # Define skills with schemas and business logic
> SKILLS: list[Skill] = [
>     {
>         "name": "sales_analytics",
>         "description": "Database schema and business logic for sales data analysis including customers, orders, and revenue.",
>         "content": """# Sales Analytics Schema
>
> ## Tables
>
> ### customers
> - customer_id (PRIMARY KEY)
> - name
> - email
> - signup_date
> - status (active/inactive)
> - customer_tier (bronze/silver/gold/platinum)
>
> ### orders
> - order_id (PRIMARY KEY)
> - customer_id (FOREIGN KEY -> customers)
> - order_date
> - status (pending/completed/cancelled/refunded)
> - total_amount
> - sales_region (north/south/east/west)
>
> ### order_items
> - item_id (PRIMARY KEY)
> - order_id (FOREIGN KEY -> orders)
> - product_id
> - quantity
> - unit_price
> - discount_percent
>
> ## Business Logic
>
> **Active customers**: status = 'active' AND signup_date <= CURRENT_DATE - INTERVAL '90 days'
>
> **Revenue calculation**: Only count orders with status = 'completed'. Use total_amount from orders table, which already accounts for discounts.
>
> **Customer lifetime value (CLV)**: Sum of all completed order amounts for a customer.
>
> **High-value orders**: Orders with total_amount > 1000
>
> ## Example Query
>
> -- Get top 10 customers by revenue in the last quarter
> SELECT
>     c.customer_id,
>     c.name,
>     c.customer_tier,
>     SUM(o.total_amount) as total_revenue
> FROM customers c
> JOIN orders o ON c.customer_id = o.customer_id
> WHERE o.status = 'completed'
>   AND o.order_date >= CURRENT_DATE - INTERVAL '3 months'
> GROUP BY c.customer_id, c.name, c.customer_tier
> ORDER BY total_revenue DESC
> LIMIT 10;
> """,
>     },
>     {
>         "name": "inventory_management",
>         "description": "Database schema and business logic for inventory tracking including products, warehouses, and stock levels.",
>         "content": """# Inventory Management Schema
>
> ## Tables
>
> ### products
> - product_id (PRIMARY KEY)
> - product_name
> - sku
> - category
> - unit_cost
> - reorder_point (minimum stock level before reordering)
> - discontinued (boolean)
>
> ### warehouses
> - warehouse_id (PRIMARY KEY)
> - warehouse_name
> - location
> - capacity
>
> ### inventory
> - inventory_id (PRIMARY KEY)
> - product_id (FOREIGN KEY -> products)
> - warehouse_id (FOREIGN KEY -> warehouses)
> - quantity_on_hand
> - last_updated
>
> ### stock_movements
> - movement_id (PRIMARY KEY)
> - product_id (FOREIGN KEY -> products)
> - warehouse_id (FOREIGN KEY -> warehouses)
> - movement_type (inbound/outbound/transfer/adjustment)
> - quantity (positive for inbound, negative for outbound)
> - movement_date
> - reference_number
>
> ## Business Logic
>
> **Available stock**: quantity_on_hand from inventory table where quantity_on_hand > 0
>
> **Products needing reorder**: Products where total quantity_on_hand across all warehouses is less than or equal to the product's reorder_point
>
> **Active products only**: Exclude products where discontinued = true unless specifically analyzing discontinued items
>
> **Stock valuation**: quantity_on_hand * unit_cost for each product
>
> ## Example Query
>
> -- Find products below reorder point across all warehouses
> SELECT
>     p.product_id,
>     p.product_name,
>     p.reorder_point,
>     SUM(i.quantity_on_hand) as total_stock,
>     p.unit_cost,
>     (p.reorder_point - SUM(i.quantity_on_hand)) as units_to_reorder
> FROM products p
> JOIN inventory i ON p.product_id = i.product_id
> WHERE p.discontinued = false
> GROUP BY p.product_id, p.product_name, p.reorder_point, p.unit_cost
> HAVING SUM(i.quantity_on_hand) <= p.reorder_point
> ORDER BY units_to_reorder DESC;
> """,
>     },
> ]
>
> # Create skill loading tool
> @tool
> def load_skill(skill_name: str) -> str:
>     """Load the full content of a skill into the agent's context.
>
>     Use this when you need detailed information about how to handle a specific
>     type of request. This will provide you with comprehensive instructions,
>     policies, and guidelines for the skill area.
>
>     Args:
>         skill_name: The name of the skill to load (e.g., "sales_analytics", "inventory_management")
>     """
>     # Find and return the requested skill
>     for skill in SKILLS:
>         if skill["name"] == skill_name:
>             return f"Loaded skill: {skill_name}\n\n{skill['content']}"
>
>     # Skill not found
>     available = ", ".join(s["name"] for s in SKILLS)
>     return f"Skill '{skill_name}' not found. Available skills: {available}"
>
> # Create skill middleware
> class SkillMiddleware(AgentMiddleware):
>     """Middleware that injects skill descriptions into the system prompt."""
>
>     # Register the load_skill tool as a class variable
>     tools = [load_skill]
>
>     def __init__(self):
>         """Initialize and generate the skills prompt from SKILLS."""
>         # Build skills prompt from the SKILLS list
>         skills_list = []
>         for skill in SKILLS:
>             skills_list.append(
>                 f"- **{skill['name']}**: {skill['description']}"
>             )
>         self.skills_prompt = "\n".join(skills_list)
>
>     def wrap_model_call(
>         self,
>         request: ModelRequest,
>         handler: Callable[[ModelRequest], ModelResponse],
>     ) -> ModelResponse:
>         """Sync: Inject skill descriptions into system prompt."""
>         # Build the skills addendum
>         skills_addendum = (
>             f"\n\n## Available Skills\n\n{self.skills_prompt}\n\n"
>             "Use the load_skill tool when you need detailed information "
>             "about handling a specific type of request."
>         )
>
>         # Append to system message content blocks
>         new_content = list(request.system_message.content_blocks) + [
>             {"type": "text", "text": skills_addendum}
>         ]
>         new_system_message = SystemMessage(content=new_content)
>         modified_request = request.override(system_message=new_system_message)
>         return handler(modified_request)
>
> # Initialize your chat model (replace with your model)
> # Example: from langchain_anthropic import ChatAnthropic
> # model = ChatAnthropic(model="claude-sonnet-4-6")
> from langchain_openai import ChatOpenAI
> model = ChatOpenAI(model="gpt-6.1-sol")
>
> # Create the agent with skill support
> agent = create_agent(
>     model,
>     system_prompt=(
>         "You are a SQL query assistant that helps users "
>         "write queries against business databases."
>     ),
>     middleware=[SkillMiddleware()],
>     checkpointer=InMemorySaver(),
> )
>
> # Example usage
> if __name__ == "__main__":
>     # Configuration for this conversation thread
>     thread_id = str(uuid7())
>     config = {"configurable": {"thread_id": thread_id}}
>
>     # Ask for a SQL query
>     result = agent.invoke(
>         {
>             "messages": [
>                 {
>                     "role": "user",
>                     "content": (
>                         "Write a SQL query to find all customers "
>                         "who made orders over $1000 in the last month"
>                     ),
>                 }
>             ]
>         },
>         config
>     )
>
>     # Print the conversation
>     for message in result["messages"]:
>         if hasattr(message, 'pretty_print'):
>             message.pretty_print()
>         else:
>             print(f"{message.type}: {message.content}")
> ```
>
> 此示例包含：
>
> - 包含完整数据库表结构的技能定义。
> - 用于按需加载的 `load_skill` 工具。
> - 将技能说明加入系统提示词的 `SkillMiddleware`。
> - 使用中间件和检查点记录器创建的智能体。
> - 展示智能体如何加载技能及编写 SQL 查询的用法示例。
>
> 运行前需要：
>
> 1. 安装所需软件包：`pip install langchain langchain-openai langgraph`。
> 2. 设置 API 密钥，例如 `export OPENAI_API_KEY=...`。
> 3. 把模型初始化代码换成你选用的大语言模型供应商的写法。

## 不同的实现方式 {#implementation-variations}

> [accordion] 查看实现选项及其取舍
>
> 本教程用内存中的 Python 字典保存技能，通过工具调用加载。除此以外，还有多种使用技能实现渐进式披露的方式：
>
> **存储后端：**
>
> - **内存存储**（本教程）：将技能定义为 Python 数据结构，访问快，没有 I/O 开销。
> - **文件系统**（Claude Code 的做法）：将技能组织为目录和文件，通过 `read_file` 等文件操作发现。
> - **远程存储**：将技能保存在 S3、数据库、Notion 或其他 API 后端，按需获取。
>
> **技能发现（skill discovery）**，即智能体如何知道可用技能：
>
> - **在系统提示词中列出**：将技能说明写入系统提示词（本教程的做法）。
> - **基于文件**：扫描目录来发现技能（Claude Code 的做法）。
> - **基于注册表**：查询技能注册服务或 API 以获取可用技能。
> - **动态查找**：调用工具列出可用技能。
>
> **渐进式披露策略**，即如何加载技能内容：
>
> - **一次加载**：一次工具调用加载完整技能内容（本教程的做法）。
> - **分页加载**：大型技能按页或分块加载。
> - **按搜索结果加载**：在某项技能的内容中搜索相关章节，例如对技能文件做 grep 或读取操作。
> - **分层加载**：先加载技能概览，再深入所需小节。
>
> **大小的考量**：以下是粗略参考，请根据自己的系统调整。
>
> - **小型技能**（少于 1,000 个词元，约 750 个英文单词）：可直接放进系统提示词，再通过提示词缓存降低成本并加快响应。
> - **中型技能**（1,000 至 10,000 个词元，约 750 至 7,500 个英文单词）：适合按需加载，以减少上下文开销。本文采用这种方法。
> - **大型技能**（超过 10,000 个词元，约 7,500 个英文单词，或超过上下文窗口的 5%–10%）：应使用分页、按搜索结果加载或分层浏览等方法，避免占用过多上下文。
>
> 选择取决于你的需求。内存方案最快，但更新技能需要重新部署；文件或远程存储则允许不改代码就动态管理技能。

## 渐进式披露与上下文工程 {#progressive-disclosure-and-context-engineering}

> [accordion] 与少样本提示等技术结合
>
> 渐进式披露本质上是一项**[上下文工程（context engineering）](https://docs.langchain.com/oss/python/langchain/context-engineering.md)技术**：你控制提供给智能体的信息，以及何时提供。本教程着重于加载数据库表结构，但同样的原则也适用于其他上下文。
>
> ### 与少样本提示结合 {#combining-with-few-shot-prompting}
>
> 对于生成 SQL 查询的场景，可以扩展渐进式披露，动态加载与用户问题匹配的**少样本示例（few-shot examples）**。
>
> **示例步骤：**
>
> 1. 用户问：“找出过去六个月没有下单的客户。”
> 2. 智能体加载 `sales_analytics` 的表结构，如本教程所示。
> 3. 智能体还通过语义搜索或标签查找加载两到三个相关查询示例，例如：
>    - 查找不活跃客户的查询。
>    - 按日期过滤的查询。
>    - 联接客户表和订单表的查询。
> 4. 智能体结合表结构信息和示例中的查询写法，生成 SQL。
>
> 将渐进式披露（按需加载表结构）与动态少样本提示（加载相关示例）结合起来，可以形成一种能扩展到大型知识库的上下文工程模式，同时让输出质量更好，也更有依据。

## 后续步骤 {#next-steps}

- 了解[中间件](https://docs.langchain.com/oss/python/langchain/middleware.md)，让智能体行为能随情境变化。
- 探索管理智能体上下文的[上下文工程](https://docs.langchain.com/oss/python/langchain/context-engineering.md)方法。
- 探索适用于顺序工作流的[交接模式](https://docs.langchain.com/oss/python/langchain/multi-agent/handoffs-customer-support.md)。
- 阅读用于并行任务分发的[子智能体模式](https://docs.langchain.com/oss/python/langchain/multi-agent/subagents-personal-assistant.md)。
- 参阅[多智能体模式](https://docs.langchain.com/oss/python/langchain/multi-agent.md)，了解使用专用智能体的其他方式。
- 使用 [LangSmith](https://smith.langchain.com?utm_source=docs\&utm_medium=cta\&utm_campaign=langsmith-signup\&utm_content=oss-langchain-multi-agent-skills-sql-assistant)调试及监控技能加载。

***

通过 MCP 将[这套文档接入](https://docs.langchain.com/use-these-docs.md)你使用的智能体，即可随时查询。

你也可以在 GitHub 上[编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/multi-agent/skills-sql-assistant.mdx)或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
