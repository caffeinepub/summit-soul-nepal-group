import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface InquirySubmission {
    messages: string;
    inquiryType: string;
    name: string;
    email: string;
    company: string;
    timestamp: Time;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export interface backendInterface {
    getContactSubmissions(): Promise<Array<ContactSubmission>>;
    getInquirySubmissions(): Promise<Array<InquirySubmission>>;
    submitContactForm(name: string, email: string, message: string): Promise<void>;
    submitInquiryForm(name: string, company: string, email: string, messages: string, inquiryType: string): Promise<void>;
}
