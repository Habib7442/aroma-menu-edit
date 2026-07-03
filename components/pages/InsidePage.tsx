import React from 'react'
import { Category, Dish, PriceVariant } from '../../lib/store'

interface InsidePageProps {
  pageNumber: number
  categories: Category[]
  dishes: Dish[]
}

export default function InsidePage({ pageNumber, categories, dishes }: InsidePageProps) {
  // Helper to find category by name
  const findCategory = (name: string) => categories.find(c => c.name.toLowerCase() === name.toLowerCase())
  const getDishes = (catId?: string) => catId ? dishes.filter(d => d.category_id === catId).sort((a, b) => a.order_index - b.order_index) : []

  // Define page layout schema
  let leftCats: { title: string; items: Dish[] }[] = []
  let rightCats: { title: string; items: Dish[] }[] = []
  let bottomFullCat: { title: string; items: Dish[] } | null = null
  let pageTitle = ''

  if (pageNumber === 2) {
    pageTitle = 'Breakfast & Beverages'
    const breakCat = findCategory('Breakfast')
    const bevCat = findCategory('Beverages')
    const mojCat = findCategory('Mojito')
    const falCat = findCategory('Falooda')
    const sandCat = findCategory('Sandwich')
    const juiceCat = findCategory('Fresh Juice - Seasonal')
    const shakeCat = findCategory('Milk Shake')
    const iceCat = findCategory('Ice-cream')

    const leftCatList = [
      { cat: breakCat, title: 'Breakfast', getItems: () => getDishes(breakCat?.id) },
      { cat: bevCat, title: 'Beverages', getItems: () => getDishes(bevCat?.id) },
      { cat: mojCat, title: 'Mojito', getItems: () => getDishes(mojCat?.id) },
      { cat: falCat, title: 'Falooda', getItems: () => getDishes(falCat?.id) }
    ]

    const rightCatList = [
      { cat: sandCat, title: 'Sandwich', getItems: () => getDishes(sandCat?.id) },
      { cat: juiceCat, title: 'Fresh Juice - Seasonal', getItems: () => getDishes(juiceCat?.id) },
      { cat: shakeCat, title: 'Milk Shake', getItems: () => getDishes(shakeCat?.id) },
      { cat: iceCat, title: 'Ice-cream', getItems: () => getDishes(iceCat?.id) }
    ]

    leftCats = leftCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))

    rightCats = rightCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))
  } else if (pageNumber === 3) {
    pageTitle = 'Snacks & Starters'
    const starterNVCat = findCategory('Starter (Non-Veg)')
    const starterFishCat = findCategory('Fish & Prawn Starter')
    const starterVCat = findCategory('Starter (Veg)')
    const workoutCat = findCategory('Workout Special')

    leftCats = [
      { title: 'Starter (Non-Veg)', items: getDishes(starterNVCat?.id) }
    ]

    const rightCatList = [
      { cat: starterFishCat, title: 'Fish & Prawn', getItems: () => getDishes(starterFishCat?.id) },
      { cat: starterVCat, title: 'Starter (Veg)', getItems: () => getDishes(starterVCat?.id) }
    ]
    rightCats = rightCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))

    bottomFullCat = { title: 'Workout Special', items: getDishes(workoutCat?.id) }
  } else if (pageNumber === 4) {
    pageTitle = 'Tandoor & Biryani'
    const tandoorCat = findCategory('Tandoor Tikka & Kabab')
    const saladCat = findCategory('Salad & Raita')
    const breadCat = findCategory('Assorted Bread')
    const biryaniCat = findCategory('Biryani Rice & Pulao')

    const leftCatList = [
      { cat: tandoorCat, title: 'Tandoor Tikka & Kabab', getItems: () => getDishes(tandoorCat?.id) },
      { cat: saladCat, title: 'Salad & Raita', getItems: () => getDishes(saladCat?.id) }
    ]
    leftCats = leftCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))

    const rightCatList = [
      { cat: breadCat, title: 'Assorted Bread', getItems: () => getDishes(breadCat?.id) },
      { cat: biryaniCat, title: 'Biryani Rice & Pulao', getItems: () => getDishes(biryaniCat?.id) }
    ]
    rightCats = rightCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))
  } else if (pageNumber === 5) {
    pageTitle = 'Main Course'
    const muttonCat = findCategory('Main Course Mutton')
    const fishCat = findCategory('Main Course Fish & Prawn')
    const vegCat = findCategory('Main Course Veg')
    const chickenCat = findCategory('Main Course Chicken')
    const eggCat = findCategory('Main Course Egg')

    const leftCatList = [
      { cat: muttonCat, title: 'Mutton Main Course', getItems: () => getDishes(muttonCat?.id) },
      { cat: fishCat, title: 'Fish & Prawn Main Course', getItems: () => getDishes(fishCat?.id) },
      { cat: vegCat, title: 'Veg Main Course', getItems: () => getDishes(vegCat?.id) }
    ]
    leftCats = leftCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))

    const rightCatList = [
      { cat: chickenCat, title: 'Chicken Main Course', getItems: () => getDishes(chickenCat?.id) },
      { cat: eggCat, title: 'Egg Main Course', getItems: () => getDishes(eggCat?.id) }
    ]
    rightCats = rightCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))
  } else if (pageNumber === 6) {
    pageTitle = 'Chinese Cuisine'
    const soupCat = findCategory('Soup')
    const momoCat = findCategory('Momos')
    const noodleCat = findCategory('Noodles')
    const chineseFishCat = findCategory('Chinese (Fish & Prawn)')
    const chineseChicCat = findCategory('Chinese (Chicken)')
    const chineseVegCat = findCategory('Chinese (Veg)')
    const pastaCat = findCategory('Pasta & Chopsuey')
    const riceCat = findCategory('Fried Rice')

    const leftCatList = [
      { cat: soupCat, title: 'Soup', getItems: () => getDishes(soupCat?.id) },
      { cat: momoCat, title: 'Momos', getItems: () => getDishes(momoCat?.id) },
      { cat: noodleCat, title: 'Noodles', getItems: () => getDishes(noodleCat?.id) }
    ]
    leftCats = leftCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))

    const rightCatList = [
      { cat: chineseFishCat, title: 'Fish & Prawn Chinese', getItems: () => getDishes(chineseFishCat?.id) },
      { cat: chineseChicCat, title: 'Chinese (Chicken)', getItems: () => getDishes(chineseChicCat?.id) },
      { cat: chineseVegCat, title: 'Chinese (Veg)', getItems: () => getDishes(chineseVegCat?.id) },
      { cat: pastaCat, title: 'Pasta & Chopsuey', getItems: () => getDishes(pastaCat?.id) },
      { cat: riceCat, title: 'Fried Rice', getItems: () => getDishes(riceCat?.id) }
    ]
    rightCats = rightCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))
  } else if (pageNumber === 7) {
    pageTitle = 'Combos & Desserts'
    const drinksDessertsCat = findCategory('Drinks & Desserts')
    const chineseComboCat = findCategory('Chinese Combo')
    const indianComboCat = findCategory('Indian Combo')

    // Split Drinks & Desserts
    const allDrinksDesserts = getDishes(drinksDessertsCat?.id)
    const drinksList = allDrinksDesserts.filter(d => 
      d.price !== null && d.price <= 80 || d.name.toLowerCase().includes('coke') || d.name.toLowerCase().includes('redbull') || d.name.toLowerCase().includes('coolberg') || d.name.toLowerCase().includes('ocean') || d.name.toLowerCase().includes('water')
    )
    const dessertsList = allDrinksDesserts.filter(d => !drinksList.includes(d))

    const leftCatList = [
      { cat: drinksDessertsCat, title: 'Beverages', getItems: () => drinksList },
      { cat: chineseComboCat, title: 'Chinese Combo', getItems: () => getDishes(chineseComboCat?.id) }
    ]
    leftCats = leftCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))

    const rightCatList = [
      { cat: drinksDessertsCat, title: 'Desserts', getItems: () => dessertsList },
      { cat: indianComboCat, title: 'Indian Combo', getItems: () => getDishes(indianComboCat?.id) }
    ]
    rightCats = rightCatList
      .sort((a, b) => (a.cat?.order_index ?? 0) - (b.cat?.order_index ?? 0))
      .map(c => ({ title: c.title, items: c.getItems() }))
  }

  // Render Veg/Non-Veg indicator dot
  const renderVegBadge = (isVeg: boolean | null) => {
    if (isVeg === null) return null
    return (
      <span className={`inline-block align-middle w-3.5 h-3.5 border ${isVeg ? 'border-green-600' : 'border-red-600'} rounded-sm mr-1.5 relative`}>
        <span className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-green-600' : 'bg-red-600'}`}></span>
      </span>
    )
  }

  // Format price rendering (with variants if present)
  const renderPrice = (dish: Dish) => {
    if (dish.variants && dish.variants.length > 0) {
      return (
        <span className="font-serif text-[9px] md:text-[10px] font-bold text-gray-800 tracking-wider">
          {dish.variants.map((v, i) => (
            <span key={i}>
              {v.price}
              {i < dish.variants!.length - 1 && <span className="mx-0.5 text-gray-400">/</span>}
            </span>
          ))}
        </span>
      )
    }
    return (
      <span className="font-serif text-[9.5px] md:text-[11px] font-bold text-gray-800 tracking-wider">
        {dish.price}
      </span>
    )
  }

  return (
    <div 
      className="relative aspect-[1/1.414] w-full bg-[#FFFBF4] text-[#1D1D1D] overflow-hidden flex flex-col justify-between px-5 pt-12 pb-16 md:px-7 md:pt-14 md:pb-20 select-none shadow-md border animate-fade-in" 
      id={`menu-page-${pageNumber}`}
    >
      {/* Decorative Wave/Curve Container at Top with left food image */}
      <div className="absolute top-0 left-0 right-0 h-11 bg-[#800000]/10 clip-wave flex items-center justify-between px-5 border-b border-[#C89F3E]/20 z-10">
        {/* Left: Round Food image */}
        <div className="w-8 h-8 rounded-full border border-[#C89F3E] overflow-hidden bg-white shrink-0 shadow-sm mt-1">
          <img 
            src={`/menu-pages/page${pageNumber}_header.png`} 
            alt="" 
            className="w-full h-full object-cover" 
            onError={(e) => {
              (e.target as HTMLElement).parentElement!.style.display = 'none';
            }}
          />
        </div>
        {/* Center Title */}
        <h2 className="font-serif text-[15px] md:text-[17px] font-extrabold tracking-widest text-[#800000] uppercase text-center flex-1 mt-1">
          {pageTitle}
        </h2>
        {/* Right Spacer for alignment */}
        <div className="w-8 h-8 rounded-full opacity-0 pointer-events-none shrink-0 mt-1"></div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-2 gap-3 md:gap-4 mt-6 mb-4 items-start overflow-hidden flex-1 content-start">
        {/* Left Column */}
        <div className="flex flex-col gap-2 md:gap-2.5">
          {leftCats.map((cat, idx) => (
            <div 
              key={idx} 
              className="border border-[#C89F3E]/60 rounded-lg py-2 px-2.5 bg-white/40 shadow-sm relative animate-fade-in"
            >
              {/* Category Header */}
              <h3 className="font-serif text-[11px] md:text-[12.5px] font-extrabold text-[#800000] mb-2 tracking-wide border-b border-[#C89F3E]/30 pb-1.5 uppercase flex justify-between items-center">
                <span>{cat.title}</span>
                {cat.title.toLowerCase().includes('non-veg') && (
                  <span className="text-[7px] bg-red-100 text-red-700 px-1 py-0.2 rounded border border-red-200 font-bold">NON-VEG</span>
                )}
                {cat.title.toLowerCase().includes('starter (veg)') && (
                  <span className="text-[7px] bg-green-100 text-green-700 px-1 py-0.2 rounded border border-green-200 font-bold">VEG</span>
                )}
              </h3>
              
              {/* Dishes list */}
              <div className="flex flex-col gap-0.5">
                {cat.items.length === 0 ? (
                  <p className="text-[9px] italic text-gray-400 text-center py-1">No items in this section</p>
                ) : (
                  cat.items.map((dish) => (
                    <div 
                      key={dish.id} 
                      className={`flex flex-col justify-center py-0.5 ${!dish.is_available ? 'opacity-40' : ''}`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="min-w-0 mr-2 flex-1">
                          {renderVegBadge(dish.is_veg)}
                          <span className="inline-block align-middle font-sans font-bold text-[9.5px] md:text-[11px] text-[#222] tracking-wide leading-none">
                            {dish.name}
                          </span>
                          {!dish.is_available && (
                            <span className="inline-block align-middle text-[7px] font-bold text-red-500 ml-1 uppercase shrink-0">SOLD OUT</span>
                          )}
                        </div>
                        {renderPrice(dish)}
                      </div>
                      {dish.description && (
                        <p className="text-[7.5px] md:text-[8px] text-gray-500 italic leading-tight pr-2 truncate">
                          {dish.description}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right Column */}
        <div className="flex flex-col gap-2 md:gap-2.5">
          {rightCats.map((cat, idx) => (
            <div 
              key={idx} 
              className="border border-[#C89F3E]/60 rounded-lg py-2 px-2.5 bg-white/40 shadow-sm relative animate-fade-in"
            >
              {/* Category Header */}
              <h3 className="font-serif text-[11px] md:text-[12.5px] font-extrabold text-[#800000] mb-2 tracking-wide border-b border-[#C89F3E]/30 pb-1.5 uppercase flex justify-between items-center">
                <span>{cat.title}</span>
                {cat.title.toLowerCase().includes('veg') && !cat.title.toLowerCase().includes('non-veg') && (
                  <span className="text-[7px] bg-green-100 text-green-700 px-1 py-0.2 rounded border border-green-200 font-bold">VEG</span>
                )}
              </h3>
              
              {/* Dishes list */}
              <div className="flex flex-col gap-0.5">
                {cat.items.length === 0 ? (
                  <p className="text-[9px] italic text-gray-400 text-center py-1">No items in this section</p>
                ) : (
                  cat.items.map((dish) => (
                    <div 
                      key={dish.id} 
                      className={`flex flex-col justify-center py-0.5 ${!dish.is_available ? 'opacity-40' : ''}`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="min-w-0 mr-2 flex-1">
                          {renderVegBadge(dish.is_veg)}
                          <span className="inline-block align-middle font-sans font-bold text-[9.5px] md:text-[11px] text-[#222] tracking-wide leading-none">
                            {dish.name}
                          </span>
                          {!dish.is_available && (
                            <span className="inline-block align-middle text-[7px] font-bold text-red-500 ml-1 uppercase shrink-0">SOLD OUT</span>
                          )}
                        </div>
                        {renderPrice(dish)}
                      </div>
                      {dish.description && (
                        <p className="text-[7.5px] md:text-[8px] text-gray-500 italic leading-tight pr-2 truncate">
                          {dish.description}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Full Width Category (Page 3 Workout Special) */}
      {bottomFullCat && (
        <div className="border border-[#C89F3E]/60 rounded-lg py-2 px-2.5 bg-white/40 shadow-sm mx-1 mb-5">
          <h3 className="font-serif text-[11px] md:text-[12.5px] font-extrabold text-[#800000] mb-2 tracking-wide border-b border-[#C89F3E]/30 pb-1.5 uppercase">
            {bottomFullCat.title}
          </h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1">
            {bottomFullCat.items.map((dish) => (
              <div 
                key={dish.id} 
                className={`flex flex-col justify-center py-0.5 ${!dish.is_available ? 'opacity-40' : ''}`}
              >
                <div className="flex justify-between items-center">
                  <div className="min-w-0 mr-2">
                    {renderVegBadge(dish.is_veg)}
                    <span className="inline-block align-middle font-sans font-bold text-[9px] md:text-[10px] text-[#222] tracking-wide leading-none">
                      {dish.name}
                    </span>
                    {!dish.is_available && (
                      <span className="inline-block align-middle text-[7px] font-bold text-red-500 ml-1 uppercase shrink-0">SOLD OUT</span>
                    )}
                  </div>
                  {renderPrice(dish)}
                </div>
                {dish.description && (
                  <p className="text-[7.5px] md:text-[8px] text-gray-500 italic leading-tight pr-2 truncate">
                    {dish.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Banner - Solid dark bar matching original PDF pages */}
      <div className="absolute bottom-0 left-0 right-0 bg-[#0E0E10] text-[#E0E0E0] h-12 flex items-center justify-between px-6 font-sans select-none z-20">
        {/* Left Side: Social Media info */}
        <div className="flex items-center gap-2 text-[9px] md:text-[10px]">
          <div className="flex items-center gap-1.5 shrink-0">
            <img src="/social-icons/facebook.png" alt="FB" className="w-3.5 h-3.5 object-contain" />
            <img src="/social-icons/instagram.png" alt="IG" className="w-3.5 h-3.5 object-contain" />
            <img src="/social-icons/whatsapp.png" alt="WA" className="w-3.5 h-3.5 object-contain" />
          </div>
          <span className="text-gray-300 font-medium">@aroma_cafe_restaurant_</span>
        </div>

        {/* Center: Delivery Text */}
        <div className="text-center flex flex-col justify-center leading-none">
          <span className="text-[10.5px] md:text-[11.5px] font-extrabold text-[#C89F3E] tracking-wider uppercase">
            Home Delivery Available
          </span>
          <span className="text-[7.5px] md:text-[8px] text-gray-400 mt-0.5 font-medium tracking-wide">
            Packaging Charges Extra
          </span>
        </div>

        {/* Right Side: Phone Contacts */}
        <div className="flex flex-col text-right text-[9.5px] md:text-[10.5px] leading-tight font-extrabold text-white">
          <div className="flex items-center gap-1 justify-end">
            <span>📞</span> <span>81338 60648</span>
          </div>
          <div className="flex items-center gap-1 justify-end mt-0.5">
            <span>📞</span> <span>03842 358040</span>
          </div>
        </div>
      </div>
    </div>
  )
}
