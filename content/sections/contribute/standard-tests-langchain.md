---
title: Using standard tests
titleZh: 使用标准测试
source: https://docs.langchain.com/oss/python/contributing/standard-tests-langchain
status: translated
descriptionZh: 为不同类型的 LangChain 集成添加并运行标准测试。
---

# 使用标准测试

**标准测试帮助确认集成按预期运行。**

不论自定义类是自己使用，还是随 LangChain 集成发布，都应添加测试来确认其行为。LangChain 为每种集成提供一套较完整的[标准测试](https://pypi.org/project/langchain-tests/)。本指南介绍怎样为各类型集成接入这套测试。

## 准备工作 {#setup}

先安装所需依赖：

<CardGroup cols={2}>
<Card title="langchain-core" href="https://github.com/langchain-ai/langchain/tree/master/libs/core#readme">
定义实现自定义组件时要导入的接口。
</Card>
<Card title="langchain-tests" href="https://github.com/langchain-ai/langchain/tree/master/libs/standard-tests#readme" rich>
提供标准测试及运行它们所需的 `pytest` 插件。
</Card>
</CardGroup>

> [!WARNING]
>
> 新版本的 `langchain-tests` 可能添加测试，导致 CI/CD 流水线失败。建议将依赖固定到[最新版本](https://pypi.org/project/langchain-tests/#history)，避免意外变化。

```bash pip theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
pip install -U langchain-core
pip install -U langchain-tests
```

```bash uv theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
uv add langchain-core
uv add langchain-tests
```

`langchain-tests` 软件包有两个命名空间：

> [accordion] 单元测试
>
> **位置**：`langchain_tests.unit_tests`
>
> 单独测试组件，不访问外部服务。
>
> [查看 API 参考](https://reference.langchain.com/python/langchain-tests/unit_tests)

> [accordion] 集成测试
>
> **位置**：`langchain_tests.integration_tests`
>
> 在可以访问外部服务的情况下测试组件，尤其是该组件所要连接的服务。
>
> [查看 API 参考](https://reference.langchain.com/python/langchain-tests/integration_tests)

两类测试都以类的形式实现，使用 [`pytest`](https://docs.pytest.org/en/stable/) 运行。

## 实现标准测试 {#implementing-standard-tests}

根据集成的类型，需要实现单元测试、集成测试，或者两者都实现。

继承该类型的标准测试套件，即可获得完整测试集。要成功跑完这套测试，模型支持被测试的能力时，对应测试应当通过；不支持时应当跳过。

不同集成支持的功能不同。为避免误报，LangChain 提供的大多数标准测试都**需要显式启用**。因此应覆盖相关属性，注明集成支持的功能。见下面的示例：

```python tests/integration_tests/test_standard.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Indicate that a chat model supports image inputs

class TestChatParrotLinkStandard(ChatModelIntegrationTests):
    # ... other required properties

    @property
    def supports_image_inputs(self) -> bool:
        return True  # (The default is False)
```

> [!NOTE]
>
> 请把测试放在软件包根目录下的这些子目录：
>
> - 单元测试：`tests/unit_tests`
> - 集成测试：`tests/integration_tests`

完整的可配置能力清单及其默认值见[标准测试 API 参考](https://reference.langchain.com/python/langchain-tests)。

下面是常用集成的标准测试示例：

> [tab] 单元测试
>
> <CardGroup cols={3}>
> <Card title="ChatOpenAI" href="https://github.com/langchain-ai/langchain/blob/master/libs/partners/openai/tests/unit_tests/chat_models/test_base_standard.py">
> 单元测试
> </Card>
> <Card title="ChatAnthropic" href="https://github.com/langchain-ai/langchain/blob/master/libs/partners/anthropic/tests/unit_tests/test_standard.py">
> 单元测试
> </Card>
> <Card title="ChatGenAI" href="https://github.com/langchain-ai/langchain-google/blob/main/libs/genai/tests/unit_tests/test_standard.py">
> 单元测试
> </Card>
> </CardGroup>

> [tab] 集成测试
>
> <CardGroup cols={3}>
> <Card title="ChatOpenAI" href="https://github.com/langchain-ai/langchain/blob/master/libs/partners/openai/tests/integration_tests/chat_models/test_base_standard.py">
> 集成测试
> </Card>
> <Card title="ChatAnthropic" href="https://github.com/langchain-ai/langchain/blob/master/libs/partners/anthropic/tests/integration_tests/test_standard.py">
> 集成测试
> </Card>
> <Card title="ChatGenAI" href="https://github.com/langchain-ai/langchain-google/blob/main/libs/genai/tests/integration_tests/test_standard.py">
> 集成测试
> </Card>
> </CardGroup>

> [tab] 沙箱集成测试
>
> 确保集成通过标准测试套件，可以参考 [Daytona 集成](https://github.com/langchain-ai/deepagents/blob/main/libs/partners/daytona/tests/integration_tests/test_integration.py)。
>
> <Card title="Daytona" href="https://github.com/langchain-ai/deepagents/blob/main/libs/partners/daytona/tests/integration_tests/test_integration.py">
> 沙箱集成测试
> </Card>

## 沙箱集成 {#sandbox-integrations}

Deep Agents 的沙箱集成使用 `langchain_tests.integration_tests` 中的 `SandboxIntegrationTests`。创建它的子类，并提供一个产出 `SandboxBackendProtocol` 实例的 `sandbox` fixture。[Daytona 集成测试](https://github.com/langchain-ai/deepagents/blob/main/libs/partners/daytona/tests/integration_tests/test_integration.py)可作为参考实现。发布指南见[贡献沙箱集成](/oss/python/contributing/integrations-langchain)。

***

## 运行测试 {#running-tests}

如果从模板创建集成，其中的 `Makefile` 已提供运行单元测试和集成测试的目标：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
make test
make integration_test
```

否则，只要遵循建议的目录结构，即可按以下方式运行测试：

```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# Run all tests
uv run --group test pytest tests/unit_tests/
uv run --group test --group test_integration pytest -n auto tests/integration_tests/

# For certain unit tests, you may need to set certain flags and environment variables:
TIKTOKEN_CACHE_DIR=tiktoken_cache uv run --group test pytest --disable-socket --allow-unix-socket tests/unit_tests/

# Run a specific test file
uv run --group test pytest tests/integration_tests/test_chat_models.py

# Run a specific test function in a file
uv run --group test pytest tests/integration_tests/test_chat_models.py::test_chat_completions

# Run a specific test function within a class
uv run --group test pytest tests/integration_tests/test_chat_models.py::TestChatParrotLinkIntegration::test_chat_completions
```

## 排查问题 {#troubleshooting}

参阅[标准测试 API 参考](https://reference.langchain.com/python/langchain-tests)，查看可用测试套件、各套件包含的测试以及常见问题的解决方法。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/contributing/standard-tests-langchain.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
