---
source: https://reference.langchain.com/python/langgraph/pregel/_validate/validate_graph
title: validate_graph
kind: function
descriptionZh: 校验 Pregel 图的节点、通道和中断配置。
qualifiedName: langgraph.pregel._validate.validate_graph
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_validate.py#L13
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

校验 Pregel 图的节点、通道和中断配置。

## 签名 {#signature}

```python
def validate_graph(
    nodes: Mapping[str, PregelNode],
    channels: dict[str, BaseChannel],
    managed: ManagedValueMapping,
    input_channels: str | Sequence[str],
    output_channels: str | Sequence[str],
    stream_channels: str | Sequence[str] | None,
    interrupt_after_nodes: All | Sequence[str],
    interrupt_before_nodes: All | Sequence[str],
) -> None: ...
```

## 参数 {#parameters}

- `nodes`：以名称索引的 Pregel 节点。
- `channels`：已声明的通道。
- `managed`：已声明的托管值。
- `input_channels`：外部输入写入的通道。
- `output_channels`：返回结果时读取的通道。
- `stream_channels`：流式输出所读取的通道；可为 `None`。
- `interrupt_after_nodes`：执行后中断的节点名序列，或代表所有节点的 `"*"`。
- `interrupt_before_nodes`：执行前中断的节点名序列，或代表所有节点的 `"*"`。

## 异常 {#raises}

名称使用了保留字、引用了不存在的节点或通道，或没有节点订阅任何指定的输入通道时，引发 `ValueError`。节点类型无效时引发 `TypeError`。
