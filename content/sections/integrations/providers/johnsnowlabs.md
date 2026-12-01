---
title: "Johnsnowlabs integrations"
titleZh: "John Snow Labs 集成"
source: "https://docs.langchain.com/oss/python/integrations/providers/johnsnowlabs"
status: "translated"
descriptionZh: "使用 LangChain Python 接入 John Snow Labs。"
---

# John Snow Labs 集成

可接入 [John Snow Labs](https://www.johnsnowlabs.com/) 的企业级自然语言处理库生态系统。
借助开源 `johnsnowlabs` 库，可使用 21,000 多个涵盖 200 多种语言的企业级 NLP 模型。
全部 24,000 多个模型见 [John Snow Labs 模型中心](https://nlp.johnsnowlabs.com/models)。

## 安装与配置 {#installation-and-setup}


```bash pip
pip install johnsnowlabs
```

```bash uv
uv add johnsnowlabs
```

要[安装企业功能](https://nlp.johnsnowlabs.com/docs/en/jsl/install_licensed_quick)，请运行：
```python
# for more details see https://nlp.johnsnowlabs.com/docs/en/jsl/install_licensed_quick
nlp.install()
```


可以用针对 `gpu`、`cpu`、`apple_silicon` 或 `aarch` 优化的二进制文件生成查询和文档的嵌入。
默认使用 CPU 二进制文件。
会话一旦启动，切换 GPU 和 CPU 时必须重启笔记本；否则更改不会生效。

## 使用 CPU 生成查询嵌入 {#embed-query-with-cpu}
```python
document = "foo bar"
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert')
output = embedding.embed_query(document)
```


## 使用 GPU 生成查询嵌入 {#embed-query-with-gpu}


```python
document = "foo bar"
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert','gpu')
output = embedding.embed_query(document)
```


## 使用 Apple 芯片（M1、M2 等）生成查询嵌入 {#embed-query-with-apple-silicon-m1m2etc}

```python
documents = ["foo bar", 'bar foo']
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert','apple_silicon')
output = embedding.embed_query(document)
```


## 使用 AARCH 生成查询嵌入 {#embed-query-with-aarch}

```python
documents = ["foo bar", 'bar foo']
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert','aarch')
output = embedding.embed_query(document)
```


## 使用 CPU 生成文档嵌入 {#embed-document-with-cpu}
```python
documents = ["foo bar", 'bar foo']
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert','gpu')
output = embedding.embed_documents(documents)
```


## 使用 GPU 生成文档嵌入 {#embed-document-with-gpu}

```python
documents = ["foo bar", 'bar foo']
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert','gpu')
output = embedding.embed_documents(documents)
```


## 使用 Apple 芯片（M1、M2 等）生成文档嵌入 {#embed-document-with-apple-silicon-m1m2etc}

```python
```python
documents = ["foo bar", 'bar foo']
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert','apple_silicon')
output = embedding.embed_documents(documents)
```


## 使用 AARCH 生成文档嵌入 {#embed-document-with-aarch}

```python
```python
documents = ["foo bar", 'bar foo']
embedding = JohnSnowLabsEmbeddings('embed_sentence.bert','aarch')
output = embedding.embed_documents(documents)
```


底层使用 [nlp.load](https://nlp.johnsnowlabs.com/docs/en/jsl/load_api) 加载模型，用 [nlp.start()](https://nlp.johnsnowlabs.com/docs/en/jsl/start-a-sparksession) 启动 Spark 会话。
