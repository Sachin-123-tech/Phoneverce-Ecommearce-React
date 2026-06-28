export const  shopingIteam = async () =>    {
    try {
        // const response = await fetch('https://dummyjson.com/products');
        const response = await fetch('https://dummyjson.com/products/category/smartphones');
        const data = await response.json();
        return data
        
    } catch (error) {
        console.error('Error fetching products:', error);
    }
}
    
 
