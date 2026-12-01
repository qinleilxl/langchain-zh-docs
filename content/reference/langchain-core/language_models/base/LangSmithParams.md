---
source: https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams
title: LangSmithParams
kind: class
descriptionZh: 用于跟踪的 LangSmith 参数。
qualifiedName: langchain_core.language_models.base.LangSmithParams
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L43
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

用于跟踪的 LangSmith 参数。

## 签名 {#signature}

```python
class LangSmithParams(TypedDict, total=False):
    ls_provider: str
    ls_model_name: str
    ls_model_type: Literal['chat', 'llm']
    ls_temperature: float | None
    ls_max_tokens: int | None
    ls_stop: list[str] | None
    ls_integration: str
```

## 继承关系 {#extends}

- `TypedDict`

## 构造函数 {#constructors}

<span id="member-__init__-0"></span>

```python
__init__(
    ls_provider: str,
    ls_model_name: str,
    ls_model_type: Literal['chat', 'llm'],
    ls_temperature: float | None,
    ls_max_tokens: int | None,
    ls_stop: list[str] | None,
    ls_integration: str,
)
```

| 名称 | 类型 |
| --- | --- |
| `ls_provider` | `str` |
| `ls_model_name` | `str` |
| `ls_model_type` | `Literal['chat', 'llm']` |
| `ls_temperature` | `float \| None` |
| `ls_max_tokens` | `int \| None` |
| `ls_stop` | `list[str] \| None` |
| `ls_integration` | `str` |

## 属性 {#properties}

- <span id="member-ls_provider-0"></span>[`ls_provider: str`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams/ls_provider)：提供该模型服务的供应商。
- <span id="member-ls_model_name-1"></span>[`ls_model_name: str`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams/ls_model_name)：此跟踪记录中的模型名称。
- <span id="member-ls_model_type-2"></span>[`ls_model_type: Literal['chat', 'llm']`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams/ls_model_type)：此跟踪记录中的模型类型。
- <span id="member-ls_temperature-3"></span>[`ls_temperature: float | None`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams/ls_temperature)：模型生成响应时使用的温度。
- <span id="member-ls_max_tokens-4"></span>[`ls_max_tokens: int | None`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams/ls_max_tokens)：生成响应时允许使用的最大 token 数。
- <span id="member-ls_stop-5"></span>[`ls_stop: list[str] | None`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams/ls_stop)：生成时的停止序列。
- <span id="member-ls_integration-6"></span>[`ls_integration: str`](https://reference.langchain.com/python/langchain-core/language_models/base/LangSmithParams/ls_integration)：创建此跟踪记录的集成。
