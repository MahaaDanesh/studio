// Summarize Transaction History Flow
'use server';
/**
 * @fileOverview Summarizes recent transaction history for visually impaired users.
 *
 * - summarizeTransactionHistory - A function that summarizes the recent transaction history.
 * - SummarizeTransactionHistoryInput - The input type for the summarizeTransactionHistory function.
 * - SummarizeTransactionHistoryOutput - The return type for the summarizeTransactionHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTransactionHistoryInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  transactionHistory: z.string().describe('A summary of the user transaction history.'),
});

export type SummarizeTransactionHistoryInput = z.infer<
  typeof SummarizeTransactionHistoryInputSchema
>;

const SummarizeTransactionHistoryOutputSchema = z.object({
  summary: z.string().describe('A summary of the recent transaction history.'),
});

export type SummarizeTransactionHistoryOutput = z.infer<
  typeof SummarizeTransactionHistoryOutputSchema
>;

export async function summarizeTransactionHistory(
  input: SummarizeTransactionHistoryInput
): Promise<SummarizeTransactionHistoryOutput> {
  return summarizeTransactionHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTransactionHistoryPrompt',
  input: {schema: SummarizeTransactionHistoryInputSchema},
  output: {schema: SummarizeTransactionHistoryOutputSchema},
  prompt: `You are a personal finance assistant for visually impaired users. Summarize the following transaction history for the user:

Transaction History:
{{{transactionHistory}}}`,
});

const summarizeTransactionHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeTransactionHistoryFlow',
    inputSchema: SummarizeTransactionHistoryInputSchema,
    outputSchema: SummarizeTransactionHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
