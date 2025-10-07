import axios from "axios";
import { NextApiRequest, NextApiResponse } from "next";

export default async function reCAPTCHAHandler(
  req: NextApiRequest,
  res: NextApiResponse<{ success: boolean }>
) {
  const { token } = req.query;

  try {
    const secret = `6Ld5C84kAAAAAKQ1k68PDyI_N0egPvpk894jWqEz`;

    const resFromGoogle = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${token}`
    );

    if (resFromGoogle.data.success) {
      res.status(200).json({ success: true });
    } else {
      res.status(200).json({ success: false });
    }
  } catch (error) {
    res.status(200).json({ success: false });
  }
}
