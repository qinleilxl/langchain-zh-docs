---
source: https://reference.langchain.com/python/deepagents/middleware/skills/SkillsState
title: SkillsState
kind: class
descriptionZh: 技能中间件使用的状态结构。
qualifiedName: deepagents.middleware.skills.SkillsState
version: 0.7.38
sourceDate: 2026-11-14
codeSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/libs/deepagents/deepagents/middleware/skills.py#L353
licenseSource: https://github.com/langchain-ai/deepagents/blob/c858b3641b13fb3f40fe3a12515517b81fb8a744/LICENSE
status: translated
---

技能中间件使用的状态结构。

## 签名 {#signature}

```python
SkillsState()
```

## 继承 {#extends}

`AgentState`

## 字段与属性 {#properties}

- <span id="member-pinned_skills-0"></span>[`pinned_skills`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsState/pinned_skills)（`NotRequired[Annotated[list[str], OmitFromOutput, _append_skill_names]]`）：在下次调用模型前固定的技能名称。每个技能的 `SKILL.md` 去掉文件头元数据后，作为单独的 `HumanMessage` 加进会话。该消息是快照，之后修改文件不会改变旧消息；再次指定该技能则会追加一份新副本。按名称在 `skills_metadata` 中精确匹配。未加载或无法读取的技能会跳过，不报错。读取后此键会清空，后续运行必须再次指定才会固定。同一步的并行调用写入的技能会合并。
- <span id="member-skills_metadata-1"></span>[`skills_metadata`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsState/skills_metadata)（`NotRequired[Annotated[list[SkillMetadata] | None, OmitFromOutput]]`）：从配置来源加载的技能元数据，不会传给父智能体。缺失或为 `None` 表示尚未加载；设为 `None` 可要求下次运行重新加载。空列表表示已加载但没有找到技能。
- <span id="member-skills_load_errors-2"></span>[`skills_load_errors`](https://reference.langchain.com/python/deepagents/middleware/skills/SkillsState/skills_load_errors)（`NotRequired[Annotated[list[str], PrivateStateAttr]]`）：加载技能来源时遇到的错误，不会传给父智能体。

## 内部追踪 {#internal-state}

中间件用私有字段 `_skill_tools_disclosed` 记录最近一次模型调用看见的技能工具及来源技能。键已排序，记录不会传给父智能体，每次模型调用都会改写这份记录，即使结果为空。调用方请通过 [`disclosed_skill_tool_names`](https://reference.langchain.com/python/deepagents/middleware/skills/disclosed_skill_tool_names) 读取。
