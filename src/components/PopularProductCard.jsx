import { star } from '../assets/icons'

const PopularProductCard = ({ imgURL, name, price }) => {
  return (
    <div className='group relative flex flex-1 flex-col w-full max-sm:w-full 
                    bg-white rounded-2xl shadow-lg hover:shadow-2xl 
                    transition-all duration-300 hover:-translate-y-2 
                    p-6 cursor-pointer'>
      
      {/* Image Container with Gradient Overlay */}
      <div className='relative overflow-hidden rounded-xl'>
        <img 
          src={imgURL} 
          alt={name} 
          className='w-[282px] h-[282px] object-contain 
                     group-hover:scale-110 transition-transform duration-500 
                     mx-auto'
        />
        
        {/* Discount Badge - Optional decorative element */}
        <div className='absolute top-3 right-3 bg-coral-red text-white 
                        text-xs font-bold px-3 py-1 rounded-full 
                        shadow-lg animate-pulse'>
          NEW
        </div>
      </div>

      {/* Rating Section */}
      <div className='mt-6 flex justify-between items-center'>
        <div className='flex items-center gap-2.5'>
          <img 
            src={star} 
            alt='rating icon' 
            width={24} 
            height={24} 
            className='object-contain'
          />
          <p className='font-montserrat text-base leading-normal text-slate-gray'>
            <span className='font-bold text-slate-900'>4.5</span>
            <span className='text-sm text-slate-400'> (120 reviews)</span>
          </p>
        </div>
        
        {/* Wishlist Icon - Optional */}
        <button className='text-slate-400 hover:text-coral-red transition-colors'>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Product Name */}
      <h3 className='mt-3 text-2xl leading-normal font-semibold font-palanquin 
                     text-slate-900 group-hover:text-coral-red 
                     transition-colors duration-300'>
        {name}
      </h3>

      {/* Price and Add to Cart */}
      <div className='mt-3 flex justify-between items-center'>
        <p className='font-semibold font-montserrat text-coral-red text-2xl leading-normal'>
          {price}
        </p>
        
      
        
      </div>

      

      {/* Decorative Glow Effect */}
      <div className='absolute -z-10 inset-0 bg-gradient-to-t from-coral-red/5 to-transparent 
                      opacity-0 group-hover:opacity-100 transition-opacity duration-500 
                      rounded-2xl'></div>
    </div>
  )
}

export default PopularProductCard