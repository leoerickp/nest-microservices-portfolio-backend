import { BACKEND_SKILLS, DBENGINES, FRONTEND_SKILLS, OTHER_SKILL } from "src/data/seed.data";
import { User } from "src/hard-skills/entities/user.entity";

export const loadBackEndSkill = (user: User) => {
    const dataSkills = [];
    for (const skill of BACKEND_SKILLS) {
        dataSkills.push({
            technology: skill.technology,
            selfRate: skill.selfRate,
            amountPrjs: skill.amountPrjs,
            knowledges: skill.knowledges.map(knowledge => ({ en: knowledge })),
            skillType: 'backend',
            imgUrl: skill.imgUrl,
            lastUpdateBy: user
        })
    }
    return dataSkills;
}
export const loadFrontEndSkill = (user: User) => {
    const dataSkills = [];
    for (const skill of FRONTEND_SKILLS) {
        dataSkills.push({
            technology: skill.technology,
            selfRate: skill.selfRate,
            amountPrjs: skill.amountPrjs,
            knowledges: skill.knowledges.map(knowledge => ({ en: knowledge })),
            skillType: 'frontend',
            imgUrl: skill.imgUrl,
            lastUpdateBy: user
        })
    }
    return dataSkills;
}
export const loadOtherSkill = (user: User) => {
    const dataSkills = [];
    for (const skill of OTHER_SKILL) {
        dataSkills.push({
            technology: skill.name,
            skillType: 'otherTech',
            imgUrl: skill.imgUrl,
            lastUpdateBy: user
        })
    }
    return dataSkills;
}
export const loadDbEnginesSkill = (user: User) => {
    const dataSkills = [];
    for (const skill of DBENGINES) {
        dataSkills.push({
            technology: skill.name,
            skillType: 'dbEngines',
            imgUrl: skill.imgUrl,
            knowledges: skill.knowledges.map(knowledge => ({ en: knowledge })),
            lastUpdateBy: user
        })
    }
    return dataSkills;
}