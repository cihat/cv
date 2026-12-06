import { Resolver, Query } from "type-graphql";
import { Me } from "./type-defs";
import { RESUME_DATA } from "../data/resume-data";

@Resolver(() => Me)
export class MeResolver {
  @Query(() => Me)
  me(): Me {
    const skills = Object.entries(RESUME_DATA.skills).map(([group, skills]) => ({ group, skills }));
    return { ...RESUME_DATA, skills } as unknown as Me;
  }
}
