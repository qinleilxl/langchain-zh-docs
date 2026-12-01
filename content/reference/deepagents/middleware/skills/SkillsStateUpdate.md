---
source: https://reference.langchain.com/python/deepagents/middleware/skills/SkillsStateUpdate
title: SkillsStateUpdate
kind: class
descriptionZh: 技能中间件返回的状态更新。
qualifiedName: deepagents.middleware.skills.SkillsStateUpdate
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/skills.py#L392
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

技能中间件返回的状态更新。

## 签名 {#signature}

```python
SkillsStateUpdate()
```

## 继承 {#extends}

`TypedDict`

## 构造函数 {#constructors}

```python
__init__(
    skills_metadata: list[SkillMetadata],
    skills_load_errors: NotRequired[list[str]],
)
```

## 字段与属性 {#properties}

- <span id="member-skills_metadata-0"></span>[`skills_metadata`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsStateUpdate/skills_metadata)（`list[SkillMetadata]`）：要合并到状态中的已加载技能元数据列表。
- <span id="member-skills_load_errors-1"></span>[`skills_load_errors`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsStateUpdate/skills_load_errors)（`NotRequired[list[str]]`）：要合并到状态中的技能来源加载错误。
