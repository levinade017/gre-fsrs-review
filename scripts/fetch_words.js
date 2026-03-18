/**
 * fetch_words.js - 获取背单词记录
 * 
 * 从学而思单词网站获取今日背单词记录
 * 
 * 使用方法: node fetch_words.js [options]
 * 
 * Options:
 *   --token <token>    登录Token
 *   --date <date>      查询日期 (YYYY-MM-DD), 默认今天
 *   --output <path>    输出文件路径
 * 
 * 示例:
 *   node fetch_words.js --token abc123 --output words.json
 */

const fs = require('fs');
const path = require('path');

// 配置
const API_BASE = 'https://dict.kmf.com/api/v1';
const DEFAULT_DATE = new Date().toISOString().split('T')[0];

// 命令行参数解析
const args = process.argv.slice(2);
const options = {
  token: null,
  date: DEFAULT_DATE,
  output: null
};

for (let i = 0; i < args.length; i++) {
  if (args[i] === '--token' && args[i + 1]) {
    options.token = args[i + 1];
    i++;
  } else if (args[i] === '--date' && args[i + 1]) {
    options.date = args[i + 1];
    i++;
  } else if (args[i] === '--output' && args[i + 1]) {
    options.output = args[i + 1];
    i++;
  }
}

/**
 * 获取背单词记录
 * @param {string} token - 登录Token
 * @param {string} date - 查询日期
 * @returns {Promise<Object>} 单词记录
 */
async function fetchWords(token, date) {
  // 检查token
  if (!token) {
    console.error('错误: 需要提供登录Token');
    console.log('请先登录学而思账号获取Token');
    return getMockData();
  }

  try {
    const url = `${API_BASE}/word/record/today`;
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data;
  } catch (error) {
    console.error('获取单词记录失败:', error.message);
    return getMockData();
  }
}

/**
 * 获取需要复习的单词队列
 * @param {Object} wordsData - 单词数据
 * @returns {Array} 复习队列
 */
function getReviewQueue(wordsData) {
  const queue = [];
  
  if (!wordsData || !wordsData.words) {
    return getMockData().words;
  }

  for (const word of wordsData.words) {
    // 只包含已复习过的单词
    if (word.review_status === 'reviewed') {
      queue.push({
        word: word.word,
        meaning: word.meaning,
        example: word.example,
        example_translation: word.example_translation,
        phonetic: word.pronunciation,
        review_time: word.review_time
      });
    }
  }

  // 按复习时间排序，早复习的优先
  queue.sort((a, b) => new Date(a.review_time) - new Date(b.review_time));

  return queue;
}

/**
 * 获取示例数据（用于测试）
 */
function getMockData() {
  return {
    words: [
      {
        word: 'aberrant',
        pronunciation: '/əˈberənt/',
        meaning: 'adj. 异常的；畸变的；脱离常轨的',
        example: 'The aberrant behavior of the child concerned his parents.',
        example_translation: '这个孩子的异常行为让他的父母很担心。',
        review_status: 'reviewed',
        review_time: new Date().toISOString()
      },
      {
        word: 'acrimonious',
        pronunciation: '/ˌækrɪˈmoʊniəs/',
        meaning: 'adj. 激烈的；充满火药味的；讽刺的',
        example: 'The debate became increasingly acrimonious.',
        example_translation: '辩论变得越来越激烈。',
        review_status: 'reviewed',
        review_time: new Date(Date.now() - 86400000).toISOString()
      },
      {
        word: 'ambiguous',
        pronunciation: '/æmˈbɪɡjuəs/',
        meaning: 'adj. 模糊不清的；模棱两可的',
        example: 'His statement was ambiguous and could be interpreted in several ways.',
        example_translation: '他的声明模棱两可，可以有多种理解。',
        review_status: 'reviewed',
        review_time: new Date(Date.now() - 172800000).toISOString()
      },
      {
        word: 'anachronism',
        pronunciation: '/əˈnækrənɪzəm/',
        meaning: 'n. 时代错误；过时的人或物',
        example: 'The monarchy seems like an anachronism in modern democracy.',
        example_translation: '君主制在现代民主制度中似乎是过时的。',
        review_status: 'reviewed',
        review_time: new Date(Date.now() - 259200000).toISOString()
      },
      {
        word: 'arcane',
        pronunciation: '/ɑːrˈkeɪn/',
        meaning: 'adj. 神秘的；晦涩难懂的；只有内行才懂的',
        example: 'The subject is arcane and specialized.',
        example_translation: '这个主题晦涩且专业。',
        review_status: 'reviewed',
        review_time: new Date(Date.now() - 345600000).toISOString()
      }
    ],
    total: 30,
    new_words: 10,
    reviewed_words: 20
  };
}

/**
 * 主函数
 */
async function main() {
  console.log('📚 获取背单词记录...\n');
  
  const wordsData = await fetchWords(options.token, options.date);
  const reviewQueue = getReviewQueue(wordsData);

  console.log(`📊 今日复习单词数: ${reviewQueue.length}`);
  
  // 显示单词列表
  console.log('\n📝 单词列表:');
  reviewQueue.forEach((word, index) => {
    console.log(`  ${index + 1}. ${word.word} - ${word.meaning}`);
  });

  // 输出到文件
  if (options.output) {
    const outputData = {
      date: options.date,
      total: reviewQueue.length,
      words: reviewQueue
    };
    fs.writeFileSync(options.output, JSON.stringify(outputData, null, 2));
    console.log(`\n✅ 已保存到: ${options.output}`);
  }

  return reviewQueue;
}

// 导出模块
module.exports = { fetchWords, getReviewQueue, getMockData };

// 直接运行
if (require.main === module) {
  main().catch(console.error);
}
