---
source: "https://reference.langchain.com/python/langchain-anthropic/middleware/anthropic_tools/files_reducer"
title: "files_reducer"
kind: "function"
descriptionZh: "合并文件更新的自定义归约函数（reducer）。"
status: "translated"
qualifiedName: "langchain_anthropic.middleware.anthropic_tools.files_reducer"
version: "1.7.10"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/langchain_anthropic/middleware/anthropic_tools.py#L60"
licenseSource: "https://github.com/langchain-ai/langchain/blob/bbcdd568cd02b81e5ede5aa525744e79e67c2278/libs/partners/anthropic/LICENSE"
---

合并文件更新的自定义归约函数（reducer）。


## 签名 {#signature}


~~~python
files_reducer(
    left: dict[str, FileData] | None,
    right: dict[str, FileData | None],
) -> dict[str, FileData]
~~~


## 参数 {#parameters}

| 名称 | 类型 | 必填 | 说明 |
|---|---|---|---|
| <span id="left"></span>`left` | `dict[str, FileData] \| None` | 是 | 现有文件的字典。 |
| <span id="right"></span>`right` | `dict[str, FileData \| None]` | 是 | 要合并的新文件字典。值为 `None` 表示删除对应文件。 |

## 返回值 {#returns}


`dict[str, FileData]`

返回合并后的 `dict`。键相同时，右侧值覆盖左侧值。
