---
source: "https://reference.langchain.com/python/langchain-text-splitters/base/Language"
title: "Language"
kind: "enum"
descriptionZh: "用于选择语言专用分隔规则的枚举。"
status: "translated"
qualifiedName: "langchain_text_splitters.base.Language"
version: "1.1.3"
sourceDate: "2026-11-14"
codeSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L448"
licenseSource: "https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/LICENSE"
---

用于选择语言专用分隔规则的枚举。

## 签名 {#signature}

~~~python
class Language(str, Enum): ...
~~~

## 继承 {#extends}

- `str`
- `Enum`

## 字段 {#properties}

- <span id="member-CPP-0"></span>[`CPP`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/CPP)：`Language.CPP` 选择 C++ 的分隔规则。
- <span id="member-GO-1"></span>[`GO`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/GO)：`Language.GO` 选择 Go 的分隔规则。
- <span id="member-JAVA-2"></span>[`JAVA`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/JAVA)：`Language.JAVA` 选择 Java 的分隔规则。
- <span id="member-KOTLIN-3"></span>[`KOTLIN`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/KOTLIN)：`Language.KOTLIN` 选择 Kotlin 的分隔规则。
- <span id="member-JS-4"></span>[`JS`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/JS)：`Language.JS` 选择 JavaScript 的分隔规则。
- <span id="member-TS-5"></span>[`TS`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/TS)：`Language.TS` 选择 TypeScript 的分隔规则。
- <span id="member-PHP-6"></span>[`PHP`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/PHP)：`Language.PHP` 选择 PHP 的分隔规则。
- <span id="member-PROTO-7"></span>[`PROTO`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/PROTO)：`Language.PROTO` 选择 Protocol Buffers 的分隔规则。
- <span id="member-PYTHON-8"></span>[`PYTHON`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/PYTHON)：`Language.PYTHON` 选择 Python 的分隔规则。
- <span id="member-R-9"></span>[`R`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/R)：`Language.R` 选择 R 的分隔规则。
- <span id="member-RST-10"></span>[`RST`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/RST)：`Language.RST` 选择 reStructuredText 的分隔规则。
- <span id="member-RUBY-11"></span>[`RUBY`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/RUBY)：`Language.RUBY` 选择 Ruby 的分隔规则。
- <span id="member-RUST-12"></span>[`RUST`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/RUST)：`Language.RUST` 选择 Rust 的分隔规则。
- <span id="member-SCALA-13"></span>[`SCALA`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/SCALA)：`Language.SCALA` 选择 Scala 的分隔规则。
- <span id="member-SWIFT-14"></span>[`SWIFT`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/SWIFT)：`Language.SWIFT` 选择 Swift 的分隔规则。
- <span id="member-MARKDOWN-15"></span>[`MARKDOWN`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/MARKDOWN)：`Language.MARKDOWN` 选择 Markdown 的分隔规则。
- <span id="member-LATEX-16"></span>[`LATEX`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/LATEX)：`Language.LATEX` 选择 LaTeX 的分隔规则。
- <span id="member-HTML-17"></span>[`HTML`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/HTML)：`Language.HTML` 选择 HTML 的分隔规则。
- <span id="member-SOL-18"></span>[`SOL`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/SOL)：`Language.SOL` 选择 Solidity 的分隔规则。
- <span id="member-CSHARP-19"></span>[`CSHARP`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/CSHARP)：`Language.CSHARP` 选择 C# 的分隔规则。
- <span id="member-COBOL-20"></span>[`COBOL`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/COBOL)：`Language.COBOL` 选择 COBOL 的分隔规则。
- <span id="member-C-21"></span>[`C`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/C)：`Language.C` 选择 C 的分隔规则。
- <span id="member-LUA-22"></span>[`LUA`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/LUA)：`Language.LUA` 选择 Lua 的分隔规则。
- <span id="member-PERL-23"></span>[`PERL`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/PERL)：`Language.PERL` 表示 Perl。当前版本尚未实现 Perl 分隔规则。
- <span id="member-HASKELL-24"></span>[`HASKELL`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/HASKELL)：`Language.HASKELL` 选择 Haskell 的分隔规则。
- <span id="member-ELIXIR-25"></span>[`ELIXIR`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/ELIXIR)：`Language.ELIXIR` 选择 Elixir 的分隔规则。
- <span id="member-POWERSHELL-26"></span>[`POWERSHELL`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/POWERSHELL)：`Language.POWERSHELL` 选择 PowerShell 的分隔规则。
- <span id="member-VISUALBASIC6-27"></span>[`VISUALBASIC6`](https://reference.langchain.com/python/langchain-text-splitters/base/Language/VISUALBASIC6)：`Language.VISUALBASIC6` 选择 Visual Basic 6 的分隔规则。

## 相关指南 {#related-docs}

- [按编程语言切分代码](https://docs.langchain.com/oss/integrations/splitters/code_splitter)

[在 GitHub 上查看固定版本的源码](https://github.com/langchain-ai/langchain/blob/e2db474707c90248f74b1398ea6f13883605f7e7/libs/text-splitters/langchain_text_splitters/base.py#L448)
