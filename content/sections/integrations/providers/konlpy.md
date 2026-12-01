---
title: "Konlpy integrations"
titleZh: "KoNLPy 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/konlpy"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 KoNLPy。"
---

# KoNLPy 集成

> [KoNLPy](https://konlpy.org/) 是用于韩语自然语言处理（NLP）的
> Python 软件包。


## 安装与配置 {#installation-and-setup}

需要先安装 Python 软件包 `konlpy`。

```bash pip
pip install konlpy
```

```bash uv
uv add konlpy
```

## 文本拆分器 {#text-splitter}


```python
from langchain_text_splitters import KonlpyTextSplitter
```
