import {
  FiCode,
  FiServer,
  FiDatabase,
  FiBarChart2,
  FiPenTool,
  FiTool,
  FiMessageCircle,
  FiGitBranch,
  FiBriefcase,
  FiMail,
  FiLinkedin,
  FiGithub,
  FiAward,
} from 'react-icons/fi'
import { FaTree, FaFlask, FaBroom, FaGraduationCap, FaSchool } from 'react-icons/fa6'
import { PiSwordDuotone } from 'react-icons/pi'

const map = {
  code: FiCode,
  server: FiServer,
  data: FiBarChart2,
  chart: FiBarChart2,
  database: FiDatabase,
  design: FiPenTool,
  tools: FiTool,
  chat: FiMessageCircle,
  tree: FaTree,
  broom: FaBroom,
  flask: FaFlask,
  award: FiAward,
  grad: FaGraduationCap,
  school: FaSchool,
  briefcase: FiBriefcase,
  mail: FiMail,
  linkedin: FiLinkedin,
  github: FiGithub,
  branch: FiGitBranch,
  sword: PiSwordDuotone,
}

export default function Icon({ name, className = '' }) {
  const Cmp = map[name] || FiCode
  return <Cmp className={className} />
}
