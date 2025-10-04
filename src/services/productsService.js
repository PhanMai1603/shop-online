
import { get} from '../utils/request';


export const getProducts = async () => {
  const result = await get("products");
  return result;
}

// export const createProduct = async (option) => {
//   const result = await post("products", option)
//     return result;
// }

// export const deleteProduct = async (id) => {
//   const result = await del(`products/${id}`)
//     return result;
// }

// export const updateProduct = async (id, option) => {
//   const result = await patch(`products/${id}`, option)
//   return result;
// }




// export const getProducts = async () => {
//   const response = await fetch("https://dummyjson.com/products");
//   const result = await response.json();
//   return result;
// }

// export const createProduct = async (option) => {
//   const response = await fetch("https://dummyjson.com/products", {
//       method: "POST",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(option)
//     });

//     const result = await response.json();
//     return result;
// }

// export const deleteProduct = async (id) => {
//   const response = await fetch(`https://dummyjson.com/products/${id}`, {
//       method: "DELETE",
//     });

//     const result = await response.json();
//     return result;
// }

// export const updateProduct = async (id, option) => {
//    const response = await fetch(`https://dummyjson.com/products/${id}`, {
//      method: "PATCH",
//       headers: {
//         Accept: "application/json",
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify(option)
//    })
//     const result = await response.json();
//     return result;
// }