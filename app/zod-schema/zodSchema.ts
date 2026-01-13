import { Drinking, EducationLevel, ExerciseLevel, Gender, LookingFor, Religion, Smoking, StarSign } from "@prisma/client"
import { object, z} from "zod"
export const aboutSchema = z.object({
    age:z.number().max(100).min(15,"age should be greater than 15"),
    work:z.string().min(3,"should be string and at least 3 ch "),
    educationLevel:z.nativeEnum(EducationLevel),
    hometown:z.string().min(3,"hometown  be string at least 3 ch "),
    location:z.string().min(3,"loc should be string and at least 3 ch"),
    gender:z.nativeEnum(Gender),
})
export const moreAboutSchema = z.object({
    height:z.number().min(0,"invalid height"),
    lookingFor:z.nativeEnum(LookingFor),
    religion:z.nativeEnum(Religion),
    languages:z.array(z.string()),
    smoking:z.nativeEnum(Smoking),
    drinking:z.nativeEnum(Drinking),
    exercise:z.nativeEnum(ExerciseLevel),
    starSign:z.nativeEnum(StarSign)
})
export const bioSchema =z.string().min(3,"min 3 ch , bio must be string")
export const interestSchema = z.array(z.string());
export const promptSchema = z.array(
  z.object({
    question: z.string().min(1),
    answer: z.string().min(1),
  })
).max(3, "Only 3 prompts allowed");
