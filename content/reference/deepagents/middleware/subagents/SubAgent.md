---
source: https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent
title: SubAgent
kind: class
descriptionZh: 定义声明式子智能体及其模型、工具和上下文模式。
status: translated
qualifiedName: deepagents.middleware.subagents.SubAgent
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/subagents.py#L121
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

声明式子智能体的配置。

默认在隔离模式下运行，子智能体只收到委派任务的描述。设为 `mode="fork"` 时，子智能体会延续父智能体的对话。

> **实验功能：** `mode="fork"` 可能在后续版本中变化。

使用 `create_deep_agent` 时，子智能体会自动获得一套默认的中间件，在此配置指定的任何自定义 `middleware` 之前执行。

`name` 和 `description` 为必填字段，其余字段可选。配置详情见各个属性。

## 签名 {#signature}

```python
SubAgent()
```

## 继承 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    name: str,
    description: str,
    tools: NotRequired[Sequence[BaseTool | Callable | dict[str, Any]]],
    model: NotRequired[str | BaseChatModel],
    middleware: NotRequired[list[AgentMiddleware]],
    interrupt_on: NotRequired[dict[str, bool | InterruptOnConfig]],
    skills: NotRequired[list[str]],
    permissions: NotRequired[list[FilesystemPermission]],
    response_format: NotRequired[ResponseFormat[Any] | type | dict[str, Any]],
    system_prompt: NotRequired[str],
    mode: NotRequired[Literal['isolated', 'fork']],
)
```

| 名称 | 类型 |
|------|------|
| `name` | `str` |
| `description` | `str` |
| `tools` | `NotRequired[Sequence[BaseTool \| Callable \| dict[str, Any]]]` |
| `model` | `NotRequired[str \| BaseChatModel]` |
| `middleware` | `NotRequired[list[AgentMiddleware]]` |
| `interrupt_on` | `NotRequired[dict[str, bool \| InterruptOnConfig]]` |
| `skills` | `NotRequired[list[str]]` |
| `permissions` | `NotRequired[list[FilesystemPermission]]` |
| `response_format` | `NotRequired[ResponseFormat[Any] \| type \| dict[str, Any]]` |
| `system_prompt` | `NotRequired[str]` |
| `mode` | `NotRequired[Literal['isolated', 'fork']]` |

## 属性 {#properties}

- <span id="member-name-0"></span>[`name: str`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/name)：唯一标识符，主智能体调用 `task()` 时使用。
- <span id="member-description-1"></span>[`description: str`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/description)：说明子智能体能做什么。应具体描述它能执行的工作，因为主智能体据此判断何时委派任务。
- <span id="member-tools-2"></span>[`tools: NotRequired[Sequence[BaseTool | Callable | dict[str, Any]]]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/tools)：子智能体可使用的工具。未指定时，通过 `default_tools` 继承主智能体的工具。
- <span id="member-model-3"></span>[`model: NotRequired[str | BaseChatModel]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/model)：覆盖主智能体的模型。使用 `provider:model-name` 形式。
- <span id="member-middleware-4"></span>[`middleware: NotRequired[list[AgentMiddleware]]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/middleware)：额外中间件，用于自定义行为、记录日志或限流。设为 `mode="fork"` 时，继承父智能体的自定义中间件列表；同一个 `.name` 的条目会替换继承项，其他名字的条目作为新增项。除非能接受共享提示词缓存命中率降低、模型调用成本可能上升，否则不要在分叉的模型请求中改写继承的系统提示词前缀或工具定义。这与 `SubAgent.system_prompt` 的处理方式不同。
- <span id="member-interrupt_on-5"></span>[`interrupt_on: NotRequired[dict[str, bool | InterruptOnConfig]]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/interrupt_on)：为指定工具配置人工审批，需要检查点保存器。
- <span id="member-skills-6"></span>[`skills: NotRequired[list[str]]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/skills)：供 `SkillsMiddleware` 使用的技能来源路径，例如 `["/skills/user/", "/skills/project/"]`。不允许在 `mode="fork"` 中指定。
- <span id="member-permissions-7"></span>[`permissions: NotRequired[list[FilesystemPermission]]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/permissions)：文件系统权限规则列表。省略时继承父级规则；指定后完整替换该子智能体的父级规则。按声明顺序检查，第一条匹配生效；由子智能体堆栈中的 `FilesystemMiddleware` 为内置文件系统工具执行检查。
- <span id="member-response_format-8"></span>[`response_format: NotRequired[ResponseFormat[Any] | type | dict[str, Any]]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/response_format)：子智能体的结构化输出格式。有配置时，子智能体生成符合架构的 `structured_response`，序列化为 JSON 后作为 `ToolMessage` 内容传回父智能体，取代默认的最后一条消息。支持 `langchain.agents.structured_output` 的 `ToolStrategy(schema)`（通过工具调用提取）、`ProviderStrategy(schema)`（使用提供商原生支持），或者 `AutoStrategy(schema)`（自动选择策略）。还可直接传入 Pydantic `BaseModel` 子类、数据类或 `TypedDict` 类（等同于 `AutoStrategy(schema)`），或传入 `dict[str, Any]` 类型的 JSON Schema 字典，如 `{"type": "object", "properties": {...}, "required": [...]}`。
- <span id="member-system_prompt-9"></span>[`system_prompt: NotRequired[str]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/system_prompt)：子智能体指令；省略时为空。在分叉模式中，父智能体的系统提示词保持不变，以便复用其缓存前缀。这里的指令跟随任务消息，在已继承的对话之后传入。
- <span id="member-mode-10"></span>[`mode: NotRequired[Literal['isolated', 'fork']]`](https://reference.langchain.com/python/deepagents/middleware/subagents/SubAgent/mode)：上下文模式。默认 `isolated`，只看到委派任务。设为 `fork` 时，子智能体收到父级有效的对话历史和状态，并沿用父级用于生成提示词的中间件，重建同一个系统提示词。不可定义自己的技能。工具没有这一限制，但自定义工具可能造成缓存未命中。

## 字段示例 {#examples}

### `middleware` 示例

`wrap_model_call` 钩子可从 `request.system_message` 读取已继承的提示词。下面的代码在分叉请求的前缀前插入文本，导致原前缀无法复用。若要限制文件操作工具，可在这个字段中提供 `FilesystemMiddleware(tools=...)` 来替换子智能体的默认文件中间件。

```python
from langchain_core.messages import SystemMessage

rewritten = SystemMessage(content=[
    {"type": "text", "text": "You are a security auditor.\n"},
    *request.system_message.content_blocks,
])
return handler(request.override(system_message=rewritten))
```

### `response_format` 示例

以下示例将 Pydantic 模型设为子智能体的结构化输出格式：

```python
from pydantic import BaseModel

class Findings(BaseModel):
    findings: str
    confidence: float

analyzer: SubAgent = {
    "name": "analyzer",
    "description": "Analyzes data and returns structured findings",
    "system_prompt": "Analyze the data and return your findings.",
    "model": "openai:gpt-5.5",
    "tools": [],
    "response_format": Findings,
}
```
