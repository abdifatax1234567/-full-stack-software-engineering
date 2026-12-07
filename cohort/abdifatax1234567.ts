interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "Abdifatah Aden",
    location: "Garissa",
    goals: ["Become a Full Stack Developer"],
    githubUrl: "https://github.com/abdifatax1234567"
};

function introduce(member: CohortMember): string {
    return `Hello, my name is ${member.name}. I come from ${member.location}, and my goal is to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
