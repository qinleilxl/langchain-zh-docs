---
source: https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata
title: SkillMetadata
kind: class
descriptionZh: 依据 Agent Skills 规范 定义的技能元数据。
qualifiedName: deepagents.middleware.skills.SkillMetadata
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/skills.py#L288
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

依据 [Agent Skills 规范](https://agentskills.io/specification) 定义的技能元数据。

## 签名 {#signature}

```python
SkillMetadata()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    path: str,
    name: str,
    description: str,
    license: str | None,
    compatibility: str | None,
    metadata: dict[str, str],
    allowed_tools: list[str],
)
```

## 字段与属性 {#properties}

- <span id="member-path-0"></span>[`path`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata/path)（`str`）：`SKILL.md` 文件的路径。
- <span id="member-name-1"></span>[`name`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata/name)（`str`）：技能标识符，长度 1–64 个字符，只允许小写字母、数字和连字符 `-`。不能以连字符开头或结尾，不能含连续两个连字符 `--`，且必须与包含 `SKILL.md` 的目录同名。
- <span id="member-description-2"></span>[`description`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata/description)（`str`）：技能说明，长度 1–1024 个字符。应说明技能能做什么、何时使用，并包含有助于智能体识别适用任务的关键词。
- <span id="member-license-3"></span>[`license`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata/license)（`str | None`）：许可证名称，或对随技能提供的许可证文件的引用。
- <span id="member-compatibility-4"></span>[`compatibility`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata/compatibility)（`str | None`）：环境要求。若提供，长度为 1–500 个字符；仅在确有兼容性要求时填写。可写明面向的产品、所需软件包等。
- <span id="member-metadata-5"></span>[`metadata`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata/metadata)（`dict[str, str]`）：额外元数据，可由客户端按键值对保存规范未定义的属性。建议使用独特的键名，以免冲突。
- <span id="member-allowed_tools-6"></span>[`allowed_tools`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillMetadata/allowed_tools)（`list[str]`）：技能建议使用的工具，以空格分隔工具名。此字段仍属实验性功能。
