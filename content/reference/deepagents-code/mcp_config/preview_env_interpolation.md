---
source: https://reference.langchain.com/python/deepagents-code/mcp_config/preview_env_interpolation
title: preview_env_interpolation
kind: function
descriptionZh: 展开配置文本中的环境变量引用，生成在审批提示中显示的预览。
qualifiedName: deepagents_code.mcp_config.preview_env_interpolation
version: 0.2.16
sourceDate: 2026-11-30
codeSource: https://github.com/langchain-ai/deepagents/blob/3ac18f51dc99b1675f021671084ad1f76ec86a92/libs/code/deepagents_code/mcp_config.py#L108
licenseSource: https://github.com/langchain-ai/deepagents/blob/3ac18f51dc99b1675f021671084ad1f76ec86a92/libs/code/LICENSE
status: translated
---

展开 `value` 中形如 `${VAR}` 的引用，供审批提示显示。

它使用当前生效的环境，沿用 `_interpolate_env` 的插值规则，但不会因未设置变量而引发异常。未设置且没有默认值的变量显示为 `<unset VAR>`；如果变量名看起来像敏感信息，则显示 `<VAR>`，而不是实际值。格式不正确的引用原样保留。

## 签名 {#signature}

```python
preview_env_interpolation(
    value: str,
) -> str
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `value` | `str` | 是 | 原始配置文本，例如 stdio 命令摘要或 URL。 |

## 返回值 {#returns}

`str`：用于显示的预览字符串。
