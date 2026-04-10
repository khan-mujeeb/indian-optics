import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type RecordId = string;
export interface ContactInput {
    name: string;
    message: string;
    phone: string;
}
export type Timestamp = bigint;
export interface RecordInput {
    spectacleType: string;
    date: string;
    name: string;
    comment?: string;
    phone: string;
    price: number;
    rightEye: string;
    leftEye: string;
}
export interface SpectacleRecord {
    id: RecordId;
    spectacleType: string;
    date: string;
    name: string;
    createdAt: Timestamp;
    comment?: string;
    phone: string;
    price: number;
    rightEye: string;
    leftEye: string;
}
export interface backendInterface {
    addRecord(input: RecordInput): Promise<RecordId>;
    deleteRecord(id: RecordId): Promise<boolean>;
    getRecord(id: RecordId): Promise<SpectacleRecord | null>;
    getRecords(): Promise<Array<SpectacleRecord>>;
    searchRecords(term: string): Promise<Array<SpectacleRecord>>;
    submitContact(input: ContactInput): Promise<RecordId>;
    updateRecord(id: RecordId, input: RecordInput): Promise<boolean>;
}
