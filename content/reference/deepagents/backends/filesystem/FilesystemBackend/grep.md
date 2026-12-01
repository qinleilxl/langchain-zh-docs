---
source: https://reference.langchain.com/python/deepagents/backends/filesystem/FilesystemBackend/grep
title: grep
kind: method
descriptionZh: 在文件中搜索指定的字面文本。
qualifiedName: deepagents.backends.filesystem.FilesystemBackend.grep
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/filesystem.py#L638
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

在文件中搜索指定的字面文本。有 ripgrep 时优先使用；没有时改用 Python 实现。

## 签名 {#signature}

```python
def grep(
    self,
    pattern: str,
    path: str | None = None,
    glob: str | None = None,
    *,
    max_count: int | None = None,
    context_lines: int = 0,
) -> GrepResult: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：要查找的字面字符串，不作正则表达式解析。
- <span id="path"></span>`path`：要搜索的目录或文件路径，默认从当前工作目录开始。
- <span id="glob"></span>`glob`：可选的 glob 模式，只筛选文件名或路径，不筛选内容。
- <span id="max_count"></span>`max_count`：所有文件合计的匹配条数上限。传入 `None` 时不设上限；达到限制时停止搜索并标记 `truncated=True`。
- <span id="context_lines"></span>`context_lines`：在每个匹配行之前和之后分别附带的行数。此参数只存在于后端接口，智能体使用的 `grep` 工具（`GrepSchema`）不提供该参数，工具的结果不含上下文行。

## 返回值 {#returns}

返回 `GrepResult`，包含匹配项或错误。启用上下文后，如果某些已匹配文件无法再次读取，仍会返回匹配项，并在 `GrepResult.error` 报告读取失败。

## 异常 {#raises}

`ValueError`：`context_lines` 为负数。
