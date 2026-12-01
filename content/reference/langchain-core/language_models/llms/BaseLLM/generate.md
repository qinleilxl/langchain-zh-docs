---
source: https://reference.langchain.com/python/langchain-core/language_models/llms/BaseLLM/generate
title: generate
kind: method
descriptionZh: 将一组提示传给模型，返回生成结果。
qualifiedName: langchain_core.language_models.llms.BaseLLM.generate
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/llms.py#L852
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

将一组提示传给模型，返回生成结果。

对于提供批处理 API 的模型，此方法应使用批量调用。

以下情况可用此方法：

1. 利用批量调用；
2. 除了排名最高的生成结果，还需要模型提供更多输出；
3. 构建不依赖底层语言模型类型的链，例如同时兼容纯文本补全模型和聊天模型。

## 签名 {#signature}

```python
def generate(
    self,
    prompts: list[str],
    stop: list[str] | None=None,
    callbacks: Callbacks | list[Callbacks] | None=None,
    *,
    tags: list[str] | list[list[str]] | None=None,
    metadata: builtins.dict[str, Any] | list[builtins.dict[str, Any]] | None=None,
    run_name: str | list[str] | None=None,
    run_id: uuid.UUID | list[uuid.UUID | None] | None=None,
    **kwargs: Any,
) -> LLMResult: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="prompts"></span>`prompts` | `list[str]` | 是 | 字符串提示列表。 |
| <span id="stop"></span>`stop` | `list[str] \| None` | 否 | 生成时使用的停止序列。模型输出会在任意一个停止子串首次出现的位置截断。 默认值：`None`。 |
| <span id="callbacks"></span>`callbacks` | `Callbacks \| list[Callbacks] \| None` | 否 | 要传入的 `Callbacks`，用于在生成过程中执行日志记录、流式传输等附加操作。 默认值：`None`。 |
| <span id="tags"></span>`tags` | `list[str] \| list[list[str]] \| None` | 否 | 与每条提示关联的标签列表。如果提供该列表，其长度必须与提示列表的长度一致。 默认值：`None`。 |
| <span id="metadata"></span>`metadata` | `builtins.dict[str, Any] \| list[builtins.dict[str, Any]] \| None` | 否 | 与每条提示关联的元数据字典列表。如果提供该列表，其长度必须与提示列表的长度一致。 默认值：`None`。 |
| <span id="run_name"></span>`run_name` | `str \| list[str] \| None` | 否 | 与每条提示关联的运行名称列表。如果提供该列表，其长度必须与提示列表的长度一致。 默认值：`None`。 |
| <span id="run_id"></span>`run_id` | `uuid.UUID \| list[uuid.UUID \| None] \| None` | 否 | 与每条提示关联的运行 ID 列表。如果提供该列表，其长度必须与提示列表的长度一致。 默认值：`None`。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 其他任意关键字参数，通常会传给模型供应商的 API。 |

## 返回值 {#returns}

`LLMResult`

一个 `LLMResult`，包含每个输入提示的候选 `Generations` 列表，以及模型供应商特有的附加输出。

## 异常 {#raises}

- `ValueError`：`prompts` 不是列表，或者已提供的 `callbacks`、`tags`、`metadata` 或 `run_name` 的长度与提示列表的长度不一致。
