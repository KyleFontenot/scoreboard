

export default function debounce(func: (() => void), timeout: number = 400, external?: { interval: ReturnType<typeof setInterval>, intervalvalue: number }) {

  let interval = external?.interval || undefined;
  let timer = external?.intervalvalue || 0;

  clearInterval(interval);
  timer = 0;

  // external?.interval && clearInterval(external.interval) || 
  //   clearInterval(containedinterval)
  // if (external?.intervalvalue !== undefined && external?.intervalvalue >= 0){
  //   external.intervalvalue = 0
  // }
  // else {
    
  // }

  // intervalvalue = 0;

  interval = setInterval(() => {
    if (timer >= timeout) {
      func()
      clearInterval(interval)
      timer = 0;
    }
    else {
      timer =+ 20
    }
  }, 20)

}