import { ObjectType, Field } from "type-graphql";

@ObjectType()
export class Social {
  @Field(() => String)
  name: string;

  @Field(() => String)
  url: string;
}

@ObjectType()
export class Contact {
  @Field(() => String)
  email: string;

  @Field(() => [Social])
  social: Social[];
}

@ObjectType()
export class Highlight {
  @Field(() => String)
  value: string;

  @Field(() => String)
  label: string;
}

@ObjectType()
export class Achievement {
  @Field(() => String)
  title: string;

  @Field(() => String)
  detail: string;
}

@ObjectType()
export class AchievementGroup {
  @Field(() => String)
  group: string;

  @Field(() => [Achievement])
  items: Achievement[];
}

@ObjectType()
export class Education {
  @Field(() => String)
  school: string;

  @Field(() => String)
  degree: string;

  @Field(() => String)
  start: string;

  @Field(() => String)
  end: string;
}

@ObjectType()
export class Role {
  @Field(() => String)
  title: string;

  @Field(() => String)
  start: string;

  @Field(() => String)
  end: string;

  @Field(() => String)
  description: string;
}

@ObjectType()
export class Work {
  @Field(() => String)
  company: string;

  @Field(() => String, { nullable: true })
  link?: string;

  @Field(() => String)
  location: string;

  @Field(() => String)
  start: string;

  @Field(() => String)
  end: string;

  @Field(() => [Role])
  roles: Role[];
}

@ObjectType()
export class AppField {
  @Field(() => String)
  name: string;

  @Field(() => String)
  detail: string;
}

@ObjectType()
export class Writing {
  @Field(() => String)
  title: string;

  @Field(() => String)
  detail: string;

  @Field(() => String)
  href: string;
}

@ObjectType()
export class Project {
  @Field(() => String)
  title: string;

  @Field(() => [String])
  techStack: string[];

  @Field(() => String)
  description: string;

  @Field(() => String)
  href: string;
}

@ObjectType()
export class SkillGroup {
  @Field(() => String)
  group: string;

  @Field(() => [String])
  skills: string[];
}

@ObjectType()
export class Me {
  @Field(() => String)
  name: string;

  @Field(() => String)
  headline: string;

  @Field(() => String)
  location: string;

  @Field(() => String)
  about: string;

  @Field(() => String)
  summary: string;

  @Field(() => String)
  avatarUrl: string;

  @Field(() => String)
  personalWebsiteUrl: string;

  @Field(() => Contact)
  contact: Contact;

  @Field(() => [Highlight])
  highlights: Highlight[];

  @Field(() => [AchievementGroup])
  achievements: AchievementGroup[];

  @Field(() => [Work])
  work: Work[];

  @Field(() => [AppField])
  fields: AppField[];

  @Field(() => [Highlight])
  github: Highlight[];

  @Field(() => String)
  writingIntro: string;

  @Field(() => [Writing])
  writing: Writing[];

  @Field(() => [Project])
  projects: Project[];

  @Field(() => [SkillGroup])
  skills: SkillGroup[];

  @Field(() => [Education])
  education: Education[];
}
