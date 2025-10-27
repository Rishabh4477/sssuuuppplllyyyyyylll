"use server";

import { smartAlertGeneration } from "@/ai/flows/smart-alert-generation";
import type { SmartAlertOutput } from "@/ai/flows/smart-alert-generation";
import { z } from "zod";

const SmartAlertFormSchema = z.object({
  realTimeData: z.string().min(10, { message: "Real-time data must be at least 10 characters." }),
  predictiveAnalytics: z.string().min(10, { message: "Predictive analytics must be at least 10 characters." }),
});

export type FormState = {
  message: string;
  fields?: Record<string, string>;
  issues?: string[];
  data?: SmartAlertOutput;
};

export async function generateSmartAlert(
  data: z.infer<typeof SmartAlertFormSchema>
): Promise<FormState> {
  try {
    const result = await smartAlertGeneration(data);
    return {
      message: "Smart alert generated successfully.",
      data: result,
    };
  } catch (e: any) {
    console.error("Error generating smart alert:", e);
    return {
      message: e.message || "Failed to generate alert. Please check the API key and try again.",
    };
  }
}
