---
title: "Split JSON data - text splitter integration"
titleZh: "递归拆分 JSON 数据"
source: "https://docs.langchain.com/oss/python/integrations/splitters/recursive_json_splitter"
status: "translated"
descriptionZh: "使用 LangChain Python 中的文本拆分器拆分 JSON 数据。"
integration:
  name: Split JSON data - text splitter
---

# 递归拆分 JSON 数据

这个 JSON 拆分器在[拆分](/oss/integrations/splitters/) JSON 数据时允许控制块大小。它按深度优先遍历数据，构建较小的 JSON 块。它会尽量保留完整的嵌套 JSON 对象，不过必要时也会拆分这些对象，使块大小保持在 min_chunk_size 与 max_chunk_size 之间。

若某个值不是嵌套 JSON，而是非常长的字符串，该字符串不会被拆分。如果需要严格限制块大小，可以在这些块上再应用递归文本拆分器。还可以选择对列表进行预处理，先转换成 JSON 对象（字典），再按对象拆分。

1. 如何拆分文本：按 JSON 值拆分。
2. 如何衡量块大小：按字符数。


```python
pip install -qU langchain-text-splitters
```

先加载一些 JSON 数据：


```python
import json

import requests

# This is a large nested json object and will be loaded as a python dict
json_data = requests.get("https://api.smith.langchain.com/openapi.json").json()
```

## 基本用法 {#basic-usage}

指定 `max_chunk_size` 以限制块大小：


```python
from langchain_text_splitters import RecursiveJsonSplitter

splitter = RecursiveJsonSplitter(max_chunk_size=300)
```

要取得 JSON 块，请使用 `.split_json` 方法：


```python
# Recursively split json data - If you need to access/manipulate the smaller json chunks
json_chunks = splitter.split_json(json_data=json_data)

for chunk in json_chunks[:3]:
    print(chunk)
```
```python
{'openapi': '3.1.0', 'info': {'title': 'LangSmith', 'version': '0.1.0'}, 'servers': [{'url': 'https://api.smith.langchain.com', 'description': 'LangSmith API endpoint.'}]}
{'paths': {'/api/v1/sessions/{session_id}': {'get': {'tags': ['tracer-sessions'], 'summary': 'Read Tracer Session', 'description': 'Get a specific session.', 'operationId': 'read_tracer_session_api_v1_sessions__session_id__get'}}}}
{'paths': {'/api/v1/sessions/{session_id}': {'get': {'security': [{'API Key': []}, {'Tenant ID': []}, {'Bearer Auth': []}]}}}}
```
要取得 LangChain 的 [Document](https://reference.langchain.com/python/langchain-core/documents/base/Document) 对象，请使用 `.create_documents` 方法：


```python
# The splitter can also output documents
docs = splitter.create_documents(texts=[json_data])

for doc in docs[:3]:
    print(doc)
```
```python
page_content='{"openapi": "3.1.0", "info": {"title": "LangSmith", "version": "0.1.0"}, "servers": [{"url": "https://api.smith.langchain.com", "description": "LangSmith API endpoint."}]}'
page_content='{"paths": {"/api/v1/sessions/{session_id}": {"get": {"tags": ["tracer-sessions"], "summary": "Read Tracer Session", "description": "Get a specific session.", "operationId": "read_tracer_session_api_v1_sessions__session_id__get"}}}}'
page_content='{"paths": {"/api/v1/sessions/{session_id}": {"get": {"security": [{"API Key": []}, {"Tenant ID": []}, {"Bearer Auth": []}]}}}}'
```
也可以用 `.split_text` 直接取得字符串内容：


```python
texts = splitter.split_text(json_data=json_data)

print(texts[0])
print(texts[1])
```
```json
{"openapi": "3.1.0", "info": {"title": "LangSmith", "version": "0.1.0"}, "servers": [{"url": "https://api.smith.langchain.com", "description": "LangSmith API endpoint."}]}
{"paths": {"/api/v1/sessions/{session_id}": {"get": {"tags": ["tracer-sessions"], "summary": "Read Tracer Session", "description": "Get a specific session.", "operationId": "read_tracer_session_api_v1_sessions__session_id__get"}}}}
```
## 控制列表内容产生的块大小 {#how-to-manage-chunk-sizes-from-list-content}

注意，此例有一个块超过了指定的 `max_chunk_size`（300）。查看其中一个较大的块，可以看到里面有一个列表对象：


```python
print([len(text) for text in texts][:10])
print()
print(texts[3])
```
```json
[171, 231, 126, 469, 210, 213, 237, 271, 191, 232]

{"paths": {"/api/v1/sessions/{session_id}": {"get": {"parameters": [{"name": "session_id", "in": "path", "required": true, "schema": {"type": "string", "format": "uuid", "title": "Session Id"}}, {"name": "include_stats", "in": "query", "required": false, "schema": {"type": "boolean", "default": false, "title": "Include Stats"}}, {"name": "accept", "in": "header", "required": false, "schema": {"anyOf": [{"type": "string"}, {"type": "null"}], "title": "Accept"}}]}}}}
```
JSON 拆分器默认不会拆分列表。

指定 `convert_lists=True` 预处理 JSON，将列表内容转成字典，用 `index:item` 构成 `key:val` 键值对：


```python
texts = splitter.split_text(json_data=json_data, convert_lists=True)
```

再查看各块的大小，现在都低于上限：


```python
print([len(text) for text in texts][:10])
```
```text
[176, 236, 141, 203, 212, 221, 210, 213, 242, 291]
```
虽然列表已转换成字典，但即使拆成多个块，仍然保留了所需的上下文信息：


```python
print(texts[1])
```
```json
{"paths": {"/api/v1/sessions/{session_id}": {"get": {"tags": {"0": "tracer-sessions"}, "summary": "Read Tracer Session", "description": "Get a specific session.", "operationId": "read_tracer_session_api_v1_sessions__session_id__get"}}}}
```

```python
# We can also look at the documents
docs[1]
```


```python
Document(page_content='{"paths": {"/api/v1/sessions/{session_id}": {"get": {"tags": ["tracer-sessions"], "summary": "Read Tracer Session", "description": "Get a specific session.", "operationId": "read_tracer_session_api_v1_sessions__session_id__get"}}}}')
```
