import cms from "@/cms";
import { CareerProps } from "types";

export const getCareers = async (): Promise<CareerProps[]> => {
  let groq = `*[_type=="career"] | order(_createdAt desc){
    description,
    qualifications,
      title
  }`;

  const careers = await cms.fetch<CareerProps[]>(groq);
  return careers;
};
