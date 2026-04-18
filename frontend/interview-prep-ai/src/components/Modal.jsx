import React from 'react'
const Modal = ({children,isOpen,onClose,title,hideHeader}) => {
  if(!isOpen)
    return null;
  return <div className='fixed inset-0 z-50 flex justify-center items-center w-full h-full bg-black/80'>
    {/*modal content is here now ayan*/}
    <div className={'relative flex flex-col bg-white shadow-lg rounded-lg max-h-[90vh] w-[90vw] md:w-125'}>
      {/*Modal header is here*/}
      {!hideHeader && (
        <div className ='flex items-center justify-between p-4 border-b border-gray-200'>
          <h3 className = 'md:text-lg font-medium text-gray-900'>{title}</h3>
          </div>
      )}
      <button type="button"
      className='absolute top-4 right-4 text-gray-400 bg-transparent hover:bg-orange-100 hover:text-gray-900 rounded-lg text-sm w-8 h-8 flex justify-center items-center cursor-pointer z-10'
      onClick={onClose}>
        <svg className = 'w-4 h-4'
        aria-hidden = 'true'
        xmlns = 'http://www.w3.org/2000/svg'
        fill = 'none'
        viewBox='0 0 14 14'
        >
          <path stroke = "currentColor"
          strokeLinecap='round'
          strokeLinejoin= 'round'
          strokeWidth = '2'
          d='M4 4 L12 12 M12 4 L4 12'
/>
        </svg>
      </button>
      {/* modal body scrollbar*/}
      <div className='flex-1 overflow-y-auto p-3'>
        {children}
      </div>
    </div>
  </div>
};

export default Modal

