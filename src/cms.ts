import { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { createClient } from "next-sanity";
import urlBuilder from "@sanity/image-url";

const projectId = "g2elljej";
const dataset = "production";
const apiVersion = "2021-10-21";

const cms = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

export const imageBuilder = urlBuilder(cms);

export const IMAGE_URL = (image: SanityImageSource, quality: number = 20) =>
  imageBuilder.image(image).quality(quality).url();

export default cms;
