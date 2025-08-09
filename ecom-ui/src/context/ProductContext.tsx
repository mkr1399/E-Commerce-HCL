import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Product } from '../types';
import { ProductAPI } from '../api';

type ProductState = {
  loading: boolean;
  products: Product[];
  error: string | null;
};

type Action =
  | { type: 'FETCH_PRODUCTS_START' }
  | { type: 'FETCH_PRODUCTS_SUCCESS'; payload: Product[] }
  | { type: 'FETCH_PRODUCTS_ERROR'; payload: string }
  | { type: 'ADD_PRODUCT'; payload: Product }
  | { type: 'UPDATE_PRODUCT'; payload: Product };

type ProductContextType = {
  state: ProductState;
  fetchProducts: () => void;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  updateProduct: (id: string, data: Partial<Product>) => Promise<void>;
};

const initialState: ProductState = {
  loading: false,
  products: [],
  error: null,
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

function reducer(state: ProductState, action: Action): ProductState {
  switch (action.type) {
    case 'FETCH_PRODUCTS_START':
      return { ...state, loading: true, error: null };
    case 'FETCH_PRODUCTS_SUCCESS':
      return { ...state, loading: false, products: action.payload };
    case 'FETCH_PRODUCTS_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'ADD_PRODUCT':
      return { ...state, products: [...state.products, action.payload] };
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    default:
      return state;
  }
}

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchProducts = async () => {
    dispatch({ type: 'FETCH_PRODUCTS_START' });
    try {
      const data = await ProductAPI.list();
      dispatch({ type: 'FETCH_PRODUCTS_SUCCESS', payload: data });
    } catch (error) {
      dispatch({ type: 'FETCH_PRODUCTS_ERROR', payload: 'Failed to fetch products' });
    }
  };

  const addProduct = async (product: Omit<Product, 'id'>) => {
    const newP = await ProductAPI.create(product);
    dispatch({ type: 'ADD_PRODUCT', payload: newP });
  };

  const updateProduct = async (id: string, data: Partial<Product>) => {
    const updated = await ProductAPI.update(id, data);
    if (updated) dispatch({ type: 'UPDATE_PRODUCT', payload: updated });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{ state, fetchProducts, addProduct, updateProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};
export default ProductContext;