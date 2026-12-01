---
kind: "method"
source: "https://reference.langchain.com/python/langchain-core/indexing/base/RecordManager/alist_keys"
title: "alist_keys"
qualifiedName: "langchain_core.indexing.base.RecordManager.alist_keys"
descriptionZh: "异步按条件筛选并列出匹配的记录键。"
version: "1.8.0"
status: "translated"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/langchain_core/indexing/base.py#L197"
licenseSource: "https://github.com/langchain-ai/langchain/blob/a4b4a7b9a6d8b5eb2352e26e110f1b7beffc6f62/libs/core/LICENSE"
---

异步按条件筛选并列出匹配的记录键。

## 签名 {#signature}

~~~python
async def alist_keys(
        self,
        *,
        before: float | None = None,
        after: float | None = None,
        group_ids: Sequence[str] | None = None,
        limit: int | None = None,
    ) -> list[str]:
~~~

## 参数 {#parameters}

- <span id="before"></span>`before`：只返回在此时间之前更新的记录。
- <span id="after"></span>`after`：只返回在此时间之后更新的记录。
- <span id="group_ids"></span>`group_ids`：只返回匹配指定分组 ID 的记录。
- <span id="limit"></span>`limit`：限制最多返回多少条记录。

## 返回值 {#returns}

`list[str]`：符合条件的记录键列表。
