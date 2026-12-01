---
source: https://reference.langchain.com/python/langgraph.store/base/batch/AsyncBatchedBaseStore/aput
title: aput
kind: method
descriptionZh: 向后台队列提交新增或更新条目的操作，并等待写入完成。
qualifiedName: langgraph.store.base.batch.AsyncBatchedBaseStore.aput
version: 4.3.2
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/langgraph/store/base/batch.py#L134
licenseSource: https://github.com/langchain-ai/langgraph/blob/08a2016953789a4f579b4d36bd1967941ec62012/libs/checkpoint/LICENSE
status: translated
---

向后台队列提交新增或更新条目的操作，并等待写入完成。

参数含义见 [`BaseStore.aput()`](https://reference.langchain.com/python/langgraph.store/base/BaseStore/aput)。

## 签名 {#signature}

```python
async aput(
    self,
    namespace: tuple[str, ...],
    key: str,
    value: Mapping[str, Any],
    index: Literal[False] | list[str] | None = None,
    *,
    ttl: float | None | NotProvided = NOT_PROVIDED,
) -> None
```

## 参数 {#parameters}

- `namespace`（`tuple[str, ...]`）：此条目的分层命名空间，由字符串元组表示，例如 `("documents", "user123")`。
- `key`（`str`）：命名空间内的唯一标识，与命名空间共同确定条目的完整访问路径。
- `value`（`Mapping[str, Any]`）：要保存的数据映射；键必须是字符串，值必须可用 JSON 序列化。
- `index`（`Literal[False] | list[str] | None`）：控制语义搜索索引。默认 `None` 使用存储的 `fields` 配置；未配置索引时忽略该参数。`False` 禁止为该条目建立索引。字符串列表用于点选索引字段，可指定嵌套字段（`"metadata.title"`）、数组元素（`"chapters[*].content"`，逐个索引）和特定下标（`"authors[0].name"`）。
- `ttl`（`float | None | NotProvided`）：条目的生存时间，以分钟为单位，具体支持情况由存储适配器决定。省略时使用存储配置；`None` 表示永不过期。支持 TTL 的实现可在访问时刷新条目的计时，并在之后清理过期条目。默认情况下，计时可在读操作（`get`、`search`）和写操作（`put`、更新）中刷新。

## 返回值 {#returns}

`None`：不返回值。
