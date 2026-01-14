export declare enum FeedbackStatus {
    NEW = "NEW",
    IN_PROGRESS = "IN_PROGRESS",
    RESOLVED = "RESOLVED",
    CLOSED = "CLOSED"
}
export declare class UpdateFeedbackStatusDto {
    status: FeedbackStatus;
}
export declare class FeedbackFilterDto {
    status?: FeedbackStatus;
    type?: string;
    page?: number;
    limit?: number;
}
