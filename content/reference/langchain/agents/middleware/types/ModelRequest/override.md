---
kind: "method"
source: "https://reference.langchain.com/python/langchain/agents/middleware/types/ModelRequest/override"
title: "override"
qualifiedName: "langchain.agents.middleware.types.ModelRequest.override"
descriptionZh: "用指定覆盖项创建新请求。"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/middleware/types.py#L205"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

用指定覆盖项创建新请求。

返回一个新的 `ModelRequest` 实例，仅替换指定的属性。

此操作遵循不可变模式，不修改原请求。

## 签名 {#signature}

```python
def override(
    self,
    **overrides: Unpack[_ModelRequestOverrides],
) -> ModelRequest[ContextT]:
    ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| ------ | ------ | ---------- | ------------- |
| <span id="overrides"></span>`**overrides` | `Unpack[_ModelRequestOverrides]` | 否 | 要覆盖的属性以关键字参数传入。支持 `model`（`BaseChatModel` 实例）、`system_message`（`SystemMessage` 实例）、`messages`（消息列表）、`tool_choice`（工具选择配置）、`tools`（可用工具列表）、`response_format`（响应格式）、`model_settings`（额外的模型设置）和 `state`（智能体状态字典）。仍兼容已弃用的 `system_prompt`，请改用 `system_message`。 |

## 返回值 {#returns}

`ModelRequest[ContextT]`

应用指定覆盖项后得到的新 `ModelRequest` 实例。

## 示例 {#examples}

<details>
<summary>更换模型并创建新请求</summary>

```python
new_request = request.override(model=different_model)
```

</details>

<details>
<summary>覆盖系统消息（推荐）</summary>

```python
from langchain_core.messages import SystemMessage

new_request = request.override(
    system_message=SystemMessage(content="New instructions")
)
```

</details>

<details>
<summary>覆盖多个属性</summary>

```python
new_request = request.override(
    model=ChatOpenAI(model="gpt-5.5"),
    system_message=SystemMessage(content="New instructions"),
)
```

</details>

## 异常 {#raises}

- `ValueError`：同时提供 `system_prompt` 和 `system_message` 时抛出。
