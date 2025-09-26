// src/ai/flows/ai-powered-masking.ts
'use server';

/**
 * @fileOverview Implements AI-powered masking of sensitive voice input for visually impaired users in public.
 *
 * - maskSensitiveInput - A function that determines whether to mask sensitive input based on context.
 * - MaskSensitiveInputInput - The input type for the maskSensitiveInput function.
 * - MaskSensitiveInputOutput - The return type for the maskSensitiveInput function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MaskSensitiveInputInputSchema = z.object({
  sensitiveInput: z.string().describe('The sensitive input to be masked (e.g., PIN, OTP).'),
  isPublicPlace: z.boolean().describe('Whether the user is in a public place.'),
  voiceModeEnabled: z.boolean().describe('Whether voice mode is enabled.'),
});
export type MaskSensitiveInputInput = z.infer<typeof MaskSensitiveInputInputSchema>;

const MaskSensitiveInputOutputSchema = z.object({
  shouldMask: z.boolean().describe('Whether the input should be masked.'),
  maskedInput: z.string().optional().describe('The masked input (audio tones or vibrations), if masking is enabled.'),
});
export type MaskSensitiveInputOutput = z.infer<typeof MaskSensitiveInputOutputSchema>;

export async function maskSensitiveInput(input: MaskSensitiveInputInput): Promise<MaskSensitiveInputOutput> {
  return maskSensitiveInputFlow(input);
}

const maskSensitiveInputPrompt = ai.definePrompt({
  name: 'maskSensitiveInputPrompt',
  input: {schema: MaskSensitiveInputInputSchema},
  output: {schema: MaskSensitiveInputOutputSchema},
  prompt: `You are an AI assistant helping visually impaired users protect their sensitive information.

  A user is entering sensitive information ({{{sensitiveInput}}}) via voice.
  Determine whether the input should be masked based on these factors:
  - The user is in a public place: {{#if isPublicPlace}}Yes{{else}}No{{/if}}
  - Voice mode is enabled: {{#if voiceModeEnabled}}Yes{{else}}No{{/if}}

  If the user is in a public place and voice mode is enabled, then masking is required.
  In that case, set shouldMask to true.
  If masking is not required, set shouldMask to false and leave maskedInput blank.

  If masking is enabled, provide a maskedInput consisting of vibration/beep sequences.
  This masked input should be a sequence of "beep" and "silence" to obscure the original input.
  The maskedInput should be roughly the same length as the original sensitiveInput.

  Respond ONLY with a valid JSON object.
  Do not include any other explanation.
  `,
});

const maskSensitiveInputFlow = ai.defineFlow(
  {
    name: 'maskSensitiveInputFlow',
    inputSchema: MaskSensitiveInputInputSchema,
    outputSchema: MaskSensitiveInputOutputSchema,
  },
  async input => {
    const {output} = await maskSensitiveInputPrompt(input);
    // Ensure that maskedInput is always defined if shouldMask is false.
    if (!output!.shouldMask) {
        output!.maskedInput = '';
    }
    return output!;
  }
);
