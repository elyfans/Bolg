/** 项目数据结构 */
export interface Project {
  id: string
  name: string
  description: string
  image: string
  techStack: string[]
  liveUrl?: string
  repoUrl?: string
}

/** 项目列表，后续可直接在此添加或修改 */
export const projects: Project[] = [
  {
    id: '1',
    name: '示例项目',
    description: '这是一个示例项目，展示项目卡片的基本布局与信息结构。',
    image: '/vite.svg',
    techStack: ['React', 'TypeScript', 'Tailwind CSS'],
    liveUrl: '#',
    repoUrl: '#',
  },
]
