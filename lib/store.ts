import { create } from 'zustand'
import { supabase } from './supabaseClient'

export interface Category {
  id: string
  name: string
  order_index: number
  created_at: string
}

export interface PriceVariant {
  name: string
  price: number
}

export interface Dish {
  id: string
  category_id: string
  name: string
  description: string | null
  price: number | null
  variants: PriceVariant[] | null
  image_url: string | null
  is_available: boolean
  is_veg: boolean | null // true = Veg, false = Non-Veg, null = Neutral
  order_index: number
  created_at: string
}

interface MenuState {
  categories: Category[]
  dishes: Dish[]
  isLoading: boolean
  error: string | null
  selectedCategoryId: string | null
  selectedDishId: string | null
  zoomLevel: number
  previewPage: number
  isAdminAuthenticated: boolean

  // Actions
  fetchData: () => Promise<void>
  addCategory: (name: string) => Promise<void>
  updateCategory: (id: string, name: string) => Promise<void>
  deleteCategory: (id: string) => Promise<void>
  addDish: (dish: Omit<Partial<Dish>, 'id' | 'created_at'> & { category_id: string; name: string }) => Promise<void>
  updateDish: (id: string, dishUpdate: Partial<Omit<Dish, 'id' | 'created_at'>>) => Promise<void>
  deleteDish: (id: string) => Promise<void>
  reorderCategories: (orderedCategories: Category[]) => Promise<void>
  reorderDishes: (categoryId: string, orderedDishes: Dish[]) => Promise<void>
  setSelectedCategoryId: (id: string | null) => void
  setSelectedDishId: (id: string | null) => void
  setZoomLevel: (zoom: number) => void
  setPreviewPage: (page: number) => void
  setIsAdminAuthenticated: (auth: boolean) => void
}

