import React, { useState, useRef } from 'react'
import { useMenuStore, Category, Dish, PriceVariant } from '../lib/store'
import { 
  Plus, Trash2, ArrowUp, ArrowDown, Edit2, Check, X, 
  ToggleLeft, ToggleRight, Sparkles, Utensils, IndianRupee, Info
} from 'lucide-react'

export default function EditorPanel() {
  const {
    categories,
    dishes,
    selectedCategoryId,
    selectedDishId,
    isLoading,
    error,
    addCategory,
    updateCategory,
    deleteCategory,
    addDish,
    updateDish,
    deleteDish,
    reorderCategories,
    reorderDishes,
    setSelectedCategoryId,
    setSelectedDishId
  } = useMenuStore()

  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Local state
  const [activeTab, setActiveTab] = useState<'categories' | 'dishes'>('dishes')
  const [newCatName, setNewCatName] = useState('')
  const [editingCatId, setEditingCatId] = useState<string | null>(null)
  const [editingCatName, setEditingCatName] = useState('')

  // Form state for adding/editing dishes
  const [isDishFormOpen, setIsDishFormOpen] = useState(false)
  const [dishFormMode, setDishFormMode] = useState<'add' | 'edit'>('add')
  const [dishName, setDishName] = useState('')
  const [dishDescription, setDishDescription] = useState('')
  const [dishPrice, setDishPrice] = useState('')
  const [dishIsVeg, setDishIsVeg] = useState<'veg' | 'non-veg' | 'neutral'>('neutral')
  const [dishVariants, setDishVariants] = useState<PriceVariant[]>([])
  const [newVariantName, setNewVariantName] = useState('')
  const [newVariantPrice, setNewVariantPrice] = useState('')
  const [hasVariants, setHasVariants] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  // Get active category and active dish list
  const activeCategory = categories.find(c => c.id === selectedCategoryId)
  const categoryDishes = selectedCategoryId ? dishes.filter(d => d.category_id === selectedCategoryId).sort((a, b) => a.order_index - b.order_index) : []

  const filteredDishes = searchQuery
    ? categoryDishes.filter(d => d.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : categoryDishes

  // Add Category Handler
  const handleAddCat = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCatName.trim()) return
    await addCategory(newCatName.trim())
    setNewCatName('')
  }

  // Update Category Handler
  const handleSaveCatRename = async (id: string) => {
    if (!editingCatName.trim()) return
    await updateCategory(id, editingCatName.trim())
    setEditingCatId(null)
  }

  // Category Reorder Handlers
  const handleMoveCategory = async (index: number, direction: 'up' | 'down') => {
    const sortedCats = [...categories].sort((a, b) => a.order_index - b.order_index)
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= sortedCats.length) return
    const newCats = [...sortedCats]
    const temp = newCats[index]
    newCats[index] = newCats[targetIdx]
    newCats[targetIdx] = temp
    await reorderCategories(newCats)
  }

  // Dish Reorder Handlers
  const handleMoveDish = async (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1
    if (targetIdx < 0 || targetIdx >= categoryDishes.length) return
    const newDishes = [...categoryDishes]
    const temp = newDishes[index]
    newDishes[index] = newDishes[targetIdx]
    newDishes[targetIdx] = temp
    await reorderDishes(selectedCategoryId!, newDishes)
  }

  // Open Add Dish Form
  const openAddDishForm = () => {
    if (!selectedCategoryId) return
    setDishFormMode('add')
    setDishName('')
    setDishDescription('')
    setDishPrice('')
    setDishIsVeg('neutral')
    setDishVariants([])
    setHasVariants(false)
    setIsDishFormOpen(true)

    // Smooth scroll the panel back to the top so the form is visible
    setTimeout(() => {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    }, 50)
  }

  // Open Edit Dish Form
  const openEditDishForm = (dish: Dish) => {
    setSelectedDishId(dish.id)
    setDishFormMode('edit')
    setDishName(dish.name)
    setDishDescription(dish.description || '')
    setDishPrice(dish.price !== null ? dish.price.toString() : '')
    setDishIsVeg(dish.is_veg === true ? 'veg' : dish.is_veg === false ? 'non-veg' : 'neutral')
    setDishVariants(dish.variants || [])
    setHasVariants(dish.variants !== null && dish.variants.length > 0)
    setIsDishFormOpen(true)

    // Smooth scroll the panel back to the top so the form is visible
    setTimeout(() => {
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    }, 50)
  }

  // Add Price Variant
  const handleAddVariant = () => {
    if (!newVariantName.trim() || !newVariantPrice.trim()) return
    const priceNum = parseFloat(newVariantPrice)
    if (isNaN(priceNum)) return
    setDishVariants([...dishVariants, { name: newVariantName.trim(), price: priceNum }])
    setNewVariantName('')
    setNewVariantPrice('')
  }

  // Remove Price Variant
  const handleRemoveVariant = (index: number) => {
    setDishVariants(dishVariants.filter((_, idx) => idx !== index))
  }

  // Submit Dish Form
  const handleDishFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!dishName.trim() || !selectedCategoryId) return

    const priceVal = hasVariants ? null : parseFloat(dishPrice)
    const payload = {
      category_id: selectedCategoryId,
      name: dishName.trim(),
      description: dishDescription.trim() || null,
      price: isNaN(priceVal as number) ? null : priceVal,
      variants: hasVariants && dishVariants.length > 0 ? dishVariants : null,
      is_veg: dishIsVeg === 'veg' ? true : dishIsVeg === 'non-veg' ? false : null,
      is_available: true
    }

    if (dishFormMode === 'add') {
      await addDish(payload)
    } else if (dishFormMode === 'edit' && selectedDishId) {
      await updateDish(selectedDishId, payload)
    }

    setIsDishFormOpen(false)
    setSelectedDishId(null)
  }

  return (
    <div className="flex flex-col h-full bg-[#18181B] text-gray-200 border-r border-gray-800 p-4 shadow-xl select-none font-sans overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-800 pb-3 mb-4 shrink-0">
        <div className="p-2 bg-[#800000] rounded-lg">
          <Utensils className="w-5 h-5 text-[#FFF1C5]" />
        </div>
        <div>
          <h2 className="text-md font-bold tracking-wider text-[#FFF1C5] font-serif uppercase">Aroma Menu Dashboard</h2>
          <p className="text-[10px] text-gray-500">Live Editor Panel</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-gray-900/60 p-1 rounded-lg border border-gray-800 shrink-0 mb-4">
        <button
          onClick={() => setActiveTab('dishes')}
          className={`flex-1 text-center py-1.5 text-xs font-bold rounded-md transition-all duration-200 ${
            activeTab === 'dishes' ? 'bg-[#800000] text-white shadow-md' : 'text-gray-400 hover:text-white'
          }`}
        >
          Dishes & Items
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`flex-1 text-center py-1.5 text-xs font-bold rounded-md transition-all duration-200 ${
            activeTab === 'categories' ? 'bg-[#800000] text-white shadow-md' : 'text-gray-400 hover:text-white'
          }`}
        >
          Categories
        </button>
      </div>

      {/* Main Panel Content */}
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto pr-1 no-scrollbar">
        {error && (
          <div className="mb-4 p-2 bg-red-950/50 border border-red-800 rounded text-xs text-red-400 flex items-center gap-2">
            <Info className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Tab CONTENT: CATEGORIES */}
        {activeTab === 'categories' && (
          <div className="flex flex-col gap-4">
            {/* Add Category Form */}
            <form onSubmit={handleAddCat} className="flex gap-2">
              <input
                type="text"
                placeholder="New Category Name..."
                value={newCatName}
                onChange={e => setNewCatName(e.target.value)}
                className="flex-1 px-3 py-2 bg-gray-900 border border-gray-800 rounded-lg text-xs text-white focus:outline-none focus:border-[#800000] placeholder-gray-600"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="px-3 py-2 bg-[#800000] text-[#FFF1C5] font-bold text-xs rounded-lg flex items-center gap-1 hover:bg-[#990000] cursor-pointer disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>

            {/* Category list */}
            <div className="flex flex-col gap-2">
              {[...categories].sort((a, b) => a.order_index - b.order_index).map((cat, idx) => (
                <div 
                  key={cat.id} 
                  className={`flex items-center justify-between p-3 rounded-lg border bg-gray-900/40 border-gray-800/80 ${
                    selectedCategoryId === cat.id ? 'border-[#800000] bg-gray-900/80' : ''
                  }`}
                >
                  <div className="flex items-center gap-2 flex-1 mr-2">
                    {editingCatId === cat.id ? (
                      <div className="flex items-center gap-1 w-full">
                        <input
                          type="text"
                          value={editingCatName}
                          onChange={e => setEditingCatName(e.target.value)}
                          className="flex-1 px-2 py-1 bg-gray-950 border border-gray-800 rounded text-xs text-white focus:outline-none"
                        />
                        <button 
                          onClick={() => handleSaveCatRename(cat.id)}
                          className="p-1 bg-green-900/60 rounded text-green-400 hover:text-white"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => setEditingCatId(null)}
                          className="p-1 bg-red-900/60 rounded text-red-400 hover:text-white"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <span 
                        onClick={() => setSelectedCategoryId(cat.id)}
                        className="text-xs font-semibold cursor-pointer hover:text-white flex-1"
                      >
                        {cat.name}
                      </span>
                    )}
                  </div>

                  {editingCatId !== cat.id && (
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => {
                          setEditingCatId(cat.id)
                          setEditingCatName(cat.name)
                        }}
                        className="p-1 bg-gray-850 rounded text-gray-400 hover:text-white hover:bg-gray-800"
                        title="Rename"
                      >
                        <Edit2 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleMoveCategory(idx, 'up')}
                        disabled={idx === 0}
                        className="p-1 bg-gray-850 rounded text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => handleMoveCategory(idx, 'down')}
                        disabled={idx === categories.length - 1}
                        className="p-1 bg-gray-850 rounded text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete category "${cat.name}" and all its dishes?`)) {
                            deleteCategory(cat.id)
                          }
                        }}
                        className="p-1 bg-red-950/40 rounded text-red-400 hover:bg-red-900 hover:text-white"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab CONTENT: DISHES */}
        {activeTab === 'dishes' && (
          <div className="flex flex-col gap-4">
            {/* Category Select Dropdown */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-gray-500">Active Category</label>
              <select
                value={selectedCategoryId || ''}
                onChange={e => setSelectedCategoryId(e.target.value)}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-800 rounded-lg text-xs text-white focus:outline-none focus:border-[#800000]"
              >
                {categories.length === 0 && <option value="">No categories created</option>}
                {[...categories].sort((a, b) => a.name.localeCompare(b.name)).map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {selectedCategoryId && (
              <div className="flex flex-col gap-2 shrink-0">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-gray-500 uppercase">
                    Dishes ({categoryDishes.length})
                  </span>
                  <button
                    onClick={openAddDishForm}
                    className="px-2.5 py-1 bg-[#800000] text-[#FFF1C5] font-bold text-xs rounded flex items-center gap-1 hover:bg-[#990000] cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Add Dish
                  </button>
                </div>
                <input
                  type="text"
                  placeholder="Search dishes by name..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full px-2.5 py-1.5 bg-gray-900 border border-gray-800 rounded-lg text-xs text-white focus:outline-none focus:border-[#800000] placeholder-gray-600"
                />
              </div>
            )}

            {/* Dish Form (Inline slide down form) */}
            {isDishFormOpen && (
              <div className="p-4 bg-gray-900/80 rounded-lg border border-gray-800/80 flex flex-col gap-3 relative shadow-inner">
                <h4 className="text-xs font-bold text-[#FFF1C5] font-serif border-b border-gray-800 pb-1.5 uppercase flex justify-between items-center">
                  <span>{dishFormMode === 'add' ? 'Add New Dish' : 'Edit Selected Dish'}</span>
                  <button onClick={() => setIsDishFormOpen(false)} className="p-0.5 text-gray-500 hover:text-white rounded hover:bg-gray-800">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </h4>

                <form onSubmit={handleDishFormSubmit} className="flex flex-col gap-3">
                  {/* Name */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase font-bold text-gray-500">Dish Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Garlic Chicken Gravy"
                      value={dishName}
                      onChange={e => setDishName(e.target.value)}
                      className="px-2.5 py-1.5 bg-gray-950 border border-gray-800 rounded text-xs text-white focus:outline-none"
                    />
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase font-bold text-gray-500">Description (Optional)</label>
                    <textarea
                      placeholder="e.g. Served with hot dipping sauce..."
                      value={dishDescription}
                      onChange={e => setDishDescription(e.target.value)}
                      className="px-2.5 py-1.5 bg-gray-950 border border-gray-800 rounded text-xs text-white focus:outline-none h-12 resize-none"
                    />
                  </div>

                  {/* Dietary Tag */}
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] uppercase font-bold text-gray-500">Dietary Type</label>
                    <div className="flex gap-1.5 bg-gray-950 p-1 rounded border border-gray-800">
                      {(['neutral', 'veg', 'non-veg'] as const).map(type => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setDishIsVeg(type)}
                          className={`flex-1 text-center py-1 rounded text-[10px] font-bold uppercase transition-all duration-200 ${
                            dishIsVeg === type 
                              ? type === 'veg' ? 'bg-green-900/60 text-green-400' 
                                : type === 'non-veg' ? 'bg-red-900/60 text-red-400' 
                                : 'bg-gray-800 text-white'
                              : 'text-gray-500 hover:text-gray-300'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pricing Mode Toggle */}
                  <div className="flex items-center justify-between py-1 border-t border-b border-gray-800 my-1">
                    <span className="text-[10px] uppercase font-bold text-gray-500">Has multiple sizes / variants?</span>
                    <button
                      type="button"
                      onClick={() => setHasVariants(!hasVariants)}
                      className="text-[#FFF1C5]"
                    >
                      {hasVariants ? (
                        <ToggleRight className="w-8 h-8 text-[#800000]" />
                      ) : (
                        <ToggleLeft className="w-8 h-8 text-gray-600" />
                      )}
                    </button>
                  </div>

                  {/* Pricing inputs */}
                  {!hasVariants ? (
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] uppercase font-bold text-gray-500">Base Price (INR)</label>
                      <div className="relative">
                        <span className="absolute left-2.5 top-1.5 text-gray-500 text-xs">₹</span>
                        <input
                          type="number"
                          placeholder="e.g. 249"
                          value={dishPrice}
                          onChange={e => setDishPrice(e.target.value)}
                          className="w-full pl-6 pr-2.5 py-1.5 bg-gray-950 border border-gray-800 rounded text-xs text-white focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-2">
                      <label className="text-[9px] uppercase font-bold text-gray-500">Price Variants</label>
                      
                      {/* Variant list */}
                      <div className="flex flex-col gap-1 bg-gray-950/60 border border-gray-850 p-2 rounded max-h-24 overflow-y-auto">
                        {dishVariants.length === 0 && (
                          <span className="text-[9px] italic text-gray-600 text-center py-1">No variants. Add one below:</span>
                        )}
                        {dishVariants.map((v, idx) => (
                          <div key={idx} className="flex justify-between items-center text-[10px] py-0.5 border-b border-gray-850 last:border-b-0">
                            <span className="font-semibold text-gray-300">{v.name}</span>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-[#FFF1C5]">₹{v.price}</span>
                              <button 
                                type="button" 
                                onClick={() => handleRemoveVariant(idx)}
                                className="text-red-500 hover:text-red-400 p-0.5"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Add Variant line */}
                      <div className="flex gap-1.5 items-center">
                        <input
                          type="text"
                          placeholder="Size (e.g. Half)"
                          value={newVariantName}
                          onChange={e => setNewVariantName(e.target.value)}
                          className="flex-1 min-w-0 px-2 py-1 bg-gray-950 border border-gray-800 rounded text-[10.5px] text-white focus:outline-none"
                        />
                        <input
                          type="number"
                          placeholder="Price"
                          value={newVariantPrice}
                          onChange={e => setNewVariantPrice(e.target.value)}
                          className="w-16 px-2 py-1 bg-gray-950 border border-gray-800 rounded text-[10.5px] text-white focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddVariant}
                          className="p-1 bg-[#800000] text-white rounded hover:bg-[#990000]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 justify-end mt-2 pt-2 border-t border-gray-800">
                    <button
                      type="button"
                      onClick={() => setIsDishFormOpen(false)}
                      className="px-3 py-1.5 bg-gray-800 text-gray-400 hover:text-white text-xs font-bold rounded"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-3 py-1.5 bg-green-800 text-white font-bold text-xs rounded hover:bg-green-700 disabled:opacity-50"
                    >
                      Save Dish
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Dishes list */}
            <div className="flex flex-col gap-2">
              {filteredDishes.length === 0 ? (
                <div className="text-center py-8 bg-gray-900/20 border border-gray-900 rounded-lg text-xs italic text-gray-500">
                  {searchQuery ? 'No dishes match your search' : 'No dishes found in category. Add one above!'}
                </div>
              ) : (
                filteredDishes.map((dish) => {
                  const originalIdx = categoryDishes.findIndex(d => d.id === dish.id)
                  return (
                  <div 
                    key={dish.id} 
                    className={`flex flex-col p-3 rounded-lg border bg-gray-900/30 border-gray-800/80 gap-2 ${
                      !dish.is_available ? 'border-red-950/20 bg-gray-950/10' : ''
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex flex-col min-w-0 mr-2">
                        <div className="flex items-center gap-1.5">
                          {/* Diet Dot */}
                          {dish.is_veg === true && <span className="w-2 h-2 rounded-full bg-green-500 shrink-0"></span>}
                          {dish.is_veg === false && <span className="w-2 h-2 rounded-full bg-red-500 shrink-0"></span>}
                          
                          <span className={`text-xs font-bold text-white truncate ${!dish.is_available ? 'line-through text-gray-600' : ''}`}>
                            {dish.name}
                          </span>
                        </div>
                        {dish.description && (
                          <span className="text-[9.5px] text-gray-500 truncate mt-0.5">{dish.description}</span>
                        )}
                      </div>

                      {/* Display price in header */}
                      <span className="font-mono text-xs font-bold text-[#FFF1C5] shrink-0">
                        {dish.variants && dish.variants.length > 0 ? (
                          `₹${dish.variants.map(v => v.price).join('/')}`
                        ) : (
                          dish.price !== null ? `₹${dish.price}` : '—'
                        )}
                      </span>
                    </div>

                    <div className="flex items-center justify-between border-t border-gray-850/60 pt-2 mt-1 shrink-0">
                      {/* Availability toggle */}
                      <button
                        onClick={() => updateDish(dish.id, { is_available: !dish.is_available })}
                        className={`flex items-center gap-1 text-[10px] font-bold uppercase transition-colors ${
                          dish.is_available ? 'text-green-500 hover:text-green-400' : 'text-red-500 hover:text-red-400'
                        }`}
                      >
                        {dish.is_available ? (
                          <span className="flex items-center gap-1">🟢 Available</span>
                        ) : (
                          <span className="flex items-center gap-1">🔴 Out of Stock</span>
                        )}
                      </button>

                      {/* Actions */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => openEditDishForm(dish)}
                          className="p-1 bg-gray-850 rounded text-gray-400 hover:text-white hover:bg-gray-800"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMoveDish(originalIdx, 'up')}
                          disabled={originalIdx === 0}
                          className="p-1 bg-gray-850 rounded text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleMoveDish(originalIdx, 'down')}
                          disabled={originalIdx === categoryDishes.length - 1}
                          className="p-1 bg-gray-850 rounded text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete dish "${dish.name}"?`)) {
                              deleteDish(dish.id)
                            }
                          }}
                          className="p-1 bg-red-950/40 rounded text-red-400 hover:bg-red-900 hover:text-white"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
