# Agent-from-codex

用 TypeScript 从零实现的命令行 Coding Agent，接入 DeepSeek 的 Anthropic 兼容接口。

## 功能

- **Agent Loop**：流式输出，工具调用循环
- **工具**：读 / 写 / 编辑文件、查找文件、搜索内容、执行 PowerShell
- **权限**：危险命令拦截
- **上下文**：超限自动压缩，大结果落盘
- **记忆**：从 `.mini-memory/` 召回
- **Skill**：`.claude/skills/`，支持 `/名称` 触发和模型自动触发
- **MCP**：通过 stdio 接入外部工具服务器
- **Subagent**：只读子 Agent 做调研，返回总结
- **Goal**：`--goal` 由独立评估器判断目标是否达成，未达成则继续

## 快速开始

```bash
npm install
cp .env.example .env   # 填写 DEEPSEEK_API_KEY、DEEPSEEK_BASE_URL
```

```bash
npm start                                           # 交互模式
npm start -- "概括这个项目"                          # 单次运行
npm start -- --resume                               # 恢复上次会话
npm start -- --goal "done.txt 存在" 创建 done.txt    # 追踪目标
```

交互模式命令：`/clear` 清空历史，`/技能名 参数` 调用 Skill，`exit` 退出。

可选：在 `.env` 中设置 `MINI_MCP_SERVER=dist/mcp-server.js` 启用 MCP 示例服务器。
