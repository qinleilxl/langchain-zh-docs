---
source: https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware
title: SkillsMiddleware
kind: class
descriptionZh: 从后端加载技能，并按需向模型提供技能指令和工具。
status: translated
qualifiedName: deepagents.middleware.skills.SkillsMiddleware
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/skills.py#L914
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
---

加载智能体技能并让系统提示词引用这些技能的中间件。

从后端配置的来源中加载技能，并以逐步披露方式加入系统提示词：先提供元数据，完整内容按需读取。

按来源顺序加载技能，后加载的来源会覆盖先加载的同名技能。

每个线程只加载一次技能，并在状态里缓存。若要读取后续新增、编辑或删除的技能，请将 `skills_metadata` 设为 `None`：

```python
agent.invoke({"messages": messages, "skills_metadata": None}, config)

# or without a run
agent.update_state(config, {"skills_metadata": None})
```

若要确保模型收到某项技能的指令，例如用户点名要求使用该技能，在 `pinned_skills` 中传入技能名称。在下一次模型调用前，每个指定技能的 `SKILL.md` 都会作为一条单独的 `HumanMessage` 追加到对话中。`additional_kwargs["lc_source"]` 会设为 `"pinned_skill"`，技能的 `name`、`path` 和 `description` 则放在 `additional_kwargs["skill"]` 下：

```python
agent.invoke(
    {
        "messages": [{"role": "user", "content": "/write-tests /house-style for auth.py"}],
        "pinned_skills": ["write-tests", "house-style"],
    },
    config,
)
```

## 签名 {#signature}

```python
SkillsMiddleware(
    self,
    *,
    backend: BackendProtocol,
    sources: Sequence[SkillSource],
    system_prompt: str | None = SKILLS_SYSTEM_PROMPT,
    tools: Sequence[BaseTool | Callable[..., Any]] | SkillToolResolver | None = None,
)
```

## 说明和示例 {#description}

**示例：**

```python
from deepagents.backends.filesystem import FilesystemBackend

backend = FilesystemBackend(root_dir="/path/to/skills")
middleware = SkillsMiddleware(
    backend=backend,
    sources=[
        "/path/to/skills/user/",
        "/path/to/skills/project/",
        # Pass a (path, label) tuple to disambiguate sources whose
        # leaf directories would otherwise collide
        ("/home/me/.claude/skills", "User Claude"),
        ("/repo/.claude/skills", "Project Claude"),
    ],
)
```

## 技能工具 {#skill-tools}

技能可以在 `SKILL.md` 的前置元数据中，通过 `metadata.include_tools` 列出其指令会用到的工具，以空格分隔：

```yaml
metadata:
  include_tools: create_customer_request list_customer_requests
```

通过 `tools` 传入这些工具，既可传列表，也可传按名称查找工具的 `SkillToolResolver`。只有模型用 `read_file` 读取了列出该工具的技能，或该技能被固定后，才会看到相应工具；而且读取记录或固定技能必须仍在上下文里。在此之前，调用会因工具未知而失败。

`include_tools` 也能列出直接传给智能体的工具，而不是传给此中间件的工具。若该工具启用了延迟加载（`extras={"defer_loading": True}`），读取或固定该技能会自动披露它。

## 在中间件中的位置 {#placement}

`create_deep_agent` 会自动放置此中间件。手动组装 `create_agent` 时，请添加 `FilesystemMiddleware`，模型需要使用其 `read_file` 读取技能。把本中间件放在摘要及所有模型回退或路由中间件之后，使它看到压缩后的会话和实际使用的模型；同时放在提示词缓存中间件之前：

```python
create_agent(
    model,
    tools=[...],
    middleware=[
        FilesystemMiddleware(backend=backend),
        ...,
        SummarizationMiddleware(...),
        ModelFallbackMiddleware(...),
        SkillsMiddleware(backend=backend, sources=["/skills/"], tools=[...]),
        AnthropicPromptCachingMiddleware(),
    ],
)
```

完整参数见构造函数。

## 参数 {#parameters}

### `backend` {#backend}

类型：`BackendProtocol`。必填。

后端实例，例如 `StateBackend()`。

### `sources` {#sources}

类型：`Sequence[SkillSource]`。必填。

