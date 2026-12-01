---
status: translated
---

# 智能体评估（Agent Evals）

> 通过 AgentEvals 和 LangSmith，用确定性匹配或 LLM-as-a-judge（模型评判）来评估智能体的执行轨迹。

评估（Evals）通过检查智能体的执行轨迹（Trajectory）来衡量其表现。轨迹就是智能体产生的消息与工具调用序列。[集成测试](/oss/python/langchain/test/integration-testing) 验证基本功能是否正确；评估则根据参考答案或评分标准判断智能体的行为，适合在修改提示词、工具或模型后检查表现是否退步。

评估器（Evaluator）是一个函数，接收智能体输出，也可以接收参考输出，然后返回评分：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
def evaluator(*, outputs: dict, reference_outputs: dict):
    output_messages = outputs["messages"]
    reference_messages = reference_outputs["messages"]
    score = compare_messages(output_messages, reference_messages)
    return {"key": "evaluator_score", "score": score}
```

[`agentevals`](https://github.com/langchain-ai/agentevals) 提供现成的智能体轨迹评估器。可选择**轨迹匹配**（确定性比较）或**模型评判**（定性评估）：

| 方法 | 适用场景 |
| - | - |
| [轨迹匹配（Trajectory match）](#trajectory-match-evaluator) | 已知预期的工具调用，希望快速、确定地检查，不产生模型费用 |
| [模型评判（LLM-as-judge）](#llm-as-judge-evaluator) | 没有严格的参考轨迹，希望评估整体质量和推理 |

## 安装 AgentEvals {#install-agentevals}

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U agentevals
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add agentevals
```

