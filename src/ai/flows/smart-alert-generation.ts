'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating smart alerts related to potential supply chain disruptions.
 *
 * - smartAlertGeneration - A function that generates intelligent alerts with proactive recommendations.
 * - SmartAlertInput - The input type for the smartAlertGeneration function.
 * - SmartAlertOutput - The return type for the smartAlertGeneration function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartAlertInputSchema = z.object({
  realTimeData: z
    .string()
    .describe(
      'Real-time supply chain data, including order status, inventory levels, supplier performance, and market conditions.'
    ),
  predictiveAnalytics: z
    .string()
    .describe(
      'Predictive analytics report identifying potential supply chain risks and their potential impact.'
    ),
});

export type SmartAlertInput = z.infer<typeof SmartAlertInputSchema>;

const SmartAlertOutputSchema = z.object({
  alertSummary: z
    .string()
    .describe('A concise summary of the potential supply chain disruption.'),
  riskLevel: z
    .enum(['High', 'Medium', 'Low'])
    .describe('The level of risk associated with the potential disruption.'),
  recommendations: z
    .string()
    .describe(
      'Proactive recommendations to mitigate the potential supply chain risk.'
    ),
});

export type SmartAlertOutput = z.infer<typeof SmartAlertOutputSchema>;

export async function smartAlertGeneration(
  input: SmartAlertInput
): Promise<SmartAlertOutput> {
  return smartAlertGenerationFlow(input);
}

const smartAlertPrompt = ai.definePrompt({
  name: 'smartAlertPrompt',
  input: {schema: SmartAlertInputSchema},
  output: {schema: SmartAlertOutputSchema},
  prompt: `You are an AI assistant specialized in supply chain risk management.
  Based on the real-time supply chain data and predictive analytics, identify potential disruptions, assess the risk level, and provide proactive recommendations to mitigate the risks.

  Real-time Data: {{{realTimeData}}}
  Predictive Analytics: {{{predictiveAnalytics}}}

  Generate a concise alert summary, determine the risk level (High, Medium, or Low), and provide actionable recommendations.
  Ensure that the alert is clear, concise, and actionable for supply chain managers to address potential issues proactively.`,
});

const smartAlertGenerationFlow = ai.defineFlow(
  {
    name: 'smartAlertGenerationFlow',
    inputSchema: SmartAlertInputSchema,
    outputSchema: SmartAlertOutputSchema,
  },
  async input => {
    const {output} = await smartAlertPrompt(input, { model: 'googleai/gemini-pro' });
    return output!;
  }
);
