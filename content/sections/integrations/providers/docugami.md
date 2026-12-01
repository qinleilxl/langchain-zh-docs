---
title: "Docugami integrations"
titleZh: "Docugami 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/docugami"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 Docugami。"
---

# Docugami 集成

> [Docugami](https://docugami.com) 把业务文档转换成文档 XML 知识图谱，
> 生成能够表示完整文档的一组 XML 语义树。
> 这种表示方式信息丰富，以 XML 树记录文档中各个文本块的语义和结构特征。

## 安装与配置 {#installation-and-setup}


```bash pip
pip install dgml-utils
pip install docugami-langchain
```

```bash uv
uv add dgml-utils
uv add docugami-langchain
```

## 文档加载器 {#document-loader}

请参阅[使用示例](/oss/integrations/document_loaders/docugami)。

```python
from docugami_langchain.document_loaders import DocugamiLoader
```
