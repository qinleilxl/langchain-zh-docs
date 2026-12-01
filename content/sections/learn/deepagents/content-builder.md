---
title: Build a content builder agent
titleZh: 构建内容创作智能体
source: https://docs.langchain.com/oss/python/deepagents/content-builder
status: translated
descriptionZh: 使用 Managed Deep Agents 或 Deep Agents SDK 构建支持品牌语气、技能、子智能体和图片生成的创作智能体。
---

# 构建内容创作智能体

## 概览 {#overview}

本指南介绍如何用 [Deep Agents](/oss/python/deepagents/overview) 构建内容创作智能体。它加载品牌语气和技能，把调研委派给子智能体，起草博客或社交媒体内容，并生成配套图片。

构建完成后，智能体会：

1. 从品牌指令和技能文件夹加载语气及工作流程规则。
2. 通过 `web_search`，将网页调研委派给专用子智能体。
3. 根据加载的技能起草博客或社交媒体内容。
4. 用 Gemini 生成封面或社交媒体图片，并将文件保存在项目目录中。

完整可运行的 SDK 项目见 [content-builder-agent 示例](https://github.com/langchain-ai/deepagents/tree/main/examples/content-builder-agent)。

### 核心概念 {#key-concepts}

本教程涵盖：

- 通过品牌指令长期指定品牌语气和调研规则。Managed Deep Agents 使用[指令](/langsmith/python/managed-deep-agents-instructions)，SDK 使用[记忆文件](/oss/python/deepagents/memory)。
- 使用[技能](/oss/python/deepagents/skills)定义博客和社交媒体工作流程。
- 在写作前让[子智能体](/oss/python/deepagents/subagents)进行调研。
- 在 SDK 方案中通过[文件系统后端](/oss/python/deepagents/backends)读取和写入文件。
- 为搜索和图片生成编写自定义[工具](/oss/python/langchain/tools)。

## 前置条件 {#prerequisites}

准备以下服务的 API 密钥：

- Anthropic（Claude）或其他聊天模型提供商。
- Google（Gemini），用于通过 `gemini-2.5-flash-image` 生成图片。
- [Tavily](https://www.tavily.com/)，用于网页搜索，免费方案即可。
- [LangSmith](https://smith.langchain.com?utm_source=docs&utm_medium=cta&utm_campaign=langsmith-signup&utm_content=oss-deepagents-content-builder)，用于跟踪轨迹。使用 SDK 时可选，使用 Managed Deep Agents 时必需。

还需要 Python 3.11 或更高版本。

## 选择构建方式 {#choose-your-path}

用 [Managed Deep Agents](/langsmith/python/managed-deep-agents-overview)，无需管理基础设施即可运行生产智能体。如果想使用同一套 Deep Agents 能力并获得最大的灵活性，可以使用 Deep Agents SDK 自行托管，或运行自定义 [Agent Server](/langsmith/deployment)。

> [tab] Managed Deep Agents
>
> > [!NOTE]
> >
> > Managed Deep Agents 在 [LangSmith Cloud](/langsmith/cloud) 和[自有云（BYOC）](/langsmith/byoc)上处于[公开测试阶段](/langsmith/release-stages)。对于 BYOC，请使用 Managed Deep Agents CLI 和 SDK v0.10 或更高版本。
>
> Managed Deep Agents 会搭建项目并托管运行时。将品牌语气放进 `instructions.md`，将技能放进 `skills/`，在代码中声明工具和研究子智能体。执行本地 `mda dev` 时，图片工具将文件写入项目目录。
>
> ### 准备工作 {#setup}
>
> 继续之前，需要：
>
> - Python 和 `uv`。
> - 所选模型提供商的 API 密钥。
>
> **1. 创建项目**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uvx --from managed-deepagents mda init content-builder
> cd content-builder
> ```
>
> **2. 添加 API 密钥**
>
> 把聊天、图片、搜索和 LangSmith 的密钥加入 `.env`：
>
> ```text .env theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> ANTHROPIC_API_KEY=<ANTHROPIC_API_KEY>
> GOOGLE_API_KEY=<GOOGLE_API_KEY>
> TAVILY_API_KEY=<TAVILY_API_KEY>
> LANGSMITH_API_KEY=<LANGSMITH_API_KEY>
> ```
>
> 即使使用 Claude 聊天模型，Gemini 图片生成也仍然需要 `GOOGLE_API_KEY`。
>
> > [!WARNING]
> >
> > 不要把 `.env` 提交到版本控制。文件包含密钥。
>
> **3. 安装依赖**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv add tavily-python google-genai pillow
> ```
>
> ### 构建智能体 {#build-the-agent}
>
> **1. 添加工具**
>
> 创建搜索和图片工具。Markdown 调研笔记使用智能体文件系统（`write_file`）。本地运行 `mda dev` 时，封面和社交媒体图片会写入宿主机上的项目目录。
>
> 创建 `tools/content.py`：
>
> ```python tools/content.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from pathlib import Path
> from typing import Literal
>
> from langchain.tools import tool
>
> # Project root (parent of tools/)
> PROJECT_DIR = Path(__file__).resolve().parent.parent
>
>
> @tool
> def web_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news"] = "general",
> ) -> dict:
>     """Search the web for current information.
>
>     Args:
>         query: The search query (be specific and detailed)
>         max_results: Number of results to return (default: 5)
>         topic: "general" for most queries, "news" for current events
>
>     Returns:
>         Search results with titles, URLs, and content excerpts.
>     """
>     try:
>         from tavily import TavilyClient
>
>         api_key = os.environ.get("TAVILY_API_KEY")
>         if not api_key:
>             return {"error": "TAVILY_API_KEY not set"}
>
>         client = TavilyClient(api_key=api_key)
>         return client.search(query, max_results=max_results, topic=topic)
>     except Exception as e:
>         return {"error": f"Search failed: {e}"}
>
>
> @tool
> def generate_cover(prompt: str, slug: str) -> str:
>     """Generate a cover image for a blog post.
>
>     Args:
>         prompt: Detailed description of the image to generate.
>         slug: Blog post slug. Image saves to blogs/<slug>/hero.png
>     """
>     try:
>         from google import genai
>
>         client = genai.Client()
>         response = client.models.generate_content(
>             model="gemini-2.5-flash-image",
>             contents=[prompt],
>         )
>
>         for part in response.parts:
>             if part.inline_data is not None:
>                 image = part.as_image()
>                 output_path = PROJECT_DIR / "blogs" / slug / "hero.png"
>                 output_path.parent.mkdir(parents=True, exist_ok=True)
>                 image.save(str(output_path))
>                 return f"Image saved to {output_path}"
>
>         return "No image generated"
>     except Exception as e:
>         return f"Error: {e}"
>
>
> @tool
> def generate_social_image(prompt: str, platform: str, slug: str) -> str:
>     """Generate an image for a social media post.
>
>     Args:
>         prompt: Detailed description of the image to generate.
>         platform: Either "linkedin" or "tweets"
>         slug: Post slug. Image saves to <platform>/<slug>/image.png
>     """
>     try:
>         from google import genai
>
>         client = genai.Client()
>         response = client.models.generate_content(
>             model="gemini-2.5-flash-image",
>             contents=[prompt],
>         )
>
>         for part in response.parts:
>             if part.inline_data is not None:
>                 image = part.as_image()
>                 output_path = PROJECT_DIR / platform / slug / "image.png"
>                 output_path.parent.mkdir(parents=True, exist_ok=True)
>                 image.save(str(output_path))
>                 return f"Image saved to {output_path}"
>
>         return "No image generated"
>     except Exception as e:
>         return f"Error: {e}"
> ```
>
> **2. 添加品牌指令**
>
> 将始终生效的品牌语气和调研要求写入 `instructions.md`。Managed Deep Agents 会把它作为主智能体的系统提示词，相当于 SDK 的 `AGENTS.md` 或 `memory=` 参数，和[持久记忆](/langsmith/python/managed-deep-agents-memory)不同：
>
> ```markdown expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Content Writer Agent
>
> You are a content writer for a technology company. Your job is to create engaging, informative content that educates readers about AI, software development, and emerging technologies.
>
> ## Brand Voice
>
> - **Professional but approachable**: Write like a knowledgeable colleague, not a textbook
> - **Clear and direct**: Avoid jargon unless necessary; explain technical concepts simply
> - **Confident but not arrogant**: Share expertise without being condescending
> - **Engaging**: Use concrete examples, analogies, and stories to illustrate points
>
> ## Writing Standards
>
> 1. **Use active voice**: "The agent processes requests" not "Requests are processed by the agent"
> 2. **Lead with value**: Start with what matters to the reader, not background
> 3. **One idea per paragraph**: Keep paragraphs focused and scannable
> 4. **Concrete over abstract**: Use specific examples, numbers, and case studies
> 5. **End with action**: Every piece should leave the reader knowing what to do next
>
> ## Content Pillars
>
> Our content focuses on:
> - AI agents and automation
> - Developer tools and productivity
> - Software architecture and best practices
> - Emerging technologies and trends
>
> ## Formatting Guidelines
>
> - Use headers (H2, H3) to break up long content
> - Include code examples where relevant (with syntax highlighting)
> - Add bullet points for lists of 3+ items
> - Keep sentences under 25 words when possible
> - Include a clear call-to-action at the end
>
> ## Research Requirements
>
> Before writing on any topic:
> 1. Use the `researcher` subagent for in-depth topic research
> 2. Gather at least 3 credible sources
> 3. Identify the key points readers need to understand
> 4. Find concrete examples or case studies to illustrate concepts
> ```
>
> 部署时，Managed Deep Agents 会把这些指令同步到 [Context Hub](/langsmith/python/managed-deep-agents-context-hub)。
>
> **3. 添加技能**
>
> 创建 `skills/` 目录。每个技能使用独立文件夹，其中包含 `SKILL.md`。Managed Deep Agents 自动发现技能，无需传入 `skills=`。
>
> 创建 `skills/blog-post/SKILL.md`：
>
> ````md expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> ---
> name: blog-post
> description: Writes and structures long-form blog posts, creates tutorial outlines, and optimizes content for SEO with cover image generation. Use when the user asks to write a blog post, article, how-to guide, tutorial, technical writeup, thought leadership piece, or long-form content.
> ---
>
> # Blog Post Writing Skill
>
> ## Research First (Required)
>
> **Before writing any blog post, you MUST delegate research:**
>
> 1. Use the `task` tool with `subagent_type: "researcher"`
> 2. In the description, specify BOTH the topic AND where to save:
>
> ```
> task(
>     subagent_type="researcher",
>     description="Research [TOPIC]. Save findings to research/[slug].md"
> )
> ```
>
> Example:
> ```
> task(
>     subagent_type="researcher",
>     description="Research the current state of AI agents in 2025. Save findings to research/ai-agents-2025.md"
> )
> ```
>
> 3. After research completes, read the findings file before writing
>
> ## Output Structure (Required)
>
> **Every blog post MUST have both a post AND a cover image:**
>
> ```
> blogs/
> └── <slug>/
>     ├── post.md        # The blog post content
>     └── hero.png       # REQUIRED: Generated cover image
> ```
>
> Example: A post about "AI Agents in 2025" → `blogs/ai-agents-2025/`
>
> **You MUST complete both steps:**
> 1. Write the post to `blogs/<slug>/post.md`
> 2. Generate a cover image using `generate_image` and save to `blogs/<slug>/hero.png`
>
> **A blog post is NOT complete without its cover image.**
>
> ## Blog Post Structure
>
> Every blog post should follow this structure:
>
> ### 1. Hook (Opening)
> - Start with a compelling question, statistic, or statement
> - Make the reader want to continue
> - Keep it to 2-3 sentences
>
> ### 2. Context (The Problem)
> - Explain why this topic matters
> - Describe the problem or opportunity
> - Connect to the reader's experience
>
> ### 3. Main Content (The Solution)
> - Break into 3-5 main sections with H2 headers
> - Each section covers one key point
> - Include code examples, diagrams, or screenshots where helpful
> - Use bullet points for lists
>
> ### 4. Practical Application
> - Show how to apply the concepts
> - Include step-by-step instructions if applicable
> - Provide code snippets or templates
>
> ### 5. Conclusion & CTA
> - Summarize key takeaways (3 bullets max)
> - End with a clear call-to-action
> - Link to related resources
>
> ## Cover Image Generation
>
> After writing the post, generate a cover image using the `generate_cover` tool:
>
> ```
> generate_cover(prompt="A detailed description of the image...", slug="your-blog-slug")
> ```
>
> The tool saves the image to `blogs/<slug>/hero.png`.
>
> ### Writing Effective Image Prompts
>
> Structure your prompt with these elements:
>
> 1. **Subject**: What is the main focus? Be specific and concrete.
> 2. **Style**: Art direction (minimalist, isometric, flat design, 3D render, watercolor, etc.)
> 3. **Composition**: How elements are arranged (centered, rule of thirds, symmetrical)
> 4. **Color palette**: Specific colors or mood (warm earth tones, cool blues and purples, high contrast)
> 5. **Lighting/Atmosphere**: Soft diffused light, dramatic shadows, golden hour, neon glow
> 6. **Technical details**: Aspect ratio considerations, negative space for text overlay
>
> ### Example Prompts
>
> **For a technical blog post:**
> ```
> Isometric 3D illustration of interconnected glowing cubes representing AI agents, each cube has subtle circuit patterns. Cubes connected by luminous data streams. Deep navy background (#0a192f) with electric blue (#64ffda) and soft purple (#c792ea) accents. Clean minimal style, lots of negative space at top for title. Professional tech aesthetic.
> ```
>
> **For a tutorial/how-to:**
> ```
> Clean flat illustration of hands typing on a keyboard with abstract code symbols floating upward, transforming into lightbulbs and gears. Warm gradient background from soft coral to light peach. Friendly, approachable style. Centered composition with space for text overlay.
> ```
>
> **For thought leadership:**
> ```
> Abstract visualization of a human silhouette profile merging with geometric neural network patterns. Split composition - organic watercolor texture on left transitioning to clean vector lines on right. Muted sage green and warm terracotta color scheme. Contemplative, forward-thinking mood.
> ```
>
> ## SEO Considerations
>
> - Include the main keyword in the title and first paragraph
> - Use the keyword naturally 3-5 times throughout
> - Keep the title under 60 characters
> - Write a meta description (150-160 characters)
>
> ## Quality Checklist
>
> Before finishing:
> - [ ] Post saved to `blogs/<slug>/post.md`
> - [ ] Hero image generated at `blogs/<slug>/hero.png`
> - [ ] Hook grabs attention in first 2 sentences
> - [ ] Each section has a clear purpose
> - [ ] Conclusion summarizes key points
> - [ ] CTA tells reader what to do next
> ````
>
> 创建 `skills/social-media/SKILL.md`：
>
> ````md expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> ---
> name: social-media
> description: Drafts engaging social media posts, writes hooks, suggests hashtags, creates thread structures, and generates companion images. Use when the user asks to write a LinkedIn post, tweet, Twitter/X thread, social media caption, social post, or repurpose content for social platforms.
> ---
>
> # Social Media Content Skill
>
> ## Research First (Required)
>
> **Before writing any social media content, you MUST delegate research:**
>
> 1. Use the `task` tool with `subagent_type: "researcher"`
> 2. In the description, specify BOTH the topic AND where to save:
>
> ```
> task(
>     subagent_type="researcher",
>     description="Research [TOPIC]. Save findings to research/[slug].md"
> )
> ```
>
> Example:
> ```
> task(
>     subagent_type="researcher",
>     description="Research renewable energy trends in 2025. Save findings to research/renewable-energy.md"
> )
> ```
>
> 3. After research completes, read the findings file before writing
>
> ## Output Structure (Required)
>
> **Every social media post MUST have both content AND an image:**
>
> **LinkedIn posts:**
> ```
> linkedin/
> └── <slug>/
>     ├── post.md        # The post content
>     └── image.png      # REQUIRED: Generated visual
> ```
>
> **Twitter/X threads:**
> ```
> tweets/
> └── <slug>/
>     ├── thread.md      # The thread content
>     └── image.png      # REQUIRED: Generated visual
> ```
>
> Example: A LinkedIn post about "prompt engineering" → `linkedin/prompt-engineering/`
>
> **You MUST complete both steps:**
> 1. Write the content to the appropriate path
> 2. Generate an image using `generate_image` and save alongside the post
>
> **A social media post is NOT complete without its image.**
>
> ## Platform Guidelines
>
> ### LinkedIn
>
> **Format:**
> - 1,300 character limit (show more after ~210 chars)
> - First line is crucial - make it hook
> - Use line breaks for readability
> - 3-5 hashtags at the end
>
> **Tone:**
> - Professional but personal
> - Share insights and learnings
> - Ask questions to drive engagement
> - Use "I" and share experiences
>
> **Structure:**
> ```
> [Hook - 1 compelling line]
>
> [Empty line]
>
> [Context - why this matters]
>
> [Empty line]
>
> [Main insight - 2-3 short paragraphs]
>
> [Empty line]
>
> [Call to action or question]
>
> #hashtag1 #hashtag2 #hashtag3
> ```
>
> ### Twitter/X
>
> **Format:**
> - 280 character limit per tweet
> - Threads for longer content (use 1/🧵 format)
> - No more than 2 hashtags per tweet
>
> **Thread Structure:**
> ```
> 1/🧵 [Hook - the main insight]
>
> 2/ [Supporting point 1]
>
> 3/ [Supporting point 2]
>
> 4/ [Example or evidence]
>
> 5/ [Conclusion + CTA]
> ```
>
> ## Image Generation
>
> Every social media post needs an eye-catching image. Use the `generate_social_image` tool:
>
> ```
> generate_social_image(prompt="A detailed description...", platform="linkedin", slug="your-post-slug")
> ```
>
> The tool saves the image to `<platform>/<slug>/image.png`.
>
> ### Social Image Best Practices
>
> Social images need to work at small sizes in crowded feeds:
> - **Bold, simple compositions** - one clear focal point
> - **High contrast** - stands out when scrolling
> - **No text in image** - too small to read, platforms add their own
> - **Square or 4:5 ratio** - works across platforms
>
> ### Writing Effective Prompts
>
> Include these elements:
>
> 1. **Single focal point**: One clear subject, not a busy scene
> 2. **Bold style**: Vibrant colors, strong shapes, high contrast
> 3. **Simple background**: Solid color, gradient, or subtle texture
> 4. **Mood/energy**: Match the post tone (inspiring, urgent, thoughtful)
>
> ### Example Prompts
>
> **For an insight/tip post:**
> ```
> Single glowing lightbulb floating against a deep purple gradient background, lightbulb made of interconnected golden geometric lines, rays of soft light emanating outward. Minimal, striking, high contrast. Square composition.
> ```
>
> **For announcements/news:**
> ```
> Abstract rocket ship made of colorful geometric shapes launching upward with a trail of particles. Bright coral and teal color scheme against clean white background. Energetic, celebratory mood. Bold flat illustration style.
> ```
>
> **For thought-provoking content:**
> ```
> Two overlapping translucent circles, one blue one orange, creating a glowing intersection in the center. Represents collaboration or intersection of ideas. Dark charcoal background, soft ethereal glow. Minimalist and contemplative.
> ```
>
> ## Content Types
>
> ### Announcement Posts
> - Lead with the news
> - Explain the impact
> - Include link or next step
>
> ### Insight Posts
> - Share one specific learning
> - Explain the context briefly
> - Make it actionable
>
> ### Question Posts
> - Ask a genuine question
> - Provide your take first
> - Keep it focused on one topic
>
> ## Quality Checklist
>
> Before finishing:
> - [ ] Post saved to `linkedin/<slug>/post.md` or `tweets/<slug>/thread.md`
> - [ ] Image generated alongside the post
> - [ ] First line hooks attention
> - [ ] Content fits platform limits
> - [ ] Tone matches platform norms
> - [ ] Has clear CTA or question
> - [ ] Hashtags are relevant (not generic)
> ````
>
> **4. 创建智能体**
>
> 使用下面的完整文件替换脚手架生成的智能体入口。它创建一个带图片工具的智能体，并以代码内联方式定义具有 `web_search` 工具的研究子智能体。技能和指令从项目文件读取。
>
> 替换 `agent.py`：
>
> ```python agent.py theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from managed_deepagents import define_deep_agent
>
> from tools.content import generate_cover, generate_social_image, web_search
>
> researcher = {
>     "name": "researcher",
>     "description": (
>         "ALWAYS use this first to research any topic before writing content. "
>         "Searches the web for current information, statistics, and sources. "
>         "When delegating, tell it the topic AND the file path to save results "
>         "(e.g., 'Research renewable energy and save to research/renewable-energy.md')."
>     ),
>     "model": "anthropic:claude-haiku-4-5-20251001",
>     "system_prompt": """You are a research assistant. You have access to web_search and write_file tools.
>
> ## Your Tools
> - web_search(query, max_results=5, topic="general") - Search the web
> - write_file(file_path, content) - Save your findings
>
> ## Your Process
> 1. Use web_search to find information on the topic
> 2. Make 2-3 targeted searches with specific queries
> 3. Gather key statistics, quotes, and examples
> 4. Save findings to the file path specified in your task
>
> ## Important
> - The user will tell you WHERE to save the file - use that exact path
> - Always include source URLs in your findings
> - Keep findings concise but informative
> """,
>     "tools": [web_search],
> }
>
> agent = define_deep_agent(
>     name="content-builder",
>     model="anthropic:claude-sonnet-4-5-20250929",
>     tools=[generate_cover, generate_social_image],
>     subagents=[researcher],
> )
> ```
>
> ### 运行智能体 {#run-the-agent}
>
> **1. 在本地运行**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv sync
> uv run mda dev
> ```
>
> `mda dev` 会在 LangSmith Studio 打开智能体。可以发送这样的提示词：
>
> ```txt wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> Write a blog post about how AI agents are transforming software development
> ```
>
> 你会看到智能体加载技能，将调研委派给 `researcher`，写入 Markdown，再调用图片工具。详情见[用 LangSmith Studio 进行本地开发](/langsmith/python/managed-deep-agents-local-development)。
>
> **2. 部署（可选）**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv run mda deploy
> ```
>
> 详情见[部署](/langsmith/python/managed-deep-agents-deploy)。

> [tab] Deep Agents SDK
>
> 如果要自行托管智能体或运行自定义 [Agent Server](/langsmith/deployment)，请选择开源 SDK。本示例通过记忆文件、技能和子智能体定义指定行为，并使用 [FilesystemBackend](/oss/python/deepagents/backends)。
>
> ### 准备工作 {#setup-1}
>
> **1. 创建项目目录**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> mkdir content-builder-agent
> cd content-builder-agent
> ```
>
> **2. 安装依赖**
>
> ```bash pip wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> pip install deepagents google-genai pillow pyyaml rich tavily-python langchain
> ```
>
> ```bash uv wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> uv init
> uv add deepagents google-genai pillow pyyaml rich tavily-python langchain
> uv sync
> ```
>
> 在项目中将 `deepagents` 固定到受支持的版本范围，例如 `>=0.3.5,<0.4.0`，以匹配上游示例。
>
> **3. 设置 API 密钥**
>
> ```bash theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> export ANTHROPIC_API_KEY="your_anthropic_api_key"
> export GOOGLE_API_KEY="your_google_api_key"
> export TAVILY_API_KEY="your_tavily_api_key"           # Optional
> export LANGSMITH_API_KEY="your_langsmith_api_key"     # Optional
> ```
>
> ### 添加配置文件 {#add-configuration-files}
>
> **1. 添加 AGENTS.md**
>
> 在项目根目录创建 `AGENTS.md`。创建智能体时，将这个文件交给[记忆参数](/oss/python/deepagents/memory)，内容会加载到系统提示词，确保每次运行都应用品牌语气和调研要求：
>
> ```markdown expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Content Writer Agent
>
> You are a content writer for a technology company. Your job is to create engaging, informative content that educates readers about AI, software development, and emerging technologies.
>
> ## Brand Voice
>
> - **Professional but approachable**: Write like a knowledgeable colleague, not a textbook
> - **Clear and direct**: Avoid jargon unless necessary; explain technical concepts simply
> - **Confident but not arrogant**: Share expertise without being condescending
> - **Engaging**: Use concrete examples, analogies, and stories to illustrate points
>
> ## Writing Standards
>
> 1. **Use active voice**: "The agent processes requests" not "Requests are processed by the agent"
> 2. **Lead with value**: Start with what matters to the reader, not background
> 3. **One idea per paragraph**: Keep paragraphs focused and scannable
> 4. **Concrete over abstract**: Use specific examples, numbers, and case studies
> 5. **End with action**: Every piece should leave the reader knowing what to do next
>
> ## Content Pillars
>
> Our content focuses on:
> - AI agents and automation
> - Developer tools and productivity
> - Software architecture and best practices
> - Emerging technologies and trends
>
> ## Formatting Guidelines
>
> - Use headers (H2, H3) to break up long content
> - Include code examples where relevant (with syntax highlighting)
> - Add bullet points for lists of 3+ items
> - Keep sentences under 25 words when possible
> - Include a clear call-to-action at the end
>
> ## Research Requirements
>
> Before writing on any topic:
> 1. Use the `researcher` subagent for in-depth topic research
> 2. Gather at least 3 credible sources
> 3. Identify the key points readers need to understand
> 4. Find concrete examples or case studies to illustrate concepts
> ```
>
> 编辑 `AGENTS.md`，使它符合你的语气、内容主题和格式规范。
>
> **2. 添加 subagents.yaml**
>
> 创建 `subagents.yaml`，用它描述一个具备 Tavily `web_search` 工具的 `researcher` 子智能体：
>
> ```yaml subagents.yaml expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> # Subagent definitions
> # These are loaded by content_writer.py and wired up with tools
>
> researcher:
>   description: >
>     ALWAYS use this first to research any topic before writing content.
>     Searches the web for current information, statistics, and sources.
>     When delegating, tell it the topic AND the file path to save results
>     (e.g., 'Research renewable energy and save to research/renewable-energy.md').
>   model: anthropic:claude-haiku-4-5-20251001
>   system_prompt: |
>     You are a research assistant. You have access to web_search and write_file tools.
>
>     ## Your Tools
>     - web_search(query, max_results=5, topic="general") - Search the web
>     - write_file(file_path, content) - Save your findings
>
>     ## Your Process
>     1. Use web_search to find information on the topic
>     2. Make 2-3 targeted searches with specific queries
>     3. Gather key statistics, quotes, and examples
>     4. Save findings to the file path specified in your task
>
>     ## Important
>     - The user will tell you WHERE to save the file - use that exact path
>     - Always include source URLs in your findings
>     - Keep findings concise but informative
>   tools:
>     - web_search
> ```
>
> 创建深度智能体时会传入该文件。
>
> **3. 添加技能**
>
> 创建 `skills/` 目录。每个技能由单独文件夹以及其中的 `SKILL.md` 组成。文件包含 YAML 前置元数据（`name`、`description`）和技能指令。
>
> 创建 `skills/blog-post/SKILL.md`：
>
> ````md expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> ---
> name: blog-post
> description: Writes and structures long-form blog posts, creates tutorial outlines, and optimizes content for SEO with cover image generation. Use when the user asks to write a blog post, article, how-to guide, tutorial, technical writeup, thought leadership piece, or long-form content.
> ---
>
> # Blog Post Writing Skill
>
> ## Research First (Required)
>
> **Before writing any blog post, you MUST delegate research:**
>
> 1. Use the `task` tool with `subagent_type: "researcher"`
> 2. In the description, specify BOTH the topic AND where to save:
>
> ```
> task(
>     subagent_type="researcher",
>     description="Research [TOPIC]. Save findings to research/[slug].md"
> )
> ```
>
> Example:
> ```
> task(
>     subagent_type="researcher",
>     description="Research the current state of AI agents in 2025. Save findings to research/ai-agents-2025.md"
> )
> ```
>
> 3. After research completes, read the findings file before writing
>
> ## Output Structure (Required)
>
> **Every blog post MUST have both a post AND a cover image:**
>
> ```
> blogs/
> └── <slug>/
>     ├── post.md        # The blog post content
>     └── hero.png       # REQUIRED: Generated cover image
> ```
>
> Example: A post about "AI Agents in 2025" → `blogs/ai-agents-2025/`
>
> **You MUST complete both steps:**
> 1. Write the post to `blogs/<slug>/post.md`
> 2. Generate a cover image using `generate_image` and save to `blogs/<slug>/hero.png`
>
> **A blog post is NOT complete without its cover image.**
>
> ## Blog Post Structure
>
> Every blog post should follow this structure:
>
> ### 1. Hook (Opening)
> - Start with a compelling question, statistic, or statement
> - Make the reader want to continue
> - Keep it to 2-3 sentences
>
> ### 2. Context (The Problem)
> - Explain why this topic matters
> - Describe the problem or opportunity
> - Connect to the reader's experience
>
> ### 3. Main Content (The Solution)
> - Break into 3-5 main sections with H2 headers
> - Each section covers one key point
> - Include code examples, diagrams, or screenshots where helpful
> - Use bullet points for lists
>
> ### 4. Practical Application
> - Show how to apply the concepts
> - Include step-by-step instructions if applicable
> - Provide code snippets or templates
>
> ### 5. Conclusion & CTA
> - Summarize key takeaways (3 bullets max)
> - End with a clear call-to-action
> - Link to related resources
>
> ## Cover Image Generation
>
> After writing the post, generate a cover image using the `generate_cover` tool:
>
> ```
> generate_cover(prompt="A detailed description of the image...", slug="your-blog-slug")
> ```
>
> The tool saves the image to `blogs/<slug>/hero.png`.
>
> ### Writing Effective Image Prompts
>
> Structure your prompt with these elements:
>
> 1. **Subject**: What is the main focus? Be specific and concrete.
> 2. **Style**: Art direction (minimalist, isometric, flat design, 3D render, watercolor, etc.)
> 3. **Composition**: How elements are arranged (centered, rule of thirds, symmetrical)
> 4. **Color palette**: Specific colors or mood (warm earth tones, cool blues and purples, high contrast)
> 5. **Lighting/Atmosphere**: Soft diffused light, dramatic shadows, golden hour, neon glow
> 6. **Technical details**: Aspect ratio considerations, negative space for text overlay
>
> ### Example Prompts
>
> **For a technical blog post:**
> ```
> Isometric 3D illustration of interconnected glowing cubes representing AI agents, each cube has subtle circuit patterns. Cubes connected by luminous data streams. Deep navy background (#0a192f) with electric blue (#64ffda) and soft purple (#c792ea) accents. Clean minimal style, lots of negative space at top for title. Professional tech aesthetic.
> ```
>
> **For a tutorial/how-to:**
> ```
> Clean flat illustration of hands typing on a keyboard with abstract code symbols floating upward, transforming into lightbulbs and gears. Warm gradient background from soft coral to light peach. Friendly, approachable style. Centered composition with space for text overlay.
> ```
>
> **For thought leadership:**
> ```
> Abstract visualization of a human silhouette profile merging with geometric neural network patterns. Split composition - organic watercolor texture on left transitioning to clean vector lines on right. Muted sage green and warm terracotta color scheme. Contemplative, forward-thinking mood.
> ```
>
> ## SEO Considerations
>
> - Include the main keyword in the title and first paragraph
> - Use the keyword naturally 3-5 times throughout
> - Keep the title under 60 characters
> - Write a meta description (150-160 characters)
>
> ## Quality Checklist
>
> Before finishing:
> - [ ] Post saved to `blogs/<slug>/post.md`
> - [ ] Hero image generated at `blogs/<slug>/hero.png`
> - [ ] Hook grabs attention in first 2 sentences
> - [ ] Each section has a clear purpose
> - [ ] Conclusion summarizes key points
> - [ ] CTA tells reader what to do next
> ````
>
> 创建 `skills/social-media/SKILL.md`：
>
> ````md expandable wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> ---
> name: social-media
> description: Drafts engaging social media posts, writes hooks, suggests hashtags, creates thread structures, and generates companion images. Use when the user asks to write a LinkedIn post, tweet, Twitter/X thread, social media caption, social post, or repurpose content for social platforms.
> ---
>
> # Social Media Content Skill
>
> ## Research First (Required)
>
> **Before writing any social media content, you MUST delegate research:**
>
> 1. Use the `task` tool with `subagent_type: "researcher"`
> 2. In the description, specify BOTH the topic AND where to save:
>
> ```
> task(
>     subagent_type="researcher",
>     description="Research [TOPIC]. Save findings to research/[slug].md"
> )
> ```
>
> Example:
> ```
> task(
>     subagent_type="researcher",
>     description="Research renewable energy trends in 2025. Save findings to research/renewable-energy.md"
> )
> ```
>
> 3. After research completes, read the findings file before writing
>
> ## Output Structure (Required)
>
> **Every social media post MUST have both content AND an image:**
>
> **LinkedIn posts:**
> ```
> linkedin/
> └── <slug>/
>     ├── post.md        # The post content
>     └── image.png      # REQUIRED: Generated visual
> ```
>
> **Twitter/X threads:**
> ```
> tweets/
> └── <slug>/
>     ├── thread.md      # The thread content
>     └── image.png      # REQUIRED: Generated visual
> ```
>
> Example: A LinkedIn post about "prompt engineering" → `linkedin/prompt-engineering/`
>
> **You MUST complete both steps:**
> 1. Write the content to the appropriate path
> 2. Generate an image using `generate_image` and save alongside the post
>
> **A social media post is NOT complete without its image.**
>
> ## Platform Guidelines
>
> ### LinkedIn
>
> **Format:**
> - 1,300 character limit (show more after ~210 chars)
> - First line is crucial - make it hook
> - Use line breaks for readability
> - 3-5 hashtags at the end
>
> **Tone:**
> - Professional but personal
> - Share insights and learnings
> - Ask questions to drive engagement
> - Use "I" and share experiences
>
> **Structure:**
> ```
> [Hook - 1 compelling line]
>
> [Empty line]
>
> [Context - why this matters]
>
> [Empty line]
>
> [Main insight - 2-3 short paragraphs]
>
> [Empty line]
>
> [Call to action or question]
>
> #hashtag1 #hashtag2 #hashtag3
> ```
>
> ### Twitter/X
>
> **Format:**
> - 280 character limit per tweet
> - Threads for longer content (use 1/🧵 format)
> - No more than 2 hashtags per tweet
>
> **Thread Structure:**
> ```
> 1/🧵 [Hook - the main insight]
>
> 2/ [Supporting point 1]
>
> 3/ [Supporting point 2]
>
> 4/ [Example or evidence]
>
> 5/ [Conclusion + CTA]
> ```
>
> ## Image Generation
>
> Every social media post needs an eye-catching image. Use the `generate_social_image` tool:
>
> ```
> generate_social_image(prompt="A detailed description...", platform="linkedin", slug="your-post-slug")
> ```
>
> The tool saves the image to `<platform>/<slug>/image.png`.
>
> ### Social Image Best Practices
>
> Social images need to work at small sizes in crowded feeds:
> - **Bold, simple compositions** - one clear focal point
> - **High contrast** - stands out when scrolling
> - **No text in image** - too small to read, platforms add their own
> - **Square or 4:5 ratio** - works across platforms
>
> ### Writing Effective Prompts
>
> Include these elements:
>
> 1. **Single focal point**: One clear subject, not a busy scene
> 2. **Bold style**: Vibrant colors, strong shapes, high contrast
> 3. **Simple background**: Solid color, gradient, or subtle texture
> 4. **Mood/energy**: Match the post tone (inspiring, urgent, thoughtful)
>
> ### Example Prompts
>
> **For an insight/tip post:**
> ```
> Single glowing lightbulb floating against a deep purple gradient background, lightbulb made of interconnected golden geometric lines, rays of soft light emanating outward. Minimal, striking, high contrast. Square composition.
> ```
>
> **For announcements/news:**
> ```
> Abstract rocket ship made of colorful geometric shapes launching upward with a trail of particles. Bright coral and teal color scheme against clean white background. Energetic, celebratory mood. Bold flat illustration style.
> ```
>
> **For thought-provoking content:**
> ```
> Two overlapping translucent circles, one blue one orange, creating a glowing intersection in the center. Represents collaboration or intersection of ideas. Dark charcoal background, soft ethereal glow. Minimalist and contemplative.
> ```
>
> ## Content Types
>
> ### Announcement Posts
> - Lead with the news
> - Explain the impact
> - Include link or next step
>
> ### Insight Posts
> - Share one specific learning
> - Explain the context briefly
> - Make it actionable
>
> ### Question Posts
> - Ask a genuine question
> - Provide your take first
> - Keep it focused on one topic
>
> ## Quality Checklist
>
> Before finishing:
> - [ ] Post saved to `linkedin/<slug>/post.md` or `tweets/<slug>/thread.md`
> - [ ] Image generated alongside the post
> - [ ] First line hooks attention
> - [ ] Content fits platform limits
> - [ ] Tone matches platform norms
> - [ ] Has clear CTA or question
> - [ ] Hashtags are relevant (not generic)
> ````
>
> 这些技能让智能体先调用 `researcher`，再把 Markdown 写到 `blogs/`、`linkedin/` 或 `tweets/` 下，并调用 `generate_cover` 或 `generate_social_image` 生成图片。
>
> ### 构建脚本 {#build-the-script}
>
> 在项目根目录创建 `content_writer.py`。以下各部分应按顺序放在同一个文件里。
>
> **1. 添加工具**
>
> 研究子智能体使用 Tavily 搜索。博客与社交媒体流程使用 Gemini 生成图片。后续创建智能体时，`load_subagents` 会读取 `subagents.yaml`，将工具名称解析为这里定义的函数。
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import os
> from pathlib import Path
> from typing import Literal
>
> import yaml
> from langchain.tools import tool
>
> EXAMPLE_DIR = Path(__file__).parent
>
>
> @tool
> def web_search(
>     query: str,
>     max_results: int = 5,
>     topic: Literal["general", "news"] = "general",
> ) -> dict:
>     """Search the web for current information.
>
>     Args:
>         query: The search query (be specific and detailed)
>         max_results: Number of results to return (default: 5)
>         topic: "general" for most queries, "news" for current events
>
>     Returns:
>         Search results with titles, URLs, and content excerpts.
>     """
>     try:
>         from tavily import TavilyClient
>
>         api_key = os.environ.get("TAVILY_API_KEY")
>         if not api_key:
>             return {"error": "TAVILY_API_KEY not set"}
>
>         client = TavilyClient(api_key=api_key)
>         return client.search(query, max_results=max_results, topic=topic)
>     except Exception as e:
>         return {"error": f"Search failed: {e}"}
>
>
> @tool
> def generate_cover(prompt: str, slug: str) -> str:
>     """Generate a cover image for a blog post.
>
>     Args:
>         prompt: Detailed description of the image to generate.
>         slug: Blog post slug. Image saves to blogs/<slug>/hero.png
>     """
>     try:
>         from google import genai
>
>         client = genai.Client()
>         response = client.models.generate_content(
>             model="gemini-2.5-flash-image",
>             contents=[prompt],
>         )
>
>         for part in response.parts:
>             if part.inline_data is not None:
>                 image = part.as_image()
>                 output_path = EXAMPLE_DIR / "blogs" / slug / "hero.png"
>                 output_path.parent.mkdir(parents=True, exist_ok=True)
>                 image.save(str(output_path))
>                 return f"Image saved to {output_path}"
>
>         return "No image generated"
>     except Exception as e:
>         return f"Error: {e}"
>
>
> @tool
> def generate_social_image(prompt: str, platform: str, slug: str) -> str:
>     """Generate an image for a social media post.
>
>     Args:
>         prompt: Detailed description of the image to generate.
>         platform: Either "linkedin" or "tweets"
>         slug: Post slug. Image saves to <platform>/<slug>/image.png
>     """
>     try:
>         from google import genai
>
>         client = genai.Client()
>         response = client.models.generate_content(
>             model="gemini-2.5-flash-image",
>             contents=[prompt],
>         )
>
>         for part in response.parts:
>             if part.inline_data is not None:
>                 image = part.as_image()
>                 output_path = EXAMPLE_DIR / platform / slug / "image.png"
>                 output_path.parent.mkdir(parents=True, exist_ok=True)
>                 image.save(str(output_path))
>                 return f"Image saved to {output_path}"
>
>         return "No image generated"
>     except Exception as e:
>         return f"Error: {e}"
>
>
> def load_subagents(config_path: Path) -> list:
>     """Load subagent definitions from YAML and wire up tools.
>
>     Unlike `memory` and `skills`, deep agents do not load subagents from files by default.
>     This helper externalizes configuration so you can edit YAML without changing Python code.
>     """
>     available_tools = {
>         "web_search": web_search,
>     }
>
>     with open(config_path) as f:
>         config = yaml.safe_load(f)
>
>     subagents = []
>     for name, spec in config.items():
>         subagent = {
>             "name": name,
>             "description": spec["description"],
>             "system_prompt": spec["system_prompt"],
>         }
>         if "model" in spec:
>             subagent["model"] = spec["model"]
>         if "tools" in spec:
>             subagent["tools"] = [available_tools[t] for t in spec["tools"]]
>         subagents.append(subagent)
>
>     return subagents
> ```
>
> **2. 创建智能体**
>
> 调用 [`create_deep_agent`](https://reference.langchain.com/python/deepagents/graph/create_deep_agent) 创建深度智能体时，传入记忆文件路径、技能目录、图片工具、YAML 中定义的子智能体，以及以示例目录为根的 [FilesystemBackend](/oss/python/deepagents/backends)，确保 `./AGENTS.md` 与 `./skills/` 等相对路径能正确解析。
>
> ```python Google theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
>
> def create_content_writer():
>     """Create a content writer agent configured by filesystem files."""
>     return create_deep_agent(
>         model="google_genai:gemini-4-hydrogen",
>         memory=["./AGENTS.md"],
>         skills=["./skills/"],
>         tools=[generate_cover, generate_social_image],
>         subagents=load_subagents(EXAMPLE_DIR / "subagents.yaml"),
>         backend=FilesystemBackend(root_dir=EXAMPLE_DIR),
>     )
> ```
>
> ```python OpenAI theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
>
> def create_content_writer():
>     """Create a content writer agent configured by filesystem files."""
>     return create_deep_agent(
>         model="openai:gpt-6.1-sol",
>         memory=["./AGENTS.md"],
>         skills=["./skills/"],
>         tools=[generate_cover, generate_social_image],
>         subagents=load_subagents(EXAMPLE_DIR / "subagents.yaml"),
>         backend=FilesystemBackend(root_dir=EXAMPLE_DIR),
>     )
> ```
>
> ```python Anthropic theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
>
> def create_content_writer():
>     """Create a content writer agent configured by filesystem files."""
>     return create_deep_agent(
>         model="anthropic:claude-sonnet-5",
>         memory=["./AGENTS.md"],
>         skills=["./skills/"],
>         tools=[generate_cover, generate_social_image],
>         subagents=load_subagents(EXAMPLE_DIR / "subagents.yaml"),
>         backend=FilesystemBackend(root_dir=EXAMPLE_DIR),
>     )
> ```
>
> ```python OpenRouter theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
>
> def create_content_writer():
>     """Create a content writer agent configured by filesystem files."""
>     return create_deep_agent(
>         model="openrouter:z-ai/glm-5.2",
>         memory=["./AGENTS.md"],
>         skills=["./skills/"],
>         tools=[generate_cover, generate_social_image],
>         subagents=load_subagents(EXAMPLE_DIR / "subagents.yaml"),
>         backend=FilesystemBackend(root_dir=EXAMPLE_DIR),
>     )
> ```
>
> ```python Fireworks theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
>
> def create_content_writer():
>     """Create a content writer agent configured by filesystem files."""
>     return create_deep_agent(
>         model="fireworks:accounts/fireworks/models/glm-5p2",
>         memory=["./AGENTS.md"],
>         skills=["./skills/"],
>         tools=[generate_cover, generate_social_image],
>         subagents=load_subagents(EXAMPLE_DIR / "subagents.yaml"),
>         backend=FilesystemBackend(root_dir=EXAMPLE_DIR),
>     )
> ```
>
> ```python Baseten theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
>
> def create_content_writer():
>     """Create a content writer agent configured by filesystem files."""
>     return create_deep_agent(
>         model="baseten:zai-org/GLM-5.2",
>         memory=["./AGENTS.md"],
>         skills=["./skills/"],
>         tools=[generate_cover, generate_social_image],
>         subagents=load_subagents(EXAMPLE_DIR / "subagents.yaml"),
>         backend=FilesystemBackend(root_dir=EXAMPLE_DIR),
>     )
> ```
>
> ```python Ollama theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> from deepagents import create_deep_agent
> from deepagents.backends import FilesystemBackend
>
>
> def create_content_writer():
>     """Create a content writer agent configured by filesystem files."""
>     return create_deep_agent(
>         model="ollama:north-mini-code-1.0",
>         memory=["./AGENTS.md"],
>         skills=["./skills/"],
>         tools=[generate_cover, generate_social_image],
>         subagents=load_subagents(EXAMPLE_DIR / "subagents.yaml"),
>         backend=FilesystemBackend(root_dir=EXAMPLE_DIR),
>     )
> ```
>
> **3. 添加入口**
>
> 使用一条用户消息调用智能体，验证它能正常工作：
>
> ```python theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> import sys
>
> from langchain.messages import HumanMessage
>
> if __name__ == "__main__":
>     task = (
>         " ".join(sys.argv[1:])
>         if len(sys.argv) > 1
>         else "Write a blog post about how AI agents are transforming software development"
>     )
>
>     agent = create_content_writer()
>     result = agent.invoke(
>         {"messages": [HumanMessage(content=task)]},
>         config={"configurable": {"thread_id": "content-builder-demo"}},
>     )
>
>     for msg in result.get("messages", []):
>         if hasattr(msg, "content") and msg.content:
>             print(msg.content)
> ```
>
> ### 运行智能体 {#run-the-agent-1}
>
> > [!WARNING]
> >
> > 文件系统后端能读取、写入和删除 `root_dir` 下的文件。请仅在专用目录中运行，并在发布前审阅生成的内容。
>
> 在项目目录中运行智能体时，可以不传参数，也可以把提示词作为参数传入：
>
> ```bash Default wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> python content_writer.py
> ```
>
> ```bash With prompt wrap theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> python content_writer.py Write a blog post about prompt engineering
> ```
>
> 如果设置了 `LANGSMITH_API_KEY`，可以在 [LangSmith](/langsmith/observability) 中检查运行。
>
> ### 输出 {#output}
>
> 成功后生成的产物会写入系统临时目录。在 macOS 或 Linux 上通常位于 `/tmp/` 下，而不在项目文件旁边：
>
> ```text theme={"theme":{"light":"catppuccin-latte","dark":"catppuccin-mocha"}}
> blogs/
> └── prompt-engineering/
>     ├── post.md
>     └── hero.png
> research/
> └── prompt-engineering.md
> ```
>
> 文件路径遵循 `SKILL.md` 中的技能指令。
>
> ### 完整代码 {#full-code}
>
> 在 GitHub 浏览[完整的 content-builder-agent 示例](https://github.com/langchain-ai/deepagents/tree/main/examples/content-builder-agent)，包括基于 Rich 的流式输出界面。

## 后续步骤 {#next-steps}

- 在 `instructions.md`（Managed Deep Agents）或 `AGENTS.md`（SDK）中编辑品牌规则。
- 为新的内容类型在 `skills/<name>/SKILL.md` 中添加技能。
- 使用 SDK 时，在 `subagents.yaml` 添加子智能体，并在 `load_subagents` 注册工具；使用 Managed Deep Agents 时，编辑 `agent.py` 或 `agent.ts` 内联定义的 `researcher`。
- 阅读[子智能体](/oss/python/deepagents/subagents)、[技能](/oss/python/deepagents/skills)和[自定义](/oss/python/deepagents/customization)。
- 继续了解 [Managed Deep Agents](/langsmith/python/managed-deep-agents-overview) 和[从 Deep Agents 迁移](/langsmith/python/managed-deep-agents-migrate)。

***

[连接此文档](/use-these-docs)，让你选择的智能体通过 MCP 实时查阅并回答问题。

[在 GitHub 上编辑此页](https://github.com/langchain-ai/docs/edit/main/src/oss/deepagents/content-builder.mdx)，或[提交议题](https://github.com/langchain-ai/docs/issues/new/choose)。
