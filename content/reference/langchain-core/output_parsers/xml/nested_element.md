---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/xml/nested_element"
title: "nested_element"
kind: "function"
descriptionZh: "按路径获取嵌套元素。"
qualifiedName: "langchain_core.output_parsers.xml.nested_element"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/xml.py#L289"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

按路径获取嵌套元素。

## 签名 {#signature}

```python
def nested_element(path: list[str], elem: ET.Element) -> Any: ...
```

## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| <span id="path"></span>`path` | `list[str]` | 是 | 元素所在的路径。 |
| <span id="elem"></span>`elem` | `ET.Element` | 是 | 要提取的元素。 |

## 返回值 {#returns}

`Any`

嵌套后的元素。
