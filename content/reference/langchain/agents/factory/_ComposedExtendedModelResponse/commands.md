---
source: "https://reference.langchain.com/python/langchain/agents/factory/_ComposedExtendedModelResponse/commands"
title: "commands"
kind: "attribute"
descriptionZh: "保存组合后的各层中间件命令。"
qualifiedName: "langchain.agents.factory._ComposedExtendedModelResponse.commands"
version: "1.5.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/langchain/agents/factory.py#L89"
licenseSource: "https://github.com/langchain-ai/langchain/blob/c2f4036e4c6ca45a8da8a42d8e07a25d2ea48b8f/libs/langchain_v1/LICENSE"
---

保存组合后的各层中间件命令。

## 签名 {#signature}

```python
commands: list[Command[Any]] = field(default_factory=list)
```

命令按从内层到外层的顺序累积。这是内部结果的字段；每个实例默认获得一个空列表。
