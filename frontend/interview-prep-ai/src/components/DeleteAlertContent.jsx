import React from 'react'
const DeleteAlertContent = ({content,onDelete}) => {
  return (
   <div className="p-5">
    <p className="text-[14px]">{content}</p>
    <div className="flex justify-end mt-6">
      <button type = "button"
      className="btn-small bg-color text-white bg-orange-400 px-3 py-1 rounded-full cursor-pointer"
      onClick = {onDelete}>
        Delete
      </button>
    </div>
   </div>
  )
}

export default DeleteAlertContent
