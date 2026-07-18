
const LogInput = ({label , type , value , onChange}) => {
  return (
    <label>
            {label}
            <input
              onChange={onChange}
              value={value}
              placeholder="type here"
              className="border border-gray-200 rounded w-full p-2 mt-1  bg:white dark:bg-neutral-950"
              type={type}
              required
            />
          </label>
  )
}

export default LogInput