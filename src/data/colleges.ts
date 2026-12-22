export const collegeIntro = "InteractUp partners with colleges through its National Committees to bring verified campus visibility, student-support R&D, live industry projects, curated internships and international delegation pathways to students of every stream.";
export const collegeReasons = [
  { title: "Student growth", detail: "Students build soft skills, speaking and leadership through free competitions and peer circles." },
  { title: "Campus visibility", detail: "The campus gets visibility through national competitions and live industry projects." },
  { title: "Career pathways", detail: "Students get career pathways through internships and international exposure." },
] as const;
export const collegeBenefits = [
  { title: "Campus Competitions", detail: "Structured competitions that build soft skills and leadership for every discipline." },
  { title: "R&D Integration", detail: "InteractUp researches new skill workflows. Campus management can collaborate and deploy proven student-support techniques." },
  { title: "Campus Live Projects", detail: "Industry projects brought to campus, tailored to campus needs." },
  { title: "Campus Internships", detail: "Curated pathways aligned to campus schedules and specialisations." },
  { title: "International Delegation Exposure", detail: "Monthly global meets; selected students get delegation opportunities." },
  { title: "Campus Immersion Programs", detail: "Including the flagship New Delhi Edition." },
  { title: "More Benefits", detail: "New national initiatives and summits are disclosed to official partner colleges as they roll out." },
] as const;
export type CollegeInquiry = { college: string; contact: string; email: string; city: string; message: string };
export function formatCollegeInquiry(details: CollegeInquiry): string {
  return ["Hello InteractUp, I would like to request partner chapter details.", `College: ${details.college}`, `Contact person: ${details.contact}`, `Email: ${details.email}`, `City: ${details.city}`, `Message: ${details.message}`].join("\n");
}
