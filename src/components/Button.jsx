

const Button = ({label, iconUrl , backgroundColor, textColor, borderColor, fullWidth}) => {
  return (
    <button className={`flex justify-center items-center gap-2 px-7 py-4 bg-coral-red text-white rounded-full text-base leading-none
    border-coral-red border-2 hover:bg-white hover:text-coral-red

    ${
        backgroundColor
          ? `${backgroundColor} ${textColor} ${borderColor}`
          : "bg-coral-red text-white border-coral-red"
      } rounded-full ${fullWidth && "w-full"}`}
    >
      {label}
      {iconUrl && <img src={iconUrl} alt="arrow right" className='ml-2 rounded-full w-5 h-5'/>}
    </button>
  )
}

export default Button
