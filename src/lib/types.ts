export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  settings: {
    voiceMode: boolean;
    notifications: boolean;
  };
};

export type Transaction = {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'transfer';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  timestamp: Date;
  description: string;
  recipient?: string;
};
