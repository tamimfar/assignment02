export interface issueType {
    id: number;
    title: string;
    description: string;
    type: string;
    status?: 'open' | 'in_progress' | 'resolved';
}