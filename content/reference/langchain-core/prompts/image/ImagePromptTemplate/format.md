---
source: https://reference.langchain.com/python/langchain-core/prompts/image/ImagePromptTemplate/format
title: format
kind: method
descriptionZh: 根据输入格式化提示。
qualifiedName: langchain_core.prompts.image.ImagePromptTemplate.format
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/image.py#L104
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

根据输入格式化提示。

## 签名 {#signature}

```python
def format(self, **kwargs: Any) -> ImageURL: ...
```

## 说明 {#description}

**示例：**

```python
prompt.format(variable1="foo")
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 传给提示模板的任意参数。 |

## 返回值 {#returns}

`ImageURL`

格式化后的 `ImageURL` 字典，包含 `url`，另可包含 `detail`。

## 异常 {#raises}

- `ValueError`：缺少非空 `url`，或取得的 URL 不是字符串。
- `ValueError`：模板或关键字参数中设置了非空 `path`。出于安全原因，自 0.3.15 起不再支持通过本地路径加载图像，请改用 `url`。
