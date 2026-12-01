---
source: "https://reference.langchain.com/python/langchain-core/output_parsers/xml/XMLOutputParser/parser"
title: "parser"
kind: "attribute"
descriptionZh: "用于解析 XML 的解析器。"
qualifiedName: "langchain_core.output_parsers.xml.XMLOutputParser.parser"
status: "translated"
version: "1.8.0"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/output_parsers/xml.py#L178"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

用于解析 XML 的解析器。

可设为 `'defusedxml'` 或 `'xml'`。

- 默认使用 `'defusedxml'`，以防范 Python 标准库 `xml` 在某些发行版中存在的漏洞。`defusedxml` 封装了标准库解析器并设置了安全的默认选项。
- `'xml'` 表示使用标准库解析器。

**警告**

只有在确认所用标准库发行版不受相关漏洞影响时，才应使用 `xml`。

更多信息请参阅以下资料：

* [Python 文档：XML 漏洞](https://docs.python.org/3/library/xml.html#xml-vulnerabilities)
* [`defusedxml` 项目](https://github.com/tiran/defusedxml)

标准库依赖 [`libexpat`](https://github.com/libexpat/libexpat) 解析 XML。

## 签名 {#signature}

```python
parser: Literal['defusedxml', 'xml'] = 'defusedxml'
```
