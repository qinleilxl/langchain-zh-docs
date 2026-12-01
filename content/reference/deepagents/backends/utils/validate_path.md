---
source: https://reference.langchain.com/python/deepagents/backends/utils/validate_path
title: validate_path
kind: function
descriptionZh: 校验并规范化虚拟文件系统路径。
qualifiedName: deepagents.backends.utils.validate_path
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L846
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

校验并规范化虚拟文件系统路径。

结果以 `/` 开头并统一使用正斜杠。校验会拒绝目录穿越片段和 Windows 盘符路径，以避免路径歧义。

## 签名 {#signature}

```python
def validate_path(path: str, *, allowed_prefixes: Sequence[str] | None = None) -> str: ...
```

## 参数 {#parameters}

- <span id="path"></span>`path`：需要校验和规范化的路径。
- <span id="allowed_prefixes"></span>`allowed_prefixes`：可选的允许前缀列表。指定时，规范化后的路径必须以其中一个前缀开头。

## 返回值 {#returns}

返回以 `/` 开头并使用正斜杠的规范路径。

## 异常 {#raises}

`ValueError`：路径含独立的 `..` 片段、以 `~` 开头、是 Windows 盘符路径，或指定了 `allowed_prefixes` 但是没有匹配任何前缀。

## 示例 {#examples}

```python
validate_path("foo/bar")  # Returns: "/foo/bar"
validate_path("/./foo//bar")  # Returns: "/foo/bar"
validate_path("../etc/passwd")  # Raises ValueError
validate_path(r"C:\\Users\\file.txt")  # Raises ValueError
validate_path("/data/file.txt", allowed_prefixes=["/data/"])  # OK
validate_path("/etc/file.txt", allowed_prefixes=["/data/"])  # Raises ValueError
```
