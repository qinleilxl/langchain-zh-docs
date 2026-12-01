---
source: https://reference.langchain.com/python/langchain-core/prompts/string/jinja2_formatter
title: jinja2_formatter
kind: function
descriptionZh: 使用 Jinja2 格式化模板。
qualifiedName: langchain_core.prompts.string.jinja2_formatter
status: translated
version: 1.8.0
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/prompts/string.py#L33
licenseSource: https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE
---

使用 Jinja2 格式化模板。

**安全提示**

自 LangChain 0.0.329 起，此方法默认使用 Jinja2 的 `SandboxedEnvironment`。沙箱只能尽力提供防护，不能保证安全。

不要接收来自不可信来源的 Jinja2 模板，因为它们可能导致执行任意 Python 代码。

[查看更多信息](https://jinja.palletsprojects.com/en/3.1.x/sandbox/)。

## 签名 {#signature}

```python
def jinja2_formatter(template: str, /, **kwargs: Any) -> str: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="template"></span>`template` | `str` | 是 | 模板字符串。 |
| <span id="kwargs"></span>`**kwargs` | `Any` | 否 | 用于填充模板的变量。 |

## 返回值 {#returns}

`str`

格式化后的字符串。

## 异常 {#raises}

- `ImportError`：未安装 Jinja2。
