import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type ProductId = bigint;
export type Time = bigint;
export interface Order {
    id: bigint;
    status: OrderStatus;
    totalCents: bigint;
    createdTime: Time;
    productId: bigint;
    quantity: bigint;
    customerEmail: string;
}
export type OrderId = bigint;
export enum OrderStatus {
    cancelled = "cancelled",
    pending = "pending",
    completed = "completed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addProduct(id: ProductId, name: string, priceCents: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createOrder(productId: ProductId, quantity: bigint, customerEmail: string): Promise<OrderId>;
    getAllOrders(): Promise<Array<Order>>;
    getCallerUserRole(): Promise<UserRole>;
    getOrdersByStatus(status: OrderStatus): Promise<Array<Order>>;
    isCallerAdmin(): Promise<boolean>;
}
