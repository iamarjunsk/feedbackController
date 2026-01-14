export declare enum FeedbackType {
    BUG = "BUG",
    FEATURE = "FEATURE",
    SUPPORT = "SUPPORT",
    GENERAL = "GENERAL"
}
export declare class CreateFeedbackDto {
    type: FeedbackType;
    title: string;
    content: string;
    metadata?: {
        url?: string;
        browser?: string;
        userId?: string;
        [key: string]: unknown;
    };
}
