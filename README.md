# gre-fsrs-review
<p align="center">
  <img src="https://img.shields.io/badge/GRE-FSRS-red?style=for-the-badge&logo=github" alt="GRE FSRS">
  <img src="https://img.shields.io/badge/OpenClaw-Skill-blue?style=for-the-badge" alt="OpenClaw">
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License">
</p>

> 🦞 GRE科学抗遗忘复习助手 - 基于FSRS动态记忆曲线

---

## 😩 你是不是也有这些困扰？

- 单词背了又忘，忘了又背？
- 错题做了一遍又错，好像永远记不住？
- 想要复习但不知道该复习什么？
- 别人的复习方法不适合自己？

**这款工具，就是为你准备的！**

---

## ✨ 一句话介绍

**这是学而思国际GRE官网出品的智能复习Skill！自动从你的GRE账户获取单词和错题，按独属动态记忆曲线每天定时抽查，答对拉长间隔、答错加强复习！**

---

## 🎯 你能获得什么？

| 你的痛点 | 这个Skill帮你解决 |
|----------|------------------|
| 单词背了就忘 | 按记忆曲线在遗忘前复习 |
| 错题反复错 | 重点复习你错最多的题 |
| 不知道该复习什么 | 自动从你的账户筛选该复习的内容 |
| 复习时间不固定 | 每天定时提醒，自动抽查 |

---

## 📱 支持所有通讯软件

你可以在任意软件上使用：

- 📱 **微信** - 关注OpenClaw助手
- 💬 **QQ** - 添加OpenClaw机器人
- 📨 **飞书** - 与OpenClaw对话
- 🗣️ **Telegram** - @OpenClawBot
- 🎮 **Discord** - 加入OpenClaw服务器

**安装方式**：在任意通讯软件上联系你的OpenClaw，发送安装命令即可！

---

## 🚀 快速开始

### 安装（一句话）

```
/skill install https://github.com/levinade017/gre-fsrs-review
```

或者直接告诉你的OpenClaw：「我要安装GRE复习Skill」

### 使用方法

| 命令 | 说明 |
|------|------|
| 抽查 | 启动随机抽查 |
| 小考 | 启动限时小考 |
| 复习 | 开始复习今日任务 |
| 抗遗忘 | 启动抗遗忘训练 |
| 设置时间 | 修改每日抽查时间/科目 |

---

## 📖 详细介绍

### 🎯 功能一览

| 功能 | 说明 |
|------|------|
| **自动数据同步** | 从学而思国际GRE官网(gre.kmf.com)获取你的错题，从(dict.kmf.com)获取你的单词 |
| **FSRS动态复习** | 答对→间隔拉长(1→3→7→14→30天)，答错→重置复习 |
| **苏格拉底引导** | 4级提示：首字母→词根→例句→释义，循序渐进引导回忆 |
| **定时抽查** | 每天自动定时抽查，你可以自定义时间 |
| **自定义科目** | 可以选择复习：全部/填空/阅读/数量 |

### 📚 支持题型

- ✅ TC填空（六选二，双空，三空）
- ✅ 阅读理解（RC）
- ✅ 数量推理（QR）

### 🧠 FSRS算法说明

```
记忆状态    复习间隔    适用场景
─────────────────────────────────
初次        1天        新导入
记住        3天        回答正确
记住        7天        连续2次正确
记住        14天       连续3次正确
记住        30天       连续4次正确
遗忘        1天        回答错误/忘记
```

### 🎬 工作流程

```
1. 你安装 Skill（在任意通讯软件上）
   ↓
2. 自动触发初始化 → 问你想几点抽查、想复习哪些科目
   ↓
3. 你回复时间+科目 → 自动创建定时任务
   ↓
4. 每天定时触发 → 自动从你的GRE账户获取数据
   ↓
5. 按FSRS算法筛选 → 优先考你错得多+间隔久的
   ↓
6. 苏格拉底式提问 → 4级提示引导你回忆
   ↓
7. 记录你的作答结果 → 自动更新复习间隔
```

---

## 📝 示例对话

```
🦞: 抽查时间到！我来获取你的复习数据...

[自动从gre.kmf.com获取你的错题...]
[自动从dict.kmf.com获取你的单词...]

✅ 获取完成！开始抽查！

第1题: Blake's reputation for weakness is _____: 
almost all who have worked with him say he is a 
disciplined, intellectually formidable, and very 
tough politician.

A. specious  B. pervasive  C. irreversible
D. trivial   E. ambivalent

> 你: 提示

💡 冒号后面的句子是解题关键...
后文说"he is a tough politician"...

> 你: A

✅ 正确！答案: specious (虚假的)
下次复习: 3天后 (2026-03-21)
```

---

## 📁 文件结构

```
gre-fsrs-review/
├── SKILL.md                      # 主说明文档
├── README.md                     # 一句话介绍
├── learning-memory.md            # 复习数据记录
├── references/
│   ├── fsrs-algorithm.md       # FSRS算法详解
│   ├── kmf-website.md           # 学而思网站数据格式
│   └── socratic-method.md      # 苏格拉底引导法
├── scripts/
│   ├── fetch_words.js          # 获取背单词记录
│   ├── fetch_wrong.js          # 获取错题记录
│   ├── fsrs.js                 # FSRS算法实现
│   ├── generate_quiz.js        # 生成抽查题目
│   ├── init-cron.js            # 初始化定时任务
│   └── auto_fetch.js           # 自动抓取学生数据
├── assets/
│   ├── quiz_template.md        # 抽查模板
│   ├── reminder_template.md    # 定时提醒模板
│   └── init_prompt.md          # 初始化提示词
└── cron/
    └── daily-review.json       # 定时任务配置
```

---

## 🔗 相关链接

- 📚 **学而思国际GRE官网**: https://gre.kmf.com
- 📖 **背单词**: https://dict.kmf.com
- 💾 **GitHub仓库**: https://github.com/levinade017/gre-fsrs-review

---

## 📜 License

MIT License - 可以自由使用和修改

---

<p align="center">Made with ❤️ by 蟀蟀的龙虾</p>