export const useMenuStore = create<MenuState>((set, get) => ({
  categories: [],
  dishes: [],
  isLoading: false,
  error: null,
  selectedCategoryId: null,
  selectedDishId: null,
  zoomLevel: 0.8,
  previewPage: 1,
  isAdminAuthenticated: true, // Default to true, simple access PIN can toggle this

  fetchData: async () => {
    set({ isLoading: true, error: null })
    try {
      const { data: categoriesData, error: catError } = await supabase
        .from('categories')
        .select('*')
        .order('order_index', { ascending: true })

      if (catError) throw catError

      const { data: dishesData, error: dishError } = await supabase
        .from('dishes')
        .select('*')
        .order('order_index', { ascending: true })

      if (dishError) throw dishError

      // Parse JSONB variants if returned as string (should be object already via supabase client)
      const parsedDishes = (dishesData || []).map((dish: any) => {
        let variants = dish.variants
        if (typeof variants === 'string') {
          try {
            variants = JSON.parse(variants)
          } catch {
            variants = null
          }
        }
        return {
          ...dish,
          variants: Array.isArray(variants) ? variants : null
        }
      })

      set({
        categories: categoriesData || [],
        dishes: parsedDishes,
        selectedCategoryId: categoriesData && categoriesData.length > 0 ? categoriesData[0].id : null,
        isLoading: false
      })
    } catch (err: any) {
      console.error('Error fetching data:', err)
      set({ error: err.message || 'Failed to fetch menu data', isLoading: false })
    }
  },

  addCategory: async (name: string) => {
    const { categories } = get()
    const nextOrder = categories.length > 0 ? Math.max(...categories.map(c => c.order_index)) + 1 : 0
    
    // Optimistic insert
    const tempId = `temp-cat-${Date.now()}`
    const tempCategory: Category = {
      id: tempId,
      name,
      order_index: nextOrder,
      created_at: new Date().toISOString()
    }
    set({ categories: [...categories, tempCategory] })

    try {
      const { data, error } = await supabase
        .from('categories')
        .insert([{ name, order_index: nextOrder }])
        .select()

      if (error) throw error

      if (data && data.length > 0) {
        set({
          categories: get().categories.map(c => c.id === tempId ? data[0] : c),
          selectedCategoryId: get().selectedCategoryId === tempId ? data[0].id : get().selectedCategoryId
        })
      }
    } catch (err: any) {
      console.error('Error adding category:', err)
      // Rollback
      set({ categories: categories.filter(c => c.id !== tempId) })
      set({ error: err.message || 'Failed to add category' })
    }
  },

  updateCategory: async (id: string, name: string) => {
    const { categories } = get()
    const originalCategories = [...categories]

    // Optimistic update
    set({
      categories: categories.map(c => c.id === id ? { ...c, name } : c)
    })

    try {
      const { error } = await supabase
        .from('categories')
        .update({ name })
        .eq('id', id)

      if (error) throw error
    } catch (err: any) {
      console.error('Error updating category:', err)
      set({ categories: originalCategories })
      set({ error: err.message || 'Failed to update category' })
    }
  },

  deleteCategory: async (id: string) => {
    const { categories, dishes, selectedCategoryId } = get()
    const originalCategories = [...categories]
    const originalDishes = [...dishes]

    // Optimistic delete
    set({
      categories: categories.filter(c => c.id !== id),
      dishes: dishes.filter(d => d.category_id !== id),
      selectedCategoryId: selectedCategoryId === id ? (categories.find(c => c.id !== id)?.id || null) : selectedCategoryId
    })

    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)

      if (error) throw error
    } catch (err: any) {
      console.error('Error deleting category:', err)
      set({ categories: originalCategories, dishes: originalDishes, selectedCategoryId })
      set({ error: err.message || 'Failed to delete category' })
    }
  },

  addDish: async (dish) => {
    const { dishes } = get()
    const catDishes = dishes.filter(d => d.category_id === dish.category_id)
    const nextOrder = catDishes.length > 0 ? Math.max(...catDishes.map(d => d.order_index)) + 1 : 0

    // Optimistic insert
    const tempId = `temp-dish-${Date.now()}`
    const tempDish: Dish = {
      id: tempId,
      description: null,
      price: null,
      variants: null,
      image_url: null,
      is_available: true,
      is_veg: null,
      ...dish,
      order_index: nextOrder,
      created_at: new Date().toISOString()
    } as Dish

    set({ dishes: [...dishes, tempDish], selectedDishId: tempId })

    try {
      const dbPayload = {
        category_id: dish.category_id,
        name: dish.name,
        description: dish.description || null,
        price: dish.price !== undefined ? dish.price : null,
        variants: dish.variants ? dish.variants : null,
        is_veg: dish.is_veg !== undefined ? dish.is_veg : null,
        is_available: dish.is_available !== undefined ? dish.is_available : true,
        order_index: nextOrder
      }

      const { data, error } = await supabase
        .from('dishes')
        .insert([dbPayload])
        .select()

      if (error) throw error

      if (data && data.length > 0) {
        set({
          dishes: get().dishes.map(d => d.id === tempId ? data[0] : d),
          selectedDishId: get().selectedDishId === tempId ? data[0].id : get().selectedDishId
        })
      }
    } catch (err: any) {
      console.error('Error adding dish:', err)
      // Rollback
      set({ dishes: dishes.filter(d => d.id !== tempId), selectedDishId: null })
      set({ error: err.message || 'Failed to add dish' })
    }
  },

  updateDish: async (id: string, dishUpdate) => {
    const { dishes } = get()
    const originalDishes = [...dishes]

    // Optimistic update
    set({
      dishes: dishes.map(d => d.id === id ? { ...d, ...dishUpdate } as Dish : d)
    })

    try {
      const { error } = await supabase
        .from('dishes')
        .update(dishUpdate)
        .eq('id', id)

      if (error) throw error
    } catch (err: any) {
      console.error('Error updating dish:', err)
      set({ dishes: originalDishes })
      set({ error: err.message || 'Failed to update dish' })
    }
  },

  deleteDish: async (id: string) => {
    const { dishes, selectedDishId } = get()
    const originalDishes = [...dishes]

    // Optimistic delete
    set({
      dishes: dishes.filter(d => d.id !== id),
      selectedDishId: selectedDishId === id ? null : selectedDishId
    })

    try {
      const { error } = await supabase
        .from('dishes')
        .delete()
        .eq('id', id)

      if (error) throw error
    } catch (err: any) {
      console.error('Error deleting dish:', err)
      set({ dishes: originalDishes, selectedDishId })
      set({ error: err.message || 'Failed to delete dish' })
    }
  },

  reorderCategories: async (orderedCategories: Category[]) => {
    const originalCategories = [...get().categories]
    
    // Update order indexes locally
    const updated = orderedCategories.map((c, index) => ({
      ...c,
      order_index: index
    }))
    
    set({ categories: updated })

    try {
      // Find which categories actually changed their order_index
      const changed = updated.filter(c => {
        const original = originalCategories.find(orig => orig.id === c.id)
        return !original || original.order_index !== c.order_index
      })

      // Perform updates only for changed rows
      const updates = changed.map(c => 
        supabase
          .from('categories')
          .update({ order_index: c.order_index })
          .eq('id', c.id)
      )
      
      const results = await Promise.all(updates)
      const error = results.find(r => r.error)?.error
      if (error) throw error
    } catch (err: any) {
      console.error('Error reordering categories:', err)
      alert(`Error reordering categories: ${err.message || JSON.stringify(err)}`)
      set({ categories: originalCategories })
      set({ error: err.message || 'Failed to reorder categories' })
    }
  },

  reorderDishes: async (categoryId: string, orderedDishes: Dish[]) => {
    const { dishes } = get()
    const originalDishes = [...dishes]

    // Map order index within category
    const updatedDishesForCat = orderedDishes.map((d, index) => ({
      ...d,
      order_index: index
    }))

    // Filter out dishes of other categories, and combine with the newly ordered list
    const otherDishes = dishes.filter(d => d.category_id !== categoryId)
    const newDishes = [...otherDishes, ...updatedDishesForCat]

    set({ dishes: newDishes })

    try {
      // Find which dishes actually changed their order_index
      const changed = updatedDishesForCat.filter(d => {
        const original = originalDishes.find(orig => orig.id === d.id)
        return !original || original.order_index !== d.order_index
      })

      // Perform updates only for changed rows
      const updates = changed.map(d => 
        supabase
          .from('dishes')
          .update({ order_index: d.order_index })
          .eq('id', d.id)
      )
      
      const results = await Promise.all(updates)
      const error = results.find(r => r.error)?.error
      if (error) throw error
    } catch (err: any) {
      console.error('Error reordering dishes:', err)
      set({ dishes: originalDishes })
      set({ error: err.message || 'Failed to reorder dishes' })
    }
  },

  setSelectedCategoryId: (id) => set({ selectedCategoryId: id }),
  setSelectedDishId: (id) => set({ selectedDishId: id }),
  setZoomLevel: (zoom) => set({ zoomLevel: zoom }),
  setPreviewPage: (page) => set({ previewPage: page }),
  setIsAdminAuthenticated: (auth) => set({ isAdminAuthenticated: auth })
}))
