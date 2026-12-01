---
source: https://reference.langchain.com/python/langchain-core/language_models/base/BaseLanguageModel/get_num_tokens_from_messages
title: get_num_tokens_from_messages
kind: method
descriptionZh: 获取消息中的 token 数。
qualifiedName: langchain_core.language_models.base.BaseLanguageModel.get_num_tokens_from_messages
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/language_models/base.py#L465
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

获取消息中的 token 数。

可用于检查输入能否放进模型的上下文窗口。

各模型的实现应重写此方法，用模型自己的分词器准确统计 token 数。

**说明**

* `get_num_tokens_from_messages` 的基础实现会忽略工具架构。
* `get_num_tokens_from_messages` 的基础实现会为消息添加用于表示用户角色的额外前缀，这些前缀也会计入 token 总数。各模型可以采用不同的实现。

## 签名 {#signature}

```python
def get_num_tokens_from_messages(
    self,
    messages: list[BaseMessage],
    tools: Sequence[Any] | None=None,
) -> int: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="messages"></span>`messages` | `list[BaseMessage]` | 是 | 要分词的输入消息。 |
| <span id="tools"></span>`tools` | `Sequence[Any] \| None` | 否 | 可选，由字典、`BaseModel`、函数或 `BaseTool` 对象组成的序列，将转换为工具架构。 默认值：`None`。 |

## 返回值 {#returns}

`int`

所有消息的 token 数之和。
