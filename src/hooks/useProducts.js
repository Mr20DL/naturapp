import { useState, useEffect, useCallback } from 'react';
import { ProductService, CategoryService } from '../services/firestoreService';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const loadProducts = useCallback(async (categoryId = null) => {
    setLoading(true);
    setError(null);
    try {
      const data = await ProductService.getAll(categoryId);
      setProducts(data);
    } catch (err) {
      console.error('Error cargando productos:', err);
      setError('No se pudieron cargar los productos');
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const data = await CategoryService.getAll();
      setCategories(data);
    } catch (err) {
      console.error('Error cargando categorías:', err);
    }
  }, []);

  const searchProducts = useCallback(async (query) => {
    setLoading(true);
    setError(null);
    try {
      const data = await ProductService.search(query);
      setProducts(data);
    } catch (err) {
      console.error('Error buscando productos:', err);
      setError('Error en la búsqueda');
    } finally {
      setLoading(false);
    }
  }, []);

  const getProductById = useCallback(async (productId) => {
    try {
      return await ProductService.getById(productId);
    } catch (err) {
      console.error('Error obteniendo producto:', err);
      return null;
    }
  }, []);

  const filterByCategory = useCallback((categoryId) => {
    setSelectedCategory(categoryId);
    loadProducts(categoryId);
  }, [loadProducts]);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [loadProducts, loadCategories]);

  return {
    products,
    categories,
    loading,
    error,
    selectedCategory,
    loadProducts,
    searchProducts,
    getProductById,
    filterByCategory,
  };
}
