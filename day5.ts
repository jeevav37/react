interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
}

interface ProductDto {
  id: number;
  name: string;
  price: number;
  category: string;
  internalSupplierCode: string;
}


interface PagedResponse<T> {
  content: T;
  pageNumber: number;
  totalElements: number;
  isLast: boolean;
}

type CreateProductRequest = Omit<ProductDto, "id">;
type PatchProductRequest = Partial<ProductDto>;
type ProductCardProps = Pick<ProductDto, "id" | "name" | "price">;


type OrderStatus = "PENDING" | "DELIVERED" | "CANCELLED";
type OrderStatusCount = Record<OrderStatus, number>;

const stats: OrderStatusCount = {
  PENDING: 4,
  DELIVERED: 18,
  CANCELLED: 2
};


const wrapInResponse = <M,>(payload: M): ApiResponse<M> => ({
  success: true,
  message: "OK",
  data: payload,
  timestamp: new Date().toISOString()
});


// Test it with a ProductCardProps object:
const sampleCard: ProductCardProps = { id: 101, name: "Mechanical Keyboard", price: 4500 };
const wrappedProduct = wrapInResponse(sampleCard);
console.log(wrappedProduct.data.name); // Should autocomplete `.name`!

