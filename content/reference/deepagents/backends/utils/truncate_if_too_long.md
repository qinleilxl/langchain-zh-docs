---
source: https://reference.langchain.com/python/deepagents/backends/utils/truncate_if_too_long
title: truncate_if_too_long
kind: function
descriptionZh: 结果超过词元限制时截断字符串或列表。
qualifiedName: deepagents.backends.utils.truncate_if_too_long
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L765
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

结果超过词元限制时截断字符串或列表。

按每词元约 4 个字符估算。截断字符串时会预留末尾提示的空间；截断列表时按其字符串表示估算长度，并附加一个提示项。

## 签名 {#signature}

```python
def truncate_if_too_long(result: list[str] | str) -> list[str] | str: ...
```

## 类型重载 {#overloads}

以下重载说明返回值保持输入的类型。

```python
def truncate_if_too_long(result: list[str]) -> list[str]: ...
```


```python
def truncate_if_too_long(result: str) -> str: ...
```

## 参数 {#parameters}

- <span id="result"></span>`result`：原字符串或由字符串组成的列表。

## 返回值 {#returns}

返回与输入相同的数据类型。未超过预算时返回原值。
