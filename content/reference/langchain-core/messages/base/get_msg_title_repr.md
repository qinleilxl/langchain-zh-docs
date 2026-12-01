---
source: https://reference.langchain.com/python/langchain-core/messages/base/get_msg_title_repr
title: get_msg_title_repr
kind: function
descriptionZh: 生成消息标题的显示文本。
qualifiedName: langchain_core.messages.base.get_msg_title_repr
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/messages/base.py#L503
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

生成消息标题的显示文本。

## 签名 {#signature}

```python
def get_msg_title_repr(title: str, *, bold: bool=False) -> str: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="title"></span>`title` | `str` | 是 | 标题。 |
| <span id="bold"></span>`bold` | `bool` | 否 | 是否将标题加粗。 默认值：`False`。 |

## 返回值 {#returns}

`str`

生成的标题文本。
