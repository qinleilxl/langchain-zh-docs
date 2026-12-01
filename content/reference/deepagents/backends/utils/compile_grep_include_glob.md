---
source: https://reference.langchain.com/python/deepagents/backends/utils/compile_grep_include_glob
title: compile_grep_include_glob
kind: function
descriptionZh: 将用于筛选 grep 文件的 glob 模式编译为匹配器，行为与 ripgrep 的常见筛选规则相近。
qualifiedName: deepagents.backends.utils.compile_grep_include_glob
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/backends/utils.py#L251
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

将用于筛选 grep 文件的 glob 模式编译为匹配器，行为与 ripgrep 的常见筛选规则相近。无论是否安装 ripgrep，各后端都采用同一套规则；`grep(..., glob=...)` 和后端的 `glob()` 都使用它。

- 不含 `/` 的模式匹配任意深度的基本文件名。例如，`*.py` 可以匹配 `src/app/main.py`。
- 含 `/` 的模式匹配相对于 grep 搜索根目录的路径，支持 `**`。例如，`src/**/*.py` 可以匹配 `src/app/main.py`。
- 开头的 `/` 将匹配锚定在搜索根目录，因而会缩小范围。例如，`/*.py` 匹配 `top.py`，不匹配 `src/app/main.py`。
- 要匹配以点开头的名称，模式的对应片段也必须以 `.` 开头（不启用 `DOTMATCH`）；`**` 不进入以点开头的目录。因此，`*.yml` 可以匹配 `.github/workflows/ci.yml`，而 `**/*.yml` 不可以。

不支持用前导 `!` 排除匹配项。`!` 按字面字符处理，而不反转匹配结果，所以这些模式可能不同于 `rg --glob '!...'` 的结果。

## 签名 {#signature}

```python
def compile_grep_include_glob(pattern: str) -> Callable[[str], bool]: ...
```

## 参数 {#parameters}

- <span id="pattern"></span>`pattern`：用于限定搜索范围的 glob 模式。

## 返回值 {#returns}

返回一个接收相对搜索根目录的 POSIX 路径的判定函数。路径命中模式时返回 `True`。

## 异常 {#raises}

`InvalidGlobPatternError`：模式包含独立的 `..` 路径片段，或被 `wcmatch` 拒绝（例如花括号展开超出上限）。多数格式有误的模式（如 `*.{py`、`[a-`）不会抛出异常，而是编译后不匹配任何路径。
