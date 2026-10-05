// /**
//  * UtilHelper
//  */
// export const UtilHelper = {
//   /**
//    * debouncing
//    * @param {*} fn
//    * @param {*} delay
//    * @returns
//    */
//   debounce: function (fn: any, delay: number = 300) {
//     let timer: any;
//     return function () {
//       let context = this,
//         args = arguments;

//       clearTimeout(timer);
//       timer = setTimeout(() => {
//         fn.apply(context, args);
//       }, delay);
//     };
//   },
// };

export const UtilHelper = {
  debounce: <T extends (...args: any[]) => any>(fn: T, delay: number = 300) => {
    let timer: any;
    return (...args: Parameters<T>) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        fn(...args);
      }, delay);
    };
  },
};

/**
 * Sorts service tiers by max_post in ascending order
 * @param {Array} serviceTiers - Array of service tier objects
 * @returns {Array} Sorted array of service tiers
 */
export const sortServiceTiersByMaxPost = (serviceTiers: any[]): any[] => {
  if (!Array.isArray(serviceTiers)) {
    return [];
  }
  
  return [...serviceTiers].sort((a, b) => {
    const maxPostA = a?.max_post ?? 0;
    const maxPostB = b?.max_post ?? 0;
    return maxPostA - maxPostB;
  });
};