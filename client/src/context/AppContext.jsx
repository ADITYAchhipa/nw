import { createContext, useContext,useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { dummyProducts } from "../assets/assets";



export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
    // Define any state or functions you want to provide to the context

    const currency = import.meta.env.VITE_CURRENCY; // Default currency
    const navigate  = useNavigate();
    const [user,setuser]=useState(null);
    const [isSeller,setIsSeller]=useState(false);
    const [showUserLogin,setShowUserLogin]=useState(false);
    const [cartItems,setcartItem]=useState({});
    const [searchQueary,setSearchQueary]=useState({});
    const [products,setproducts]=useState([]);


    // fetch seller status

    const fetchSeller = async () => {
        try{
            const {data} = await axios.get('/api/seller/is-auth');
            if(data.success){
                setIsSeller(true);
            }
            else{
                setIsSeller(false);
            }

        }catch(error){
            setIsSeller(false);
        }
    }
    // fetch user Auth status user data and cart items
    const fetchUser = async () => {
        try{
            const {data} = await axios.get('api/user/is-auth');
            if(data.success){
                setuser(data.user);
                setcartItem(data.user.cartItems);
            }
        }catch(error){
            setuser(null);
            console.log(error.message);
            toast.error(error.message);
        }
    }

    const fetchProducts = async () => {
        // setproducts(dummyProducts);
        try{
            const {data} = await axios.get('/api/product/list');
            if(data.success){
                setproducts(data.products);
            }
            else{
                toast.error(data.message);
                console.log(data.message);
            }
        }catch(error){
            console.log(error.message);
            toast.error(error.message);
        }

    }
    axios.defaults.withCredentials = true; // Enable sending cookies with requests
    axios.defaults.baseURL = import.meta.env.VITE_BACKEND_URL;

    const addToCart=(itemId)=>{
        let cartData = structuredClone(cartItems);

        if(cartData[itemId]){
            cartData[itemId]+= 1;
        }
        else{
            cartData[itemId]=1;
        }
        setcartItem(cartData);
        toast.success("Added to cart");

    }

    const updateCartItem = (itemId, quantity) => {
        let cartdata=structuredClone(cartItems);
        cartdata[itemId] = quantity;
        setcartItem(cartdata);
        toast.success("Cart updated successfully");
    }
    const getCartCount = () => {
        let totalCount = 0;
        for (const key in cartItems) {
            totalCount += cartItems[key];
        }   
        return totalCount;
    }
    

    const getCartAmount = () => {
        let totalAmount = 0;
        for (const key in cartItems) {
           let itemInfo= products.find((item) => item._id === key);
           if(cartItems[key] >0){
            totalAmount += itemInfo.offerPrice * cartItems[key];
            
        }
        }   
        return Math.floor(totalAmount*100)/100;
    }

    // remove cart item

    const removeFromCart = (itemId) => {
        let cartData=structuredClone(cartItems);
        if(cartData[itemId]){
            cartData[itemId] -= 1;
            if(cartData[itemId] <= 0){
                delete cartData[itemId];
            }
            toast.success('remove from cart')
           setcartItem(cartData); 
    }
}
    
    useEffect(() => {
        // Fetch products when the component mounts
        fetchSeller();
        fetchUser();
        fetchProducts();
    }, []);


    // update cart items in database
    useEffect(()=>{
        const updateCart = async () => {
            try{
                const {data} = await axios.post('/api/cart/update', {userId: user._id,cartItems});
                if(!data.success){
                    toast.error(data.message);
                }
            }catch(error){
                console.log(error.message);
                toast.error(error.message);
            }
        }
        if(user){
            updateCart();
        }
        
    },[cartItems])
   
    const value = {setcartItem,fetchProducts,axios,getCartCount,getCartAmount,navigate,user,setuser,searchQueary,setSearchQueary,isSeller,setIsSeller,showUserLogin,setShowUserLogin,products,currency,addToCart,updateCartItem,removeFromCart,cartItems};
    return    <AppContext.Provider value={value}>
        {children}
        </AppContext.Provider>

}

export const useAppContext = () => {
    return useContext(AppContext)
}