---
title: "Open agent spec integrations"
titleZh: "Open Agent Specification 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/open_agent_spec"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Open Agent Specification。"
---

# Open Agent Specification 集成

本页介绍 LangChain 与 [Open Agent Specification](https://oracle.github.io/agent-spec) 的所有集成。

Open Agent Spec 是 Oracle 提供的独立于框架的声明式语言，用于定义智能体系统。可以使用可移植的 JSON 或 YAML 格式定义智能体和工作流，并在不同运行时执行。

## 安装与配置 {#installation-and-setup}

请参阅[安装指南](https://oracle.github.io/agent-spec/installation.html)，安装 `pyagentspec`。

接着可以安装可选依赖项，以使用 LangGraph 适配器：
```bash
pip install "pyagentspec[langgraph]"
```

## LangGraph 适配器 {#langgraph-adapter}
**LangGraph 适配器**让你可以使用 LangGraph 实例化并运行 Open Agent Spec 配置。
`AgentSpecLoader` 类负责加载采用 JSON 或 YAML 格式的 Agent Spec 配置，并在 LangGraph 环境中将其创建为可运行的智能体。它还支持将配置里声明的工具映射到相应的 Python 函数。

以下示例创建一个简单的 Agent Spec 智能体，并将其转换为 LangGraph 助手。
先创建 Agent Spec 智能体：

```python
# Create an Agent Spec agent
from pyagentspec.agent import Agent
from pyagentspec.llms.openaicompatibleconfig import OpenAiCompatibleConfig
from pyagentspec.property import FloatProperty
from pyagentspec.tools import ServerTool

subtraction_tool = ServerTool(
    name="subtraction-tool",
    description="subtract two numbers together",
    inputs=[FloatProperty(title="a"), FloatProperty(title="b")],
    outputs=[FloatProperty(title="difference")],
)

agentspec_llm_config = OpenAiCompatibleConfig(
    name="llama-3.3-70b-instruct",
    model_id="/storage/models/Llama-3.3-70B-Instruct",
    url="url.to.my.llm",
)

agentspec_agent = Agent(
    name="agentspec_tools_test",
    description="agentspec_tools_test",
    llm_config=agentspec_llm_config,
    system_prompt="Perform subtraction with the given tool.",
    tools=[subtraction_tool],
)
```

随后可以将智能体导出为 JSON：
```python
# Export the Agent Spec configuration
from pyagentspec.serialization import AgentSpecSerializer

agentspec_config = AgentSpecSerializer().to_json(agentspec_agent)
```

再用 `AgentSpecLoader` 将其转换为 LangGraph 助手。
这个例子还演示了如何映射工具并运行一段对话。

```python
# Load and run the Agent Spec configuration with LangGraph
from pyagentspec.adapters.langgraph import AgentSpecLoader

def subtract(a: float, b: float) -> float:
    return a - b

async def main():
    loader = AgentSpecLoader(tool_registry={"subtraction-tool": subtract})
    assistant = loader.load_json(agentspec_config)

    while True:
        user_input = input("USER >> ")
        if user_input == "exit":
            break
        result = await assistant.ainvoke(
            input={"messages": [{"role": "user", "content": user_input}]},
        )
        print(f"AGENT >> {result['messages'][-1].content}")
```
