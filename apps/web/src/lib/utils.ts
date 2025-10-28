"use server";

import { revalidatePath } from "next/cache";

export const revalidate = async () => {
  await revalidatePath("/dashboard", "layout");
};
