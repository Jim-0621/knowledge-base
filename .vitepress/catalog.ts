interface Topic {
  id: string
  name: string
  groups: {
    title: string
    notes: { slug: string; title: string; summary: string }[]
  }[]
}

export const topics: Topic[] = [
  {
    id: 'java', name: 'Java',
    groups: [
      {
        title: '细分知识点',
        notes: [
          { slug: 'design_pattern', title: '设计模式', summary: '常用设计模式的思想、结构与实战写法。' },
          { slug: 'mysql_log', title: 'MySQL 日志', summary: 'redo log、undo log、binlog 的作用与刷盘机制。' },
          { slug: 'springcloud', title: 'SpringCloud', summary: '微服务组件、注册中心、网关与配置中心笔记。' },
        ],
      },
      {
        title: '面试八股',
        notes: [
          { slug: 'java_interview_key_points', title: 'Java 面试核心知识点', summary: '高频考点的自我梳理与总结。' },
          { slug: 'javaguide', title: 'JavaGuide', summary: 'JavaGuide 阅读笔记与要点摘录。' },
          { slug: 'xiaolincoding', title: '小林 Coding', summary: '操作系统、网络等图解知识的学习记录。' },
          { slug: 'javabetter', title: '面渣逆袭', summary: '八股文专题的整理与查漏补缺。' },
        ],
      },
    ],
  },
  {
    id: 'python', name: 'Python',
    groups: [{
      title: '目录',
      notes: [
        { slug: 'uv', title: 'UV 使用指南', summary: '新一代 Python 包与虚拟环境管理工具上手。' },
        { slug: 'bark', title: 'Bark 应用实践', summary: '天气推送、网页新公告推送等自动化实践。' },
      ],
    }],
  },
  {
    id: 'csharp', name: 'C#',
    groups: [{
      title: '目录',
      notes: [
        { slug: 'pda_debug', title: 'PDA 本地调试', summary: 'PDA 程序本地联调的环境准备与排错步骤。' },
      ],
    }],
  },
  {
    id: 'architect', name: '系统架构师',
    groups: [{
      title: '目录',
      notes: [
        { slug: 'key_points', title: '核心知识点', summary: '考纲主线知识的系统梳理。' },
        { slug: 'other_points', title: '补充知识点', summary: '易错、易混淆内容的补充记录。' },
      ],
    }],
  },
]

export const sidebar = Object.fromEntries(topics.map(({ id, name, groups }) => {
  const base = '/' + id + '/'
  const overview = { text: '概览', link: base }
  const sections = groups.map(({ title, notes }) => ({
    text: title,
    collapsed: false,
    items: notes.map(note => ({ text: note.title, link: base + note.slug })),
  }))
  return [base, sections.length === 1
    ? [{ text: name, items: [overview, ...sections[0].items] }]
    : [{ text: name, items: [overview] }, ...sections]]
}))
