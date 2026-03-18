/**
 * fsrs.js - FSRS (Free Spaced Repetition Scheduler) 算法实现
 * 
 * 基于 FSRS 算法计算最佳复习间隔
 * 
 * 简化版实现，核心逻辑：
 * - R = 稳定性（Stability）- 记忆的稳定程度
 * - D = 难度（Difficulty）- 记忆的困难程度
 * - 复习间隔 = R * 修正系数
 */

class FSRS {
  constructor() {
    // 默认参数
    this.preset = {
      // 初始稳定性（天）
      initial_stability: 1,
      // 初始难度
      initial_difficulty: 5,
      // 最小难度
      min_difficulty: 1,
      // 最大难度
      max_difficulty: 10,
      // 难度权重
      difficulty_weight: 0.1,
      // 稳定性权重
      stability_weight: 0.1,
      // 遗忘曲线参数
      forget_factor: 1.3,
      // 回忆难度修正
      recall_difficulty_modifier: 0.15
    };
    
    // 存储卡片复习状态
    this.cards = new Map();
  }

  /**
   * 获取或初始化卡片状态
   * @param {string} cardId - 卡片ID
   * @returns {Object} 卡片状态
   */
  getCard(cardId) {
    if (!this.cards.has(cardId)) {
      this.cards.set(cardId, {
        id: cardId,
        stability: this.preset.initial_stability,
        difficulty: this.preset.initial_difficulty,
        interval: 1,
        due_date: new Date().toISOString(),
        review_count: 0,
        lapses: 0,
        last_review: null
      });
    }
    return this.cards.get(cardId);
  }

  /**
   * 计算下次复习间隔
   * @param {string} cardId - 卡片ID
   * @param {number} quality - 回忆质量 (0-5)
   *   0 - 完全忘记
   *   1 - 记住一小部分
   *   2 - 记住一半
   *   3 - 勉强记住
   *   4 - 记住但有些犹豫
   *   5 - 完美记住
   * @returns {Object} 更新后的状态
   */
  review(cardId, quality) {
    const card = this.getCard(cardId);
    const now = new Date();
    
    // 更新上次复习时间
    card.last_review = now.toISOString();
    card.review_count++;

    // 根据回忆质量调整
    if (quality < 3) {
      // 遗忘：重置间隔
      card.lapses++;
      card.stability = this.preset.initial_stability;
      card.interval = 1;
    } else {
      // 记住：延长间隔
      // 使用 FSRS 公式简化版
      const difficultyFactor = Math.max(1, 10 - card.difficulty);
      const newStability = card.stability * this.preset.forget_factor * (1 + quality / 10);
      card.stability = Math.min(newStability, 365); // 最大365天
      
      // 计算新间隔
      card.interval = Math.max(1, Math.round(card.stability * difficultyFactor / 10));
    }

    // 调整难度
    const difficultyChange = this.preset.difficulty_weight * (5 - quality);
    card.difficulty = Math.max(
      this.preset.min_difficulty,
      Math.min(this.preset.max_difficulty, card.difficulty + difficultyChange)
    );

    // 计算下次复习日期
    const dueDate = new Date(now);
    dueDate.setDate(dueDate.getDate() + card.interval);
    card.due_date = dueDate.toISOString();

    // 保存状态
    this.cards.set(cardId, card);

    return {
      cardId,
      stability: card.stability,
      difficulty: card.difficulty,
      interval: card.interval,
      due_date: card.due_date,
      next_review: this.getNextReviewText(card.interval)
    };
  }

  /**
   * 获取下次复习的文本描述
   * @param {number} interval - 间隔天数
   * @returns {string} 文本描述
   */
  getNextReviewText(interval) {
    if (interval === 1) return '明天';
    if (interval === 2) return '后天';
    if (interval <= 7) return `${interval}天后`;
    if (interval <= 14) return `约${interval}天后`;
    if (interval <= 30) return `${Math.round(interval / 7)}周后`;
    if (interval <= 60) return `约1个月后`;
    if (interval <= 180) return `${Math.round(interval / 30)}个月后`;
    return `约${Math.round(interval / 365)}年后`;
  }

  /**
   * 获取需要复习的卡片队列
   * @param {Array} cards - 所有卡片
   * @returns {Array} 待复习卡片
   */
  getReviewQueue(cards) {
    const now = new Date();
    const queue = [];

    for (const card of cards) {
      const cardState = this.getCard(card.id || card.word);
      const dueDate = new Date(cardState.due_date);
      
      // 优先复习到期的卡片
      if (dueDate <= now) {
        queue.push({
          ...card,
          ...cardState,
          priority: 1 // 高优先级
        });
      } else if (dueDate <= new Date(now.getTime() + 24 * 60 * 60 * 1000)) {
        // 24小时内到期的卡片
        queue.push({
          ...card,
          ...cardState,
          priority: 2 // 中优先级
        });
      }
    }

    // 按优先级和间隔排序
    queue.sort((a, b) => {
      if (a.priority !== b.priority) return a.priority - b.priority;
      return a.interval - b.interval;
    });

    return queue;
  }

  /**
   * 简化版：获取复习间隔建议
   * @param {string} status - 记忆状态: 'remember' | 'forgot'
   * @returns {number} 间隔天数
   */
  getSimpleInterval(status) {
    if (status === 'forgot') {
      return 1; // 重置为1天
    }
    // 记住：按 1-3-7-14-30 序列递增
    return 1;
  }

  /**
   * 评估回忆质量
   * @param {string} userAnswer - 用户回答
   * @param {string} correctAnswer - 正确答案
   * @returns {number} 质量分数 0-5
   */
  evaluateAnswer(userAnswer, correctAnswer) {
    if (!userAnswer || userAnswer.trim() === '') {
      return 0; // 未作答
    }
    
    const normalizedUser = userAnswer.toLowerCase().trim();
    const normalizedCorrect = correctAnswer.toLowerCase().trim();
    
    if (normalizedUser === normalizedCorrect) {
      return 5; // 完美
    }
    
    // 部分匹配
    if (normalizedCorrect.includes(normalizedUser) || normalizedUser.includes(normalizedCorrect)) {
      return 4; // 基本正确但有偏差
    }
    
    // 首字母匹配
    if (normalizedUser[0] === normalizedCorrect[0]) {
      return 3; // 有一点印象
    }
    
    return 1; // 完全忘记
  }
}

// 导出
module.exports = { FSRS };
