---
status: translated
---

# 集成测试（Integration testing）

> 用真实的 LLM API 测试 Agent：组织测试、管理密钥、处理偶发失败，并控制开销。

集成测试验证智能体（Agent）是否能与模型 API 和外部服务正常配合。[单元测试](/oss/python/langchain/test/unit-testing) 使用替代组件，而集成测试会发起真实网络请求，检查各组件能否协同、凭据是否有效，以及延迟是否可以接受。

大语言模型（LLM）的响应并不固定，集成测试因此需要采用有别于传统软件测试的策略。本指南介绍如何组织、编写和运行 Agent 的集成测试。如果是为 LangChain 本身贡献代码，请参阅[代码贡献指南的测试说明](/oss/python/contributing/code#running-tests)。

## 分开运行单元测试和集成测试 {#separate-unit-and-integration-tests}

集成测试速度较慢，还需要 API 凭据。将两类测试分开，每次修改都能先跑快速的单元测试，集成测试则留给持续集成（CI）或部署前的检查。

用 pytest 的 Marker（标记）标注集成测试：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest
from langchain.agents import create_agent
from langchain.messages import HumanMessage

@pytest.mark.integration
def test_agent_with_real_model():
    agent = create_agent("claude-sonnet-4-6", tools=[get_weather])
    result = agent.invoke({
        "messages": [HumanMessage(content="What's the weather in SF?")]
    })
    assert len(result["messages"]) > 1
```

配置 pytest 识别这一标记，并在默认运行时排除集成测试：

```ini pytest.ini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[pytest]
markers =
    integration: tests that call real LLM APIs
addopts = -m "not integration"
```

```toml pyproject.toml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[tool.pytest.ini_options]
markers = [
  "integration: tests that call real LLM APIs"
]
addopts = "-m 'not integration'"
```

需要时显式运行集成测试：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pytest -m integration
```

## 管理 API Key {#manage-api-keys}

集成测试需要真实的 API 凭据。从环境变量读取密钥，避免将它们写进源码或提交到版本库。

用 `conftest.py` 中的 Fixture（测试夹具）检查所需密钥是否已经配置：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import os
import pytest

@pytest.fixture(autouse=True)
def check_api_keys():
    if not os.environ.get("OPENAI_API_KEY"):
        pytest.skip("OPENAI_API_KEY not set")
```

在本地开发时，可把密钥存入 `.env`，然后用 [`python-dotenv`](https://pypi.org/project/python-dotenv/) 加载：

```bash .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
OPENAI_API_KEY=sk-...
```

```python conftest.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from dotenv import load_dotenv

load_dotenv()
```

> [!WARNING]
> 把 `.env` 加入 `.gitignore`，避免误提交凭据。CI 中通过平台的密钥管理功能注入，例如 GitHub Actions Secrets。

## 断言输出结构，而非具体内容 {#assert-on-structure-not-content}

LLM 每次运行的回答可能不同。不必逐字匹配输出，应该检查它的结构，例如消息类型、工具名称、参数结构和消息数量。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.messages import AIMessage, HumanMessage

def test_agent_calls_weather_tool():
    agent = create_agent("claude-sonnet-4-6", tools=[get_weather])
    result = agent.invoke({
        "messages": [HumanMessage(content="What's the weather in SF?")]
    })

    messages = result["messages"]
    tool_calls = [
        tc
        for msg in messages
        if hasattr(msg, "tool_calls")
        for tc in (msg.tool_calls or [])
    ]

    assert any(tc["name"] == "get_weather" for tc in tool_calls)
    assert isinstance(messages[-1], AIMessage)
    assert len(messages[-1].content) > 0
```

> [!TIP]
> 需要更严格地验证执行轨迹（Trajectory）时，可使用 [AgentEvals](/oss/python/langchain/test/evals)。它支持 `unordered`、`superset` 等允许一定差异的匹配模式。

## 降低成本和延迟 {#reduce-cost-and-latency}

调用 LLM API 的集成测试会实际产生费用。以下做法可以控制测试时间和成本：

- **选较小的模型：** 如果只检查工具调用和输出结构，可用 `gemini-3.1-flash-lite` 或同类模型。
- **限制输出 Token 数：** 限制聊天模型的响应长度，避免生成过长的输出。
- **缩小测试范围：** 一条测试只验证一种行为。一次模型调用就能验证时，无需用连着多次调用的端到端流程。
- **按需运行：** 按[前文](#separate-unit-and-integration-tests)分开配置，在 CI 或部署前才运行集成测试，不必每次保存文件都跑。

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from langchain.agents import create_agent
from langchain.chat_models import init_chat_model

model = init_chat_model("google_genai:gemini-3.1-flash-lite", max_tokens=256)

agent = create_agent(model, tools=[get_weather])
```

## 录制和回放 HTTP 请求 {#record-and-replay-http-calls}

对于 CI 中经常运行的测试，可以在首次运行时录下 HTTP 交互，后续直接回放录制结果，不再实际调用 API。首轮录制后，就不再产生这些请求的费用和延迟。

[`vcrpy`](https://pypi.org/project/vcrpy/1.5.2/) 把 HTTP 请求与响应一并记录到 YAML 文件（Cassette）中。[`pytest-recording`](https://pypi.org/project/pytest-recording/) 插件将这一工具与 pytest 集成。

在 `conftest.py` 中配置敏感信息过滤，避免录制文件包含凭据：

```py conftest.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest

@pytest.fixture(scope="session")
def vcr_config():
    return {
        "filter_headers": [
            ("authorization", "XXXX"),
            ("x-api-key", "XXXX"),
        ],
        "filter_query_parameters": [
            ("api_key", "XXXX"),
            ("key", "XXXX"),
        ],
    }
```

在项目中配置 `vcr` 标记：

```ini pytest.ini theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[pytest]
markers =
    vcr: record/replay HTTP via VCR
addopts = --record-mode=once
```

```toml pyproject.toml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[tool.pytest.ini_options]
markers = [
  "vcr: record/replay HTTP via VCR"
]
addopts = "--record-mode=once"
```

> [!NOTE]
> `--record-mode=once` 会在首次运行时录制 HTTP 交互，此后只回放已记录的响应。

给测试加上 `vcr` 标记：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import pytest
from langchain.agents import create_agent
from langchain.messages import HumanMessage

@pytest.mark.vcr()
def test_agent_trajectory():
    agent = create_agent("claude-sonnet-4-6", tools=[get_weather])
    result = agent.invoke({
        "messages": [HumanMessage(content="What's the weather in SF?")]
    })
    assert any(
        tc["name"] == "get_weather"
        for msg in result["messages"]
        if hasattr(msg, "tool_calls")
        for tc in (msg.tool_calls or [])
    )
```

首次运行会发起真实网络请求，在 `tests/cassettes/` 下生成录制文件，后续运行则回放这些响应。

> [!WARNING]
> 修改提示词、添加工具或改变预期执行轨迹后，原有录制文件会过期，现有测试也会失败。请删除对应的录制文件并重新运行测试，录下新的交互。

## 下一步（Next steps） {#next-steps}

参阅 [Evals（评估）](/oss/python/langchain/test/evals)，了解如何用确定性匹配或 LLM-as-a-judge（模型评判）来评估智能体的执行轨迹。

如需让 Agent 实时查询文档，可以通过 MCP [连接这些文档](https://docs.langchain.com/use-these-docs)。也可以[在 GitHub 上编辑原文](https://github.com/langchain-ai/docs/edit/main/src/oss/langchain/test/integration-testing.mdx)或[报告问题](https://github.com/langchain-ai/docs/issues/new/choose)。
