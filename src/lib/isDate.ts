const isDate = (date : string) => {
  return (new Date(date) !== "Invalid Date") && !isNaN(new Date(date));
}
export default isDate