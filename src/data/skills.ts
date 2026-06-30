/** 技能项数据结构 */
export interface Skill {
  name: string
  category: string
}

/** 技能列表，后续可直接在此添加或修改 */
export const skills: Skill[] = [
  { name: 'React', category: '前端' },
  { name: 'TypeScript', category: '前端' },
  { name: 'Tailwind CSS', category: '前端' },
  { name: 'Node.js', category: '后端' },
]
