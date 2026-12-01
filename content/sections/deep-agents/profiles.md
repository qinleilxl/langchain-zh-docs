---
title: "Profiles"
titleZh: "配置档"
source: "https://docs.langchain.com/oss/python/deepagents/profiles"
descriptionZh: "将提供商或模型的默认设置封装为配置档，Deep Agents 选用模型时会自动应用相应设置。"
status: "translated"
---

> **文档索引**
> 完整文档索引：[llms.txt](https://docs.langchain.com/llms.txt)。
> 开始阅读前，可用该索引查找所有可用页面。

# 配置档

> 将提供商或模型的默认设置封装为配置档，Deep Agents 选用模型时会自动应用相应设置。

**运行框架配置档**（harness profile）用于针对特定模型或提供商定制 Deep Agents 的运行框架。你可以调整系统提示词和工具说明，排除工具或中间件，添加中间件，以及配置通用子智能体。选择匹配的模型时，Deep Agents 会自动应用这些设置，无需修改创建智能体的代码。

**提供商配置档**定义创建模型时的默认设置，例如温度和超时。这些设置不改变运行框架。大多数调用方无需使用提供商配置档。若你要为一项集成提供共用的默认值、验证凭据，或在运行时计算配置，它会很有用。

## 运行框架配置档 {#harness-profiles}

Deep Agents 提供**内置的运行框架配置档**，包含特定提供商和模型的默认设置。

使用 `HarnessProfile` 定义 `create_deep_agent` 在构建聊天模型后应用的设置：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import (
    GeneralPurposeSubagentProfile,
    HarnessProfile,
    register_harness_profile,
)

register_harness_profile(
    "openai:gpt-6-astra",
    HarnessProfile(
        system_prompt_suffix="Respond in under 100 words.",
        excluded_tools={"execute"},
        excluded_middleware={"SummarizationMiddleware"},
        general_purpose_subagent=GeneralPurposeSubagentProfile(enabled=False),
    ),
)
```

**base\_system\_prompt** `string`

设置配置档的基本指令。对于主智能体，这些指令排在调用方的系统指令之后，默认不添加基本指令。对于声明式子智能体，它会替换编写该子智能体时指定的系统提示词。

**system\_prompt\_suffix** `string`

在调用方的指令和配置档的基本指令之后追加文本。适用于主智能体、声明式子智能体，以及自动添加的通用子智能体。

**tool\_description\_overrides** `Mapping[str, str]`

按工具名称覆盖各个工具的说明。

**excluded\_tools** `frozenset[str]`

从工具集中移除运行框架中的特定工具。按工具名称（字符串）匹配，在工具注入后应用，因此既能排除用户提供的工具，也能排除框架中间件添加的工具。完整示例见[运行时不使用默认文件系统工具](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)。

**excluded\_middleware** `frozenset[type[AgentMiddleware] | str]`

从 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)中移除指定的中间件类。接受中间件类或字符串名称。

**extra\_middleware** `Sequence[AgentMiddleware] | Callable[[], Sequence[AgentMiddleware]]`

向此配置档适用的每个栈追加中间件。内置中间件的顺序见 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#full-stack)。

**general\_purpose\_subagent** `GeneralPurposeSubagentProfile`

禁用或重命名通用子智能体，或修改其提示词。如果同时设置此字段的 `system_prompt` 和 `base_system_prompt`，通用子智能体专用提示词优先，见[通用子智能体提示词](https://docs.langchain.com/oss/python/deepagents/customization.md#general-purpose-subagent-prompt)。

> [!NOTE]
>
> 无论选用哪种模型，调用方提供的 `system_prompt=` 总是位于组装后提示词的开头，`system_prompt_suffix` 总是位于末尾。子智能体也遵循同样的叠加规则：每个子智能体都会针对自身模型重新查找和合并配置档。自定义指令和子智能体提示词的行为见[系统提示词](https://docs.langchain.com/oss/python/deepagents/customization.md#system-prompt)。

> [!WARNING]
>
> 若要运行智能体而不提供 `task` 工具，请参阅[在不使用子智能体的情况下运行](https://docs.langchain.com/oss/python/deepagents/subagents.md#running-without-subagents)：设置 `general_purpose_subagent=GeneralPurposeSubagentProfile(enabled=False)`，且不通过 `subagents=` 传入同步子智能体。`SubAgentMiddleware`（以及 `task` 工具）仅在至少存在一个同步子智能体时挂载。因此，这种配置会省略它们，不影响异步子智能体。
>
> 如果在 `excluded_middleware` 中列出 `FilesystemMiddleware`、`SubAgentMiddleware` 或内部权限中间件，会抛出 `ValueError`，因为它们是 [Deep Agents 中间件栈](https://docs.langchain.com/oss/python/deepagents/customization.md#deep-agents-stack)的必要基础组件。要保留中间件但不向模型公开它们的工具，请改用 `excluded_tools`。参阅[运行时不使用默认文件系统工具](https://docs.langchain.com/oss/python/deepagents/overview.md#virtual-filesystem-access)。

`excluded_middleware` 接受两种条目形式：

* 中间件*类*（按确切类型匹配），或者与 `AgentMiddleware.name` 匹配的普通字符串。内置类和公开别名（如 `"SummarizationMiddleware"`）应使用普通字符串。
* `module:Class` 形式的导入引用（例如 `"my_pkg.middleware:TelemetryMiddleware"`），可从配置文件精确指定中间件类。导入引用按需解析，且加载时会导入 Python 代码，因此只应在可信的本地配置中使用。

创建智能体前请先注册配置档。可以传入模型字符串，也可以传入自己构建的模型对象，示例见[配置模型参数](https://docs.langchain.com/oss/python/deepagents/models.md#configure-model-parameters)。两种方式都会应用运行框架配置档。

提供商配置档仅在你传入字符串时为模型构建提供设置。

> [accordion] 对预配置模型实例的查找顺序
>
> 传入模型对象时，运行框架根据该对象报告的提供商和标识符来查找配置档。
>
> 1. 精确匹配 `provider:identifier`。
> 2. 只匹配标识符（仅当标识符已经包含 `:` 时）。
> 3. 使用所报告提供商的默认值；如果提供商未知，则使用标识符前缀对应的默认值。
>
> 前两种精确匹配均优先于提供商默认值。

## 注册键 {#registration-keys}

注册配置档时可使用以下键：

* **提供商级**：只写提供商名称，例如 `"openai"`，会应用于该提供商的所有模型。
* **模型级**：使用完整的 `provider:model` 键，例如 `"openai:gpt-6-astra"`，仅应用于该特定模型。

若同时存在提供商级与模型级配置档，查找时会将两者合并。模型级配置档未设置的字段继承提供商级的值，显式指定的值则优先。

只有第一个冒号用来分隔提供商和模型标识符。对于假设的键 `my_provider:my-model:tag`，提供商为 `my_provider`，完整模型标识符为 `my-model:tag`。后续的冒号都属于模型标识符。

例如，为某个假设的提供商的所有模型排除一种工具，然后为某个模型定制提示词后缀：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import HarnessProfile, register_harness_profile

# Set defaults for a hypothetical provider.
register_harness_profile(
    "my_provider",
    HarnessProfile(
        excluded_tools=frozenset({"execute"}),
        system_prompt_suffix="Respond in under 500 words.",
    ),
)

# Override the prompt suffix for one model; inherit the excluded tool.
register_harness_profile(
    "my_provider:my-model:tag",
    HarnessProfile(system_prompt_suffix="Respond in under 100 words."),
)
```

使用模型专属配置档的智能体会排除 `execute`，并获得 100 词的提示词后缀。`my_provider` 的其他模型会排除 `execute`，并获得 500 词的提示词后缀。

在同一个键下重新注册时，新配置档会叠加在旧配置档上，而不会整体替换。也可以用内置配置档的键注册自定义修改。各字段的具体规则见[合并规则](#merge-semantics)。

沿用上例，为同一个模型再排除一种工具：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
register_harness_profile(
    "my_provider:my-model:tag",
    HarnessProfile(excluded_tools=frozenset({"grep"})),
)
```

之后使用该模型创建的智能体会排除 `execute` 和 `grep`，保留 100 词的提示词后缀。其他模型仍使用提供商的默认值。

> [!NOTE]
>
> 没有匹配所有提供商的通配键。若要在各处应用相同的覆盖设置，例如无论选择哪个模型都移除 `SummarizationMiddleware`，请在你使用的每个提供商键下分别注册。配置档用于随所选模型而变化的调整。不受模型选择影响的全局调整应放在调用 `create_deep_agent` 的位置。

## 合并规则 {#merge-semantics}

| 字段 | 合并行为 |
| - | - |
| `base_system_prompt`、`system_prompt_suffix` | 设置了新值时以新值为准，否则沿用原值。 |
| `tool_description_overrides` | 按键合并映射；键相同时以新值为准。 |
| `excluded_tools`、`excluded_middleware` | 取集合的并集。 |
| `extra_middleware` | 按具体类型合并。新实例在原位替换同类型实例，首次出现的类型追加到末尾。 |
| `general_purpose_subagent` | 按字段合并。未指定的字段沿用原值。 |
| `init_kwargs`（提供商） | 按键合并字典；键相同时以新值为准。 |
| `pre_init`（提供商） | 串联可调用对象，先运行原对象，再运行新对象。 |
| `init_kwargs_factory`（提供商） | 串联工厂函数；每次构建模型时，合并各工厂函数的输出。 |

## 提供商配置档 {#provider-profiles}

将 `provider:model` 字符串传给 `create_deep_agent` 时，`ProviderProfile` 会为构建模型提供设置。以下以一个假设的提供商为例：先为它的所有模型设定默认值，再覆盖单个模型的温度：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import ProviderProfile, register_provider_profile

register_provider_profile(
    "my_provider",
    ProviderProfile(init_kwargs={"temperature": 0.7, "timeout": 30}),
)
register_provider_profile(
    "my_provider:my-model:tag",
    ProviderProfile(init_kwargs={"temperature": 0}),
)
```

构建 `my_provider:my-model:tag` 时会使用 `temperature=0`，并继承 `timeout=30`。`my_provider` 的其他模型使用 `temperature=0.7` 和 `timeout=30`。

要提高该模型的超时时长，可在同一个键下再次注册：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
register_provider_profile(
    "my_provider:my-model:tag",
    ProviderProfile(init_kwargs={"timeout": 60}),
)
```

之后构建此模型时会使用 `temperature=0` 和 `timeout=60`。这些注册不会修改已有的模型对象。

**init\_kwargs** `Mapping[str, Any]`

传给 `init_chat_model` 的静态初始化参数。

**pre\_init** `Callable[[str], None]`

构建之前执行的带副作用的操作，例如验证凭据。

**init\_kwargs\_factory** `Callable[[], dict[str, Any]]`

从运行时状态得出的关键字参数，例如根据环境变量获取的请求头。

## 从配置文件加载配置档 {#load-profiles-from-config-files}

对于基于 YAML 或 JSON 的工作流，请使用 `HarnessProfileConfig`。它对应 `HarnessProfile` 的声明式子集，其中包括提示词文本、工具说明覆盖、要排除的工具和中间件，以及通用子智能体的修改，并提供 `to_dict` 和 `from_dict`。仅在运行时可用的状态仍保留在 `HarnessProfile`，包括中间件实例、工厂函数和以类形式指定的 `excluded_middleware` 条目。

`register_harness_profile` 接受这两种类型，因此基于配置文件的调用方无需手动转换：

```yaml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
# openai.yaml
base_system_prompt: You are helpful.
system_prompt_suffix: Respond briefly.
excluded_tools:
  - execute
  - grep
excluded_middleware:
  - SummarizationMiddleware
  - my_pkg.middleware:TelemetryMiddleware
general_purpose_subagent:
  enabled: false
```

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
import yaml
from deepagents import HarnessProfileConfig, register_harness_profile

with open("openai.yaml") as f:
    register_harness_profile(
        "openai",
        HarnessProfileConfig.from_dict(yaml.safe_load(f)),
    )
```

反过来，如果运行时配置档只使用了可序列化的功能，`HarnessProfileConfig.from_harness_profile(...)` 可以将它导回声明式结构：

* 以类形式指定的 `excluded_middleware` 条目会序列化为公开别名（如果该类通过 `serialized_name: ClassVar[str]` 公开别名）或 `module:Class` 导入引用。
* 非空的 `extra_middleware`，以及在 `__main__` 或函数作用域中声明的中间件类不可序列化，导出时会抛出 `ValueError`。

## 以插件方式分发配置档 {#ship-a-profile-as-a-plugin}

可分发的配置档可以通过 `importlib.metadata` 入口点自行注册，无需调用方手动执行 `register_*_profile`。加载顺序为：**先内置配置档，再入口点插件，最后用户代码直接发起的 `register_*_profile` 调用**。这三种方式都采用同一套叠加式注册逻辑，因此同一个键下的后续注册会叠加在先前的注册上。

在发布包自身的 `pyproject.toml` 中，在对应的组下声明入口点：

```toml theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
[project.entry-points."deepagents.harness_profiles"]
my_provider = "my_pkg.profiles:register_harness"

[project.entry-points."deepagents.provider_profiles"]
my_provider = "my_pkg.profiles:register_provider"
```

每个目标都解析为一个不带参数的可调用对象，在导入 `deepagents.profiles` 时执行注册：

```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
from deepagents import (
    HarnessProfile,
    ProviderProfile,
    register_harness_profile,
    register_provider_profile,
)


def register_harness() -> None:
    register_harness_profile(
        "my_provider",
        HarnessProfile(system_prompt_suffix="Batch independent tool calls in parallel."),
    )


def register_provider() -> None:
    register_provider_profile(
        "my_provider",
        ProviderProfile(init_kwargs={"temperature": 0}),
    )
```

## 相关文档 {#related}

* [运行框架概览](https://docs.langchain.com/oss/python/deepagents/overview.md)：了解运行框架的能力。
* [模型](https://docs.langchain.com/oss/python/deepagents/models.md)：配置模型提供商和参数。
* [自定义配置](https://docs.langchain.com/oss/python/deepagents/customization.md)：查看 `create_deep_agent` 的全部配置选项。

***

[通过 MCP 接入这些文档](https://docs.langchain.com/use-these-docs.md)，你喜欢的智能体就能实时查阅并回答问题。

[在 GitHub 上编辑本页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/profiles.mdx)，或[提交问题](https://github.com/langchain-ai/docs/issues/new/choose)。