也可以直接克隆 [AgentEvals 仓库](https://github.com/langchain-ai/agentevals)。

## 轨迹匹配评估器（Trajectory match evaluator） {#trajectory-match-evaluator}

AgentEvals 提供 `create_trajectory_match_evaluator` 来比较实际轨迹与参考轨迹。可以选择以下四种匹配模式：

| 模式 | 匹配规则 | 适用场景 |
| - | - | - |
| `strict` | 消息结构、工具调用及其顺序完全一致；消息正文可以不同 | 验证顺序，例如授权前必须先查询政策 |
| `unordered` | 消息结构和工具调用与参考一致，但工具调用顺序不限 | 验证无需固定顺序的信息检索 |
| `subset` | 只允许调用参考轨迹中的工具，不得额外调用 | 确保智能体没有超出预期范围 |
| `superset` | 至少调用参考轨迹中的工具，允许额外调用 | 验证必需操作是否全部执行 |

以下示例共用一个配有 `get_weather` 工具的智能体：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.tools import tool
from langchain.messages import HumanMessage, AIMessage, ToolMessage
from agentevals.trajectory.match import create_trajectory_match_evaluator


@tool
def get_weather(city: str):
    """Get weather information for a city."""
    return f"It's 75 degrees and sunny in {city}."

agent = create_agent("claude-sonnet-4-6", tools=[get_weather])
```

> [accordion] 严格匹配（Strict match）
>
> `strict` 要求消息结构和工具调用及顺序一致，但消息正文可以不同。需要强制某个操作顺序时可使用它，例如要求先查政策再授权。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> evaluator = create_trajectory_match_evaluator(  # [!code highlight]
>     trajectory_match_mode="strict",  # [!code highlight]
> )  # [!code highlight]
>
> def test_weather_tool_called_strict():
>     result = agent.invoke({
>         "messages": [HumanMessage(content="What's the weather in San Francisco?")]
>     })
>
>     reference_trajectory = [
>         HumanMessage(content="What's the weather in San Francisco?"),
>         AIMessage(content="", tool_calls=[
>             {"id": "call_1", "name": "get_weather", "args": {"city": "San Francisco"}}
>         ]),
>         ToolMessage(content="It's 75 degrees and sunny in San Francisco.", tool_call_id="call_1"),
>         AIMessage(content="The weather in San Francisco is 75 degrees and sunny."),
>     ]
>
>     evaluation = evaluator(
>         outputs=result["messages"],
>         reference_outputs=reference_trajectory
>     )
>     # {
>     #     'key': 'trajectory_strict_match',
>     #     'score': True,
>     #     'comment': None,
>     # }
>     assert evaluation["score"] is True
> ```

> [accordion] 无序匹配（Unordered match）
>
> `unordered` 要求工具调用相同，但不限制顺序。比如智能体分别调用工具查天气和当地活动，只要都查到，就不必关心先后顺序。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> @tool
> def get_events(city: str):
>     """Get events happening in a city."""
>     return f"Concert at the park in {city} tonight."
>
> agent = create_agent("claude-sonnet-4-6", tools=[get_weather, get_events])
>
> evaluator = create_trajectory_match_evaluator(  # [!code highlight]
>     trajectory_match_mode="unordered",  # [!code highlight]
> )  # [!code highlight]
>
> def test_multiple_tools_any_order():
>     result = agent.invoke({
>         "messages": [HumanMessage(content="What's happening in SF today?")]
>     })
>
>     reference_trajectory = [
>         HumanMessage(content="What's happening in SF today?"),
>         AIMessage(content="", tool_calls=[
>             {"id": "call_1", "name": "get_events", "args": {"city": "SF"}},
>             {"id": "call_2", "name": "get_weather", "args": {"city": "SF"}},
>         ]),
>         ToolMessage(content="Concert at the park in SF tonight.", tool_call_id="call_1"),
>         ToolMessage(content="It's 75 degrees and sunny in SF.", tool_call_id="call_2"),
>         AIMessage(content="Today in SF: 75 degrees and sunny with a concert at the park tonight."),
>     ]
>
>     evaluation = evaluator(
>         outputs=result["messages"],
>         reference_outputs=reference_trajectory,
>     )
>     assert evaluation["score"] is True
> ```

> [accordion] 子集和超集匹配（Subset and superset match）
>
> `superset`（超集）和 `subset`（子集）用于部分匹配。前者检查智能体是否至少调用了参考轨迹中的工具，允许额外调用；后者检查实际调用是否都包含在参考轨迹中，不允许额外调用。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> @tool
> def get_detailed_forecast(city: str):
>     """Get detailed weather forecast for a city."""
>     return f"Detailed forecast for {city}: sunny all week."
>
> agent = create_agent("claude-sonnet-4-6", tools=[get_weather, get_detailed_forecast])
>
> evaluator = create_trajectory_match_evaluator(  # [!code highlight]
>     trajectory_match_mode="superset",  # [!code highlight]
> )  # [!code highlight]
>
> def test_agent_calls_required_tools_plus_extra():
>     result = agent.invoke({
>         "messages": [HumanMessage(content="What's the weather in Boston?")]
>     })
>
>     # Reference only requires get_weather, but agent may call additional tools
>     reference_trajectory = [
>         HumanMessage(content="What's the weather in Boston?"),
>         AIMessage(content="", tool_calls=[
>             {"id": "call_1", "name": "get_weather", "args": {"city": "Boston"}},
>         ]),
>         ToolMessage(content="It's 75 degrees and sunny in Boston.", tool_call_id="call_1"),
>         AIMessage(content="The weather in Boston is 75 degrees and sunny."),
>     ]
>
>     evaluation = evaluator(
>         outputs=result["messages"],
>         reference_outputs=reference_trajectory,
>     )
>     assert evaluation["score"] is True
> ```

> [!NOTE]
>
> 可通过 `tool_args_match_mode` 或 `tool_args_match_overrides` 自定义实际轨迹与参考轨迹中工具调用的判等规则。默认情况下，只有工具与参数都一致的调用才算相同。详见[工具参数匹配模式](https://github.com/langchain-ai/agentevals?tab=readme-ov-file#tool-args-match-modes)。

## 模型评判（LLM-as-judge） {#llm-as-judge-evaluator}

通过 `create_trajectory_llm_as_judge`，可以让 LLM 评估智能体的执行路径。与轨迹匹配不同，它不要求提供参考轨迹；如果有，也可以传入。

> [accordion] 不提供参考轨迹
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from agentevals.trajectory.llm import create_trajectory_llm_as_judge, TRAJECTORY_ACCURACY_PROMPT
>
> evaluator = create_trajectory_llm_as_judge(  # [!code highlight]
>     model="openai:gpt-5.4-mini",  # [!code highlight]
>     prompt=TRAJECTORY_ACCURACY_PROMPT,  # [!code highlight]
> )  # [!code highlight]
>
> def test_trajectory_quality():
>     result = agent.invoke({
>         "messages": [HumanMessage(content="What's the weather in Seattle?")]
>     })
>
>     evaluation = evaluator(
>         outputs=result["messages"],
>     )
>     assert evaluation["score"] is True
> ```

> [accordion] 提供参考轨迹
>
> 已有参考轨迹时，使用预置提示词 `TRAJECTORY_ACCURACY_PROMPT_WITH_REFERENCE`：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from agentevals.trajectory.llm import create_trajectory_llm_as_judge, TRAJECTORY_ACCURACY_PROMPT_WITH_REFERENCE
>
> evaluator = create_trajectory_llm_as_judge(
>     model="openai:gpt-5.4-mini",
>     prompt=TRAJECTORY_ACCURACY_PROMPT_WITH_REFERENCE,
> )
> evaluation = evaluator(
>     outputs=result["messages"],
>     reference_outputs=reference_trajectory,
> )
> ```

> [!NOTE]
>
> 如需进一步配置 LLM 如何评估轨迹，请参阅[仓库中的说明](https://github.com/langchain-ai/agentevals?tab=readme-ov-file#trajectory-llm-as-judge)。

### 异步支持（Async support） {#async-support}

所有 `agentevals` 评估器都支持 Python 的 asyncio。异步版本的函数名在 `create_` 之后加上 `async_`。

> [accordion] 异步评判与评估器示例
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from agentevals.trajectory.llm import create_async_trajectory_llm_as_judge, TRAJECTORY_ACCURACY_PROMPT
> from agentevals.trajectory.match import create_async_trajectory_match_evaluator
>
> async_judge = create_async_trajectory_llm_as_judge(
>     model="openai:gpt-5.4-mini",
>     prompt=TRAJECTORY_ACCURACY_PROMPT,
> )
>
> async_evaluator = create_async_trajectory_match_evaluator(
>     trajectory_match_mode="strict",
> )
>
> async def test_async_evaluation():
>     result = await agent.ainvoke({
>         "messages": [HumanMessage(content="What's the weather?")]
>     })
>
>     evaluation = await async_judge(outputs=result["messages"])
>     assert evaluation["score"] is True
> ```

## 在 LangSmith 中运行评估 {#run-evals-in-langsmith}

希望持续跟踪实验时，可将评估结果记录到 [LangSmith](https://smith.langchain.com?utm_source=docs&utm_medium=cta&utm_campaign=langsmith-signup&utm_content=oss-langchain-test-evals)。首先设置所需的环境变量：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
export LANGSMITH_API_KEY="your_langsmith_api_key"
export LANGSMITH_TRACING="true"
```

LangSmith 支持两种主要方式运行评估：[集成 pytest](https://docs.langchain.com/langsmith/pytest) 或调用 `evaluate` 函数。

> [accordion] 使用 pytest 集成
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import pytest
> from langsmith import testing as t
> from agentevals.trajectory.llm import create_trajectory_llm_as_judge, TRAJECTORY_ACCURACY_PROMPT
>
> trajectory_evaluator = create_trajectory_llm_as_judge(
>     model="openai:gpt-5.4-mini",
>     prompt=TRAJECTORY_ACCURACY_PROMPT,
> )
>
> @pytest.mark.langsmith
> def test_trajectory_accuracy():
>     result = agent.invoke({
>         "messages": [HumanMessage(content="What's the weather in SF?")]
>     })
>
>     reference_trajectory = [
>         HumanMessage(content="What's the weather in SF?"),
>         AIMessage(content="", tool_calls=[
>             {"id": "call_1", "name": "get_weather", "args": {"city": "SF"}},
>         ]),
>         ToolMessage(content="It's 75 degrees and sunny in SF.", tool_call_id="call_1"),
>         AIMessage(content="The weather in SF is 75 degrees and sunny."),
>     ]
>
>     t.log_inputs({})
>     t.log_outputs({"messages": result["messages"]})
>     t.log_reference_outputs({"messages": reference_trajectory})
>
>     trajectory_evaluator(
>         outputs=result["messages"],
>         reference_outputs=reference_trajectory
>     )
> ```
>
> 用 pytest 运行评估：
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pytest test_trajectory.py --langsmith-output
> ```

> [accordion] 使用 evaluate 函数
>
> 创建 [LangSmith 数据集](https://docs.langchain.com/langsmith/manage-datasets)并调用 `evaluate`。数据集需要符合以下结构：
>
> * **input**: `{"messages": [...]}` 调用智能体时传入的消息。
> * **output**: `{"messages": [...]}` 智能体输出中预期的消息历史。评估轨迹时，可以选择只保留助手消息。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from langsmith import Client
> from agentevals.trajectory.llm import create_trajectory_llm_as_judge, TRAJECTORY_ACCURACY_PROMPT
>
> client = Client()
>
> trajectory_evaluator = create_trajectory_llm_as_judge(
>     model="openai:gpt-5.4-mini",
>     prompt=TRAJECTORY_ACCURACY_PROMPT,
> )
>
> def run_agent(inputs):
>     return agent.invoke(inputs)["messages"]
>
> experiment_results = client.evaluate(
>     run_agent,
>     data="your_dataset_name",
>     evaluators=[trajectory_evaluator]
> )
> ```

> [!TIP]
>
> 有关如何评估智能体的更多内容，参阅 [LangSmith 文档](https://docs.langchain.com/langsmith/pytest)。

***

如需让智能体实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。

[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/test/evals.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
