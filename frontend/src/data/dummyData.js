export const currentUser = {
  name: "Jane Tan",
  age: 22,
  email: "jane@email.com",
  bio: "Fresh grad looking for tech roles",
  skills: ["Python", "React", "SQL"],
  job_preference: "Technology",
  xp_points: 340,
  level: 2,
  streak_count: 5,
}

export const jobs = [
  { id: 1, title: "Software Engineer", company: "Tech Corp",
    salary_min: 4000, salary_max: 6000, industry: "Technology",
    job_type: "Full-time", skills_required: ["React", "Node.js"] },
  { id: 2, title: "Data Analyst", company: "Finance Co",
    salary_min: 3500, salary_max: 5000, industry: "Finance",
    job_type: "Full-time", skills_required: ["SQL", "Excel", "Python"] },
  { id: 3, title: "UX Designer", company: "Creative Agency",
    salary_min: 3000, salary_max: 4500, industry: "Design",
    job_type: "Full-time", skills_required: ["Figma", "Adobe XD"] },
]

export const courses = [
  { id: 1, title: "Python for Beginners", category: "Tech",
    difficulty: "Beginner", xp_reward: 200, estimated_minutes: 60 },
  { id: 2, title: "Interview Skills Masterclass", category: "Soft Skills",
    difficulty: "Beginner", xp_reward: 150, estimated_minutes: 45 },
  { id: 3, title: "Excel for Finance", category: "Finance",
    difficulty: "Intermediate", xp_reward: 180, estimated_minutes: 90 },
]

export const badges = [
  { id: 1, badge_name: "Profile Star", badge_icon: "⭐", description: "Completed your profile" },
  { id: 2, badge_name: "Quiz Master", badge_icon: "🧠", description: "Scored 100% on a quiz" },
  { id: 3, badge_name: "Streak Champion", badge_icon: "🔥", description: "7 day login streak" },
]

export const quizzes = [
  { id: 1, topic: "Interview Skills", question: "What does the STAR method stand for?",
    options: ["Speed Task Action Result", "Situation Task Action Result", "Skill Task Ability Result", "None of the above"],
    correct_answer: "Situation Task Action Result",
    explanation: "STAR helps structure answers to behavioral interview questions." },
  { id: 2, topic: "Interview Skills", question: "What should you research before an interview?",
    options: ["Only the job description", "The company, role, and industry", "Your interviewer's personal life", "Nothing"],
    correct_answer: "The company, role, and industry",
    explanation: "Researching shows genuine interest and helps you ask smart questions." },
]