技能来源列表。每项为单独的路径，例如 `"/skills/user/"`；或 `(path, label)` 元组，例如 `("/home/me/.claude/skills", "User Claude")`。系统提示词中的标签按 `**{label} Skills**` 显示，编写标签时不要再加末尾的 `Skills`。

### `system_prompt` {#system_prompt}

类型：`str | None`。可选。默认值：`SKILLS_SYSTEM_PROMPT`。

系统提示词片段模板。必须包含 `{skills_locations}`、`{skills_load_warnings}` 和 `{skills_list}` 占位符，以便在运行时替换。传入 `None` 时不追加该片段，但技能仍会加载到 `state["skills_metadata"]`。

### `tools` {#tools}

类型：`Sequence[BaseTool | Callable[..., Any]] | SkillToolResolver | None`。可选。默认值：`None`。

模型只在读取某项技能后才会看到该技能通过 `metadata.include_tools` 声明的工具。可传入工具列表，也可传入根据名称解析工具的 `SkillToolResolver`。与 `create_agent` 一样，列表中的普通函数会转换为工具。

## 继承 {#extends}

- `AgentMiddleware[SkillsState, ContextT, ResponseT]`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    self,
    *,
    backend: BackendProtocol,
    sources: Sequence[SkillSource],
    system_prompt: str | None = SKILLS_SYSTEM_PROMPT,
    tools: Sequence[BaseTool | Callable[..., Any]] | SkillToolResolver | None = None,
) -> None
```

| 名称 | 类型 |
|------|------|
| `backend` | `BackendProtocol` |
| `sources` | `Sequence[SkillSource]` |
| `system_prompt` | `str \| None` |
| `tools` | `Sequence[BaseTool \| Callable[..., Any]] \| SkillToolResolver \| None` |

## 属性 {#properties}

- <span id="member-trace_policy-0"></span>[`trace_policy`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/trace_policy)：默认从追踪记录中省略钩子输入。可通过 `TracePolicy` 覆盖。
- <span id="member-state_schema-1"></span>[`state_schema: SkillsState`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/state_schema)
- <span id="member-sources-2"></span>[`sources: list[str]`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/sources)
- <span id="member-source_labels-3"></span>[`source_labels: list[str]`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/source_labels)
- <span id="member-system_prompt_template-4"></span>[`system_prompt_template: system_prompt`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/system_prompt_template)

## 方法 {#methods}

- <span id="member-modify_request-0"></span>[`modify_request()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/modify_request)：将技能文档注入模型请求的系统消息。
- <span id="member-before_agent-1"></span>[`before_agent()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/before_agent)：智能体执行前同步加载技能元数据。只有状态中未设置 `skills_metadata` 或值为 `None` 时，才读取各配置来源。如果该字段保存了列表（来自上轮或有检查点的会话，哪怕列表为空），则跳过加载并返回 `None`。后读取的来源覆盖先读取的同名技能。
- <span id="member-abefore_agent-2"></span>[`abefore_agent()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/abefore_agent)：智能体执行前异步加载技能元数据；加载和覆盖规则同 `before_agent()`。
- <span id="member-before_model-3"></span>[`before_model()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/before_model)：模型调用前同步固定 `pinned_skills` 指定的技能。按指定顺序为每项技能追加一条消息，包含去掉前置元数据的 `SKILL.md`。按 `skills_metadata` 匹配技能名，跳过未知或无法读取的技能。
- <span id="member-abefore_model-4"></span>[`abefore_model()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/abefore_model)：模型调用前异步固定 `pinned_skills` 指定的技能；处理规则同 `before_model()`。
- <span id="member-wrap_model_call-5"></span>[`wrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/wrap_model_call)：将技能文档注入系统提示词，并披露已读取技能所声明的工具。
- <span id="member-awrap_model_call-6"></span>[`awrap_model_call()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/awrap_model_call)：异步将技能文档注入系统提示词，并披露已读取技能所声明的工具。
- <span id="member-wrap_tool_call-7"></span>[`wrap_tool_call()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/wrap_tool_call)：执行已披露的技能工具。调用其他未注册工具时会报无效工具错误。
- <span id="member-awrap_tool_call-8"></span>[`awrap_tool_call()`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsMiddleware/awrap_tool_call)：异步执行已披露的技能工具。调用其他未注册工具时会报无效工具错误。
