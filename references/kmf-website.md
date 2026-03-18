# 学而思网站数据格式

## 网站概述

- **GRE官网**: https://gre.kmf.com
- **单词网站**: https://dict.kmf.com
- **登录方式**: 支持手机号、邮箱登录

## 数据接口

### 1. 错题记录

**URL**: `https://gre.kmf.com/api/v1/profile/wrong`

**方法**: GET

**Headers**:
```
Authorization: Bearer <token>
Cookie: <session>
```

**响应格式**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "wrong_questions": [
      {
        "id": "q_12345",
        "question_id": 12345,
        "question_text": "The _______ nature of the debate made it difficult to reach a conclusion.",
        "options": [
          {"id": "A", "text": "acrimonious"},
          {"id": "B", "text": "ambiguous"},
          {"id": "C", "text": "trivial"},
          {"id": "D", "text": "superficial"}
        ],
        "correct_answer": "A",
        "explanation": "acrimonious 意为\"激烈的、充满火药味的\"，符合句意。",
        "word": "acrimonious",
        "word_meaning": "adj. 激烈的；充满火药味的",
        "wrong_time": "2024-01-15T14:30:00Z",
        "wrong_count": 2
      }
    ],
    "total": 50,
    "page": 1,
    "page_size": 20
  }
}
```

### 2. 背单词记录

**URL**: `https://dict.kmf.com/api/v1/word/record/today`

**方法**: GET

**Headers**:
```
Authorization: Bearer <token>
Cookie: <session>
```

**响应格式**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "words": [
      {
        "word": "aberrant",
        "pronunciation": "/əˈberənt/",
        "meaning": "adj. 异常的；畸变的；脱离常轨的",
        "example": "The aberrant behavior of the child concerned his parents.",
        "example_translation": "这个孩子的异常行为让他的父母很担心。",
        "review_status": "reviewed",
        "review_time": "2024-01-15T10:00:00Z"
      }
    ],
    "total": 30,
    "new_words": 10,
    "reviewed_words": 20
  }
}
```

### 3. 单词详情

**URL**: `https://dict.kmf.com/api/v1/word/<word>`

**方法**: GET

**响应格式**:
```json
{
  "code": 0,
  "message": "success",
  "data": {
    "word": "aberrant",
    "phonetic": "/əˈberənt/",
    "meaning": "adj. 异常的；畸变的；脱离常轨的",
    "root": "ab- (离开) + err (漫游) + -ant (形容词后缀)",
    "examples": [
      {
        "sentence": "The aberrant behavior of the child concerned his parents.",
        "translation": "这个孩子的异常行为让他的父母很担心。"
      }
    ],
    "synonyms": ["abnormal", "irregular", "deviant"],
    "level": "GRE3000"
  }
}
```

## 登录流程

### 方法1: 账号密码登录

**URL**: `https://dict.kmf.com/api/v1/auth/login`

**方法**: POST

**Body**:
```json
{
  "username": "手机号或邮箱",
  "password": "密码"
}
```

### 方法2: 验证码登录

**URL**: `https://dict.kmf.com/api/v1/auth/sms/login`

**方法**: POST

**Body**:
```json
{
  "phone": "手机号",
  "code": "验证码"
}
```

## 数据获取策略

### 方案1: 使用Puppeteer/Playwright模拟登录

1. 打开登录页面
2. 扫码或输入账号密码
3. 保存Cookie
4. 使用Cookie访问API

### 方案2: 手动导出

1. 用户手动登录网站
2. 导出错题记录为CSV
3. 放置到指定目录供脚本读取

### 方案3: 用户授权API

1. 用户提供Token
2. 脚本使用Token调用API

## 注意事项

1. 网站API可能随时变化，请以实际抓包为准
2. 需要处理登录态过期的情况
3. 建议增加重试机制和错误处理
4. 遵守网站robots.txt和服务条款
