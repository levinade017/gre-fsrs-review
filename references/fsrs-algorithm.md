# FSRS算法说明

## 什么是FSRS？

FSRS (Free Spaced Repetition Scheduler) 是一个免费的开源间隔重复算法，由Open Spaced Repetition开发。它是SuperMemo-2 (SM-2) 算法的现代改进版本。

## 核心概念

### 1. 记忆状态 (Memory State)

每个记忆卡片有以下参数：
- **R (Retrievability)**: 可回忆性，0-100%表示记住的概率
- **S (Stability)**: 稳定性，天数表示记住后能保持的天数

### 2. 复习间隔 (Interval)

基于记忆状态计算下次复习时间：
- 初始间隔：1天
- 最短间隔：1天
- 最大间隔：365天

### 3. 复习评分 (Rating)

用户对记忆效果的评分：
- 0 - 完全忘记 (Forgot)
- 1 - 记起但困难 (Hard)
- 2 - 记住但有些犹豫 (Good)
- 3 - 轻松记住 (Easy)

## 简化版FSRS实现

为了简化实现，本Skill使用简化版FSRS算法：

### 复习间隔序列

```
1天 → 3天 → 7天 → 14天 → 30天 → 60天 → 120天
```

### 评分映射

| 用户反馈 | 评分 | 动作 |
|---------|------|------|
| 忘了 | 0 | 重置到1天 |
| 想了一下才想起来 | 1 | 保持当前间隔 |
| 记住了 | 2 | 前进到下一间隔 |
| 太简单了 | 3 | 跳过一个间隔 |

### 算法伪代码

```
function calculateNextReview(currentInterval, rating):
    if rating == 0:  // 忘了
        return 1
    else if rating == 1:  // 困难
        return currentInterval
    else if rating == 2:  // 良好
        return currentInterval * 2 + 1
    else:  // 简单
        return currentInterval * 2.5
```

## 本Skill中的应用

1. **单词记忆卡**: 每个单词记录其复习间隔和上次复习时间
2. **错题集**: 每道错题记录错误次数和类型
3. **动态调整**: 根据用户表现自动调整复习计划

## 数据存储

使用本地JSON文件存储复习数据：

```json
{
  "words": {
    "aberrant": {
      "interval": 3,
      "lastReview": "2024-01-15",
      "easeFactor": 2.5,
      "reviewCount": 5
    }
  },
  "wrongQuestions": {
    "q_12345": {
      "question": "...",
      "wrongCount": 2,
      "lastWrong": "2024-01-14"
    }
  }
}
```

## 参考资料

- FSRS官方仓库: https://github.com/open-spaced-repetition/fsrs
- Anki算法对比: https://github.com/open-spaced-repetition/comparing-srs-algorithms
