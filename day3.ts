/*

1. DTO 1 — PaymentStatus & PaymentDto:
	• Create a union type PaymentStatus allowing only "INITIATED" | "SUCCESS" | "FAILED" | "REFUNDED".
	• Create an interface PaymentDto with transactionId (string), amount (number), currency ("INR" | "USD"), status (PaymentStatus), and an optional failureReason?: string.
2. DTO 2 — AddressDto & CustomerDto (Nested DTOs):
	• Create interface AddressDto (line1: string, city: string, pincode: string).
	• Create interface CustomerDto (id: number, fullName: string, email: string, address: AddressDto, isPrimeMember: boolean).

    1. DTO 3 — OrderItemDto & OrderResponseDto (Collections + extends):
	• Create interface OrderItemDto (productId: number, productName: string, quantity: number, unitPrice: number).
	• Create interface OrderResponseDto with orderId: number, customer: CustomerDto, items: OrderItemDto[], payment: PaymentDto, and createdAt: string.
2. DTO 4 — Create a Sample Typed Object & Test Type Safety:
	• Declare const sampleOrder: OrderResponseDto = { ... } with valid dummy data.
	• Intentionally pass an invalid status like "UNKNOWN" or omit a required field to watch TypeScript catch the bug at compile time before running anything.

*/

type PaymentStatus = "INITIATED" | "SUCCESS" | "FAILED" | "REFUNDED";

interface PaymentDto {
    transactionId : string;
    amount : number;
    currency : "INR" | "USD";
    status : PaymentStatus;
    failureReason?: string;
}
  
interface AddressDto {
    line1: string;
    city: string;
    pincode: string;
}  

interface CustomerDto {
    id: number;
    fullName: string;
    email: string;
    address: AddressDto; 
    isPrimeMember: boolean;
}

interface OrderItemDto {
    productId: number; 
    productName: string; 
    quantity: number; 
    unitPrice: number; 
}

interface OrderResponseDto {
    orderId: number; 
    customer: CustomerDto; 
    items: OrderItemDto[]; 
    payment: PaymentDto; 
    createdAt: string;
}

const sampleOrder: OrderResponseDto = { orderId : 123,
customer : {id:1,fullName:"Saru",address:{line1:"23/11A",city:"Chennai",pincode:"614002"},email:"",isPrimeMember:true},
items:[{productId:123,productName:"Product123",quantity:3,unitPrice:345}],
createdAt:"25/11",payment:{amount:35000,currency:"INR",status:"SUCCESS",transactionId:"12334"}
                                      }
