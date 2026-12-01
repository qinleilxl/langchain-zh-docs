---
source: https://reference.langchain.com/python/langgraph/pregel/_io/map_command
title: map_command
kind: function
descriptionZh: 把图命令拆分成待处理写入。
qualifiedName: langgraph.pregel._io.map_command
version: 1.2.22
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/langgraph/langgraph/pregel/_io.py#L56
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/LICENSE
status: translated
---

把图命令拆分成待处理写入。

## 签名 {#signature}

```python
def map_command(cmd: Command) -> Iterator[tuple[str, str, Any]]: ...
```

## 参数 {#parameters}

- `cmd`：要处理的 [`Command`](https://reference.langchain.com/python/langgraph/types/Command)，可包含跳转目标、恢复值和状态更新。

## 返回值 {#returns}

依次产出 `(任务 ID, 通道, 值)` 三元组。跳转目标、恢复值和状态更新均以 `NULL_TASK_ID` 标记为本超步的输入。

## 异常 {#raises}

请求将命令交给父图时引发 `InvalidUpdateError`；跳转目标既不是节点名也不是 `Send` 时引发 `TypeError`。
