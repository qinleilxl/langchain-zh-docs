---
source: https://reference.langchain.com/python/langgraph/pregel/_utils/get_new_channel_versions
title: get_new_channel_versions
kind: function
descriptionZh: 挑出本次版本映射中比此前更新的通道版本。
qualifiedName: langgraph.pregel._utils.get_new_channel_versions
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_utils.py#L27
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

挑出本次版本映射中比此前更新的通道版本。

## 签名 {#signature}

```python
def get_new_channel_versions(
    previous_versions: ChannelVersions, current_versions: ChannelVersions
) -> ChannelVersions: ...
```

## 参数 {#parameters}

- `previous_versions`：此前的通道版本映射。
- `current_versions`：当前的通道版本映射。

## 返回值 {#returns}

包含较新版本的映射。如果此前的映射为空，则返回当前映射。